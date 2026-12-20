# Copilot instructions

- Keep the API in `src/app.ts` and start it from `src/server.ts`.
- Define task data in `src/task.ts`; validate request bodies before using them.
- Use the existing Express and Zod dependencies instead of adding alternatives.
- Add or update focused tests in `tests/app.test.ts` for API behavior.
- Keep error responses consistent: JSON with an `error` field and an appropriate HTTP status.
- Run `npm test` and `npm run build` after changing application code.
- The task store is intentionally in-memory for workshop simplicity; do not introduce a database unless an exercise asks for one.
