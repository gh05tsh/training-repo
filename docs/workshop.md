# Copilot workshop guide

## Outcomes

By the end of the session, participants should be able to use Copilot to:

- explore an unfamiliar repository before changing it;
- turn a requirement into an implementation plan;
- implement behavior across routes, validation, services, repositories, and tests;
- use tests and code review to check AI-generated changes.

## Suggested 90-minute agenda

1. **Explore (10 min):** Ask Copilot to map one request from `src/app.ts` through `TaskService` to the repository. Verify the explanation against the code.
2. **Plan (10 min):** Ask Copilot for a file-by-file plan for one exercise below. Ask it to list edge cases and tests before editing.
3. **Implement (30 min):** Implement the exercise with Copilot Chat or agent mode. Review each changed file and run the test suite.
4. **Test and refine (20 min):** Ask Copilot to find missing boundary cases. Add tests first for any gaps, then fix the implementation.
5. **Review (15 min):** Ask Copilot to review the diff for correctness, API compatibility, and missing tests. Validate each finding yourself.
6. **Share (5 min):** Compare prompts and approaches; discuss where human review changed the result.

## Exercises

### Beginner: add an assignee filter

Add an optional `assignee` to tasks and support `GET /api/tasks?assignee=...`.

Acceptance criteria:

- assignee is optional, trimmed, and limited to 80 characters;
- filtering is case-insensitive and does not change results when omitted;
- create, update, list filtering, API docs, and tests stay consistent;
- invalid input produces the existing field-level 400 response.

Starter prompt:

> First inspect the task model, validation, service, repository, and tests. Propose a short file-by-file plan for adding an optional assignee and case-insensitive list filter. Do not edit files yet. Include edge cases and acceptance tests.

### Intermediate: persist tasks to a JSON file

Implement a file-backed `TaskRepository` without changing the route contract.

Acceptance criteria:

- the in-memory implementation remains available for isolated tests;
- the file path can be configured through an environment variable;
- repository read/write failures are surfaced instead of silently returning an empty list;
- tests use a temporary file and verify data survives repository re-creation.

Starter prompt:

> Implement a JSON-backed TaskRepository behind the existing interface. Keep the in-memory repository for tests, define how malformed or inaccessible data is reported, and add tests using a temporary directory. Show the plan first, then make the smallest complete change.

### Advanced: add task archival

Add a soft-delete workflow that archives tasks instead of removing them.

Acceptance criteria:

- archived tasks are excluded from normal listing and summaries;
- an explicit query option can include archived tasks;
- existing DELETE behavior is documented and tested;
- list pagination totals reflect the selected archive filter.

Starter prompt:

> Explore the current delete, list, and summary behavior. Propose a backward-compatible archive design, including validation, service behavior, query semantics, and tests. Call out any ambiguity before editing.

## Review checklist

- Did Copilot inspect the existing patterns before proposing a new abstraction?
- Are all user-controlled values validated?
- Do tests cover successful behavior, invalid input, and boundaries?
- Did the API response shape or status codes change unintentionally?
- Are documentation and repository instructions still accurate?
- Did CI pass, and can the author explain every changed line?
