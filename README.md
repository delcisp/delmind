# DelMind

A premium frontend foundation for an AI document intelligence workspace. Built with TanStack Start, React, TypeScript, Tailwind CSS, shadcn/ui, TanStack Query, React Hook Form, and Zod.

## Included

- Dashboard with document, processing, conversation, collection, and activity views
- PDF/DOCX/TXT upload validation, processing states, search, filters, list/grid views, downloads, retries, and removal
- Collections with live document counts
- Demo assistant with selectable sources, Markdown answers, conversation history, and page-level citations
- Document viewer with page navigation, zoom, source highlighting, and native preview for session-uploaded PDFs
- Login, registration, recovery, and reset-password demo forms
- Profile, appearance, and notification settings
- Responsive navigation, global document search, and dark/light/system themes

## Demo boundary

All records and assistant responses are sample data. Uploads and conversations remain in memory for the current browser session. Authentication forms validate locally and do not create accounts or send credentials. No live AI or backend operation is implied.

The independently maintained Node/Express API can be connected through the typed service boundary in `src/services`. Mock implementations are isolated in `src/services/mock`; sample records live in `src/data/mock-data.ts`.

## Development

```sh
bun install
cp .env.example .env
bun run dev
```

`VITE_API_URL` defaults to `http://localhost:3000/api/v1`. No secrets belong in `VITE_` variables.

## Checks

```sh
bun run test --maxWorkers=2
bun run lint
```
