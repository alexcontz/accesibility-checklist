# Pine CLI Guide (Agent & Developer Reference)

This repository uses **[Pine](https://github.com/underworld14/pine)** for git-native, local-first issue tracking and persistent project memory stored under `.pine/`. Tickets are plain Markdown files with YAML frontmatter committed alongside your code.

* **Ticket types:** `bug` (`BUG-*`), `feature` (`FEAT-*`), `epic` (`EPIC-*`)
* **Board statuses:** `todo` → `doing` → `testing` → `done`
* **Priorities:** `low`, `medium`, `high`, `critical`
* **Agent flags:** Add `--json` to read/create commands (`list`, `ready`, `show`, `create`) for structured output.

---

## 1. Quick Start & Orientation

Run these at the start of a session to understand the project state and find actionable work:

```sh
pine context              # Compact project briefing (board counts, ready work, relevant tickets, memory)
pine context --full       # Exhaustive briefing including full open tables and ACs
pine ready                # Open, unblocked tickets ordered by priority
pine list                 # All open tickets grouped as epic -> children
pine list --all           # Include done tickets
pine list --blocked       # Only tickets blocked by incomplete dependencies
pine show <ID>            # Full ticket details, deps, and child progress
pine prompt <ID>          # Generate a ready-to-use fix or implement brief for a ticket
```

---

## 2. Creating Tickets

Create tickets before starting non-trivial work.

```sh
# Basic feature or bug
pine create --type feature --title "Implement useLocalStorage hook" -p high -l state,hooks
pine create --type bug --title "Fix focus ring on StatusButtonGroup" -p medium -l a11y,ui

# Epic + child feature + dependency
pine create --type epic --title "Core Audit Workspace" -p high
pine create --type feature --title "Build FilterBar component" --parent EPIC-abc123 -p medium
pine create --type feature --title "Wire FilterBar to ReviewWorkspacePage" --parent EPIC-abc123 --deps FEAT-def456

# Create with a verification command and custom markdown body
pine create --type feature --title "Add metric calculations" \
  --verify "npm run build" \
  --body-file - <<'EOF'
# Description
Implement derived completion and severity calculations.

# Acceptance Criteria
- [ ] Calculates completion percentage accurately
- [ ] Counts failures by severity level

# Related Files
- src/utils/metricCalculations.ts — pure calculation helpers
EOF
```

### Important Body Sections
Pine parses two `#`-level headings automatically:
* `# Acceptance Criteria` — Checkboxes (`- [ ]` / `- [x]`) drive progress counters.
* `# Related Files` — List one repo-relative path per bullet (`- src/pages/ReportPage.tsx — print view`). `pine context` uses these paths to surface tickets relevant to uncommitted changes.

---

## 3. Moving & Updating Tickets

Move tickets across columns by updating `status` (`todo`, `doing`, `testing`, `done`), or edit `.pine/tickets/<ID>.md` directly.

```sh
# Move a ticket across board columns
pine update <ID> --status doing
pine update <ID> --status testing

# Update fields
pine update <ID> -p high --add-label a11y --rm-label setup
pine update <ID> --verify "npx tsc --noEmit && npm run build"
pine update <ID> --parent EPIC-abc123       # or 'none' to clear

# Replace the markdown body (from file or stdin)
pine update <ID> --body-file - <<'EOF'
...
EOF
```

### Managing Dependencies
A ticket is **blocked** while any ticket in `deps` is not `done`. Cycles are rejected automatically.

```sh
pine dep add <ID> <BLOCKER_ID>    # <ID> is blocked until <BLOCKER_ID> is done
pine dep rm <ID> <BLOCKER_ID>     # Remove dependency
pine dep tree <ID>                # Inspect dependency tree
```

---

## 4. Completing & Closing Tickets

Always verify and attach evidence when finishing a ticket:

```sh
# Runs frontmatter `verify:` command, appends ## Verification + ## Work Evidence, sets status: done
pine close <ID> --evidence

# Close multiple tickets without running evidence capture
pine close <ID1> <ID2>

# If work was already committed, attach exact commit(s) as evidence
pine close <ID> --evidence --commit HEAD

# Close even if verify: fails (records the failure in the ticket)
pine close <ID> --evidence --force
```

---

## 5. Learnings & Project Memory

Capture durable repo rules or non-obvious gotchas so future sessions and agents keep the same context:

```sh
pine learn suggest "<insight>" --cites src/path/file.ts   # Preview best target file
pine learn "<insight>" --to MEMORY.md                     # Append to project-wide rules
pine learn "<insight>" --to memory/<topic>.md             # Append to a topic file
pine learn "<insight>" --new-topic <topic>                # Create a new topic file
pine learn "<insight>" --scope ticket --ticket <ID>       # Ephemeral ticket-scoped note (LRN-*)

pine learn list                                           # List project memory & learnings
pine learn search "<term>"                                # Search memory
pine learn show MEMORY.md                                 # Print project MEMORY.md
```

* Keep project rules in `.pine/MEMORY.md` or `.pine/memory/<topic>.md`.
* Do **not** log routine ticket completions or facts already documented in code/PRD.

---

## 6. Maintenance, Git Workflow & Web UI

```sh
pine doctor                # Check .pine/ for broken deps, cycles, or schema issues
pine doctor --fix          # Auto-repair mechanical issues
pine open                  # Launch local Kanban Web UI (http://127.0.0.1:3412)
pine serve --open=false    # Start Web UI server without opening a browser
```

### Git Workflow Rules
* **Pine never auto-commits.** Stage `.pine/tickets/<ID>.md` alongside the code commit it describes (or group status-only moves into a single session commit).
* **New clones:** Run `pine setup merge` once per clone so git uses Pine's field-level YAML merge driver for `.pine/tickets/*.md`.
* **Agent integrations check:** Run `pine setup --check` to verify `AGENTS.md` and `.agents/skills/pine/SKILL.md` are up to date (`GEMINI.md` redirects to `AGENTS.md`).

---

## 7. Repo-Specific Guidelines

> *Placeholder: Add repository-specific Pine workflows, label conventions, `verify:` standards, and epic/phase structure here.*

* *(To be defined)*
