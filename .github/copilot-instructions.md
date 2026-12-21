# Copilot instructions

- Keep HTTP concerns in `src/app.ts`, task rules in `src/task-service.ts`, and storage behind `TaskRepository` in `src/task-repository.ts`.
- Define shared task and query types in `src/task.ts`; validate all request bodies and query parameters before calling the service.
- Keep API errors consistent: JSON with an `error` field, field-level `details` for validation failures, HTTP 404 for missing tasks, and HTTP 204 for successful deletion.
- Add focused API tests in `tests/app.test.ts` for new behavior, including invalid input and boundary cases.
- Preserve filtering, sorting, and pagination semantics when changing task listing; update the README and tests if the API contract changes.
- The default repository is intentionally in-memory. Add persistence only as a workshop exercise, through the `TaskRepository` interface.
- Use synthetic data only. Do not request or add credentials, personal data, customer data, or restricted source code.
- Treat generated code as unverified. A human must understand the diff and approve code review; Copilot review is supplementary.
- Reuse the existing Express, Zod, and Vitest dependencies.
- Run `npm test`, `npm run build`, and `npm audit --audit-level=moderate` after changing application code.
