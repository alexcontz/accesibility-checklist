# Project memory

Stable preferences, conventions, and rules for this repository.
Agents: prefer appending here (or a topic under memory/) over creating new LRN-* files.
Ticket-scoped one-shots still use `pine learn --scope ticket`.

## Preferences

## Conventions

## Gotchas

## Log
- 2026-12-07: With Vite 8 (Rolldown), always use named imports from '@mui/icons-material' (e.g. import { Add as AddIcon } from '@mui/icons-material') instead of deep default imports like '@mui/icons-material/Add', which resolve to CJS files and double-wrap exports as { __esModule, default } causing React render crashes. (cites: src/components/AppHeader.tsx)
