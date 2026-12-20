# GitHub Copilot training: Tasks API

A small TypeScript and Express API used as a hands-on repository for GitHub Copilot training. It keeps tasks in memory, so all data is reset when the server restarts.

## Requirements

- Node.js 20 or newer
- npm

## Run locally

```bash
npm install
npm run dev
```

The API listens on `http://localhost:3000`. Set `PORT` to use a different port.

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/api/tasks` | List tasks |
| `GET` | `/api/tasks/:id` | Get a task |
| `POST` | `/api/tasks` | Create a task with `{ "title": "..." }` |
| `PATCH` | `/api/tasks/:id` | Update `title` and/or `completed` |
| `DELETE` | `/api/tasks/:id` | Delete a task |

## Verify

```bash
npm test
npm run build
```

## Suggested Copilot exercises

1. Ask Copilot to add filtering by completion status to `GET /api/tasks`, then request tests for both filter values.
2. Use Copilot Chat to explain how request validation and error responses work. Ask it to identify an edge case before proposing a change.
3. Add a task due date. Ask Copilot to update the type, validation, API behavior, and tests together.
4. Ask Copilot to review your change for missing tests and inconsistent API behavior.

Repository-specific guidance for Copilot is in `.github/copilot-instructions.md`. Exercises are intentionally left as participant work.
