# Implement: {{.ID}} — {{.Title}}

## Task
Status: {{.Status}} · Priority: {{.Priority}}{{if .Labels}} · Labels: {{join .Labels ", "}}{{end}}

{{if .Skills}}## Required Skills
Load these skills before starting work — they are required, not optional:
{{range .Skills}}- `{{.}}`
{{end}}If one is not installed, try to find and install it first (skills.sh, GitHub, or your harness's skill finder such as /find-skills). If it is still unavailable, note that in the ticket's `# Notes` section and proceed carefully.

{{end}}{{.Body}}

## Related Files
{{range .RelatedFiles}}- {{.}}
{{else}}(none listed — list candidates under a "# Related Files" heading in the ticket)
{{end}}
{{if .Learnings}}## Relevant Learnings
{{range .Learnings}}- **{{.ID}}** ({{.Scope}}{{if .Tags}}, tags: {{join .Tags ", "}}{{end}}): {{.Body}}
{{end}}
{{end}}## When done
- Record a proof command in the ticket frontmatter, e.g. `verify: grep -rn "NewX(" internal/ | grep -v _test.go` or a smoke command — `pine close {{.ID}} --evidence` runs it and refuses to close when it fails.
- Edit `.pine/tickets/{{.ID}}.md` and set `status: testing` (then `done` once verified).
- Summarize your changes in a `# Implementation Notes` section in the ticket.
- If you discovered a non-obvious project gotcha, run `pine learn "..."` before ending.
