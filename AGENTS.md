<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

# ApplyFlow

ApplyFlow is a job application management platform currently undergoing architectural review and modernization.

## Development Workflow

- Understand the existing implementation before making changes.
- Read relevant documentation in `docs/` before starting a task.
- Create an implementation plan before making significant architectural changes.
- Do not expand the scope beyond the requested task.
- Ask for approval before introducing new dependencies or making major architectural decisions.
- Update relevant documentation when implementation changes affect it.

## Engineering Principles

- Prioritize maintainability, readability, security, and reliability.
- Follow separation of concerns and established design patterns.
- Avoid unnecessary abstractions and premature optimization.
- Avoid code duplication.
- Maintain strict TypeScript type safety.
- Do not use `any` without justification.
- Keep business logic separate from presentation logic.

## Security

- Never expose secrets or sensitive environment variables.
- Validate untrusted inputs.
- Enforce authentication and authorization on server-side operations.
- Respect database access policies.
- Do not perform destructive database operations without explicit approval.

## Validation

- Run relevant linting, type checking, and tests after implementation.
- Do not suppress errors to make validation pass.
- Report failed checks and unresolved issues.
- Never claim that functionality has been verified unless it has actually been tested.

## Current Project Phase

ApplyFlow is currently in the discovery and technical audit phase.

Do not refactor application code, modify database schemas, introduce new dependencies, or change the technology stack unless explicitly instructed.
