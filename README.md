# GitHub Copilot workshop: Tasks API

A small, testable TypeScript API for practicing GitHub Copilot workflows. The app is a task tracker with validation, filtering, pagination, summaries, and an in-memory repository. Data resets when the server restarts; persistence is a workshop extension.

## Requirements and setup

- Node.js 20 or newer
- npm

```bash
npm ci
npm run dev
```

The API listens on `http://localhost:3000`. Set `PORT` to use a different port.

## API

| Method | Path | Description |
| --- | --- | --- |
| `GET` | `/health` | Health check |
| `GET` | `/api/tasks` | List, filter, sort, and paginate tasks |
| `GET` | `/api/tasks/summary` | Counts by status and priority, plus overdue count |
| `GET` | `/api/tasks/:id` | Get a task |
| `POST` | `/api/tasks` | Create a task |
| `PATCH` | `/api/tasks/:id` | Update one or more task fields |
| `DELETE` | `/api/tasks/:id` | Delete a task |

Create a task:

```bash
curl -X POST http://localhost:3000/api/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title":"Prepare workshop","priority":"high","tags":["training"]}'
```

List query parameters:

- `status`: `todo`, `in_progress`, or `done`
- `priority`: `low`, `medium`, or `high`
- `q`: case-insensitive search in title and description
- `tag`: exact tag match (case-insensitive)
- `page` (default `1`) and `pageSize` (default `20`, maximum `100`)
- `sortBy`: `createdAt`, `dueDate`, `priority`, or `title`
- `sortOrder`: `asc` or `desc` (default `desc`)

List responses contain `items`, `total`, `page`, `pageSize`, and `totalPages`. Invalid input returns HTTP 400 with an `error` and field-level `details`; missing tasks return HTTP 404.

## Project structure

- `src/app.ts`: HTTP routes and request validation
- `src/task.ts`: task types and list options
- `src/task-service.ts`: filtering, sorting, pagination, and summaries
- `src/task-repository.ts`: repository contract and in-memory implementation
- `tests/app.test.ts`: API behavior and validation tests
- `.github/copilot-instructions.md`: repository-specific guidance for Copilot
- `docs/workshop.md`: workshop agenda, prompts, and extension tasks

## Verify

```bash
npm test
npm run build
```

GitHub Actions runs both checks on Node.js 20 and 22 for every push and pull request.

## Workshop

Start with [the workshop guide](docs/workshop.md). It uses the project to practice repository exploration, test-first feature work, multi-file changes, agent planning, and code review.
