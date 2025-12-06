# Better Auth Module Constitution

## Core Principles

### I. Test-First Development (NON-NEGOTIABLE)
TDD mandatory: Tests written → User approved → Tests fail → Then implement. Red-Green-Refactor cycle strictly enforced. Every feature must have testable acceptance criteria before implementation begins.

### II. Small, Measurable, Testable Steps
Every step must be independently testable and verified before moving to the next. Next steps must not impact previous step functionalities. Each increment should deliver value independently.

### III. Package-Style Architecture
The authentication module must be built package-style inside the app, making it easy to extract into a standalone package later. Clear separation of concerns: core (pure auth logic), config (settings), adapters (DB), http (Next.js handlers), ui (React components).

### IV. Documentation-Driven
Follow Better-Auth's latest official documentation. Use reusable intelligence (Context7) to fetch examples, validate configuration, and check edge cases. Never assume - always verify against authoritative sources.

### V. Type Safety & Production Ready
All code must be type-safe with TypeScript. Clear error handling. No commented-out "TODO core logic" blocks. Code must be production-ready, not a demo.

### VI. Security First
Never hardcode secrets. All sensitive values must come from environment variables. Follow Better-Auth's security recommendations. Design schema and flows to support future features (email verification, password reset) without breaking changes.

## Additional Constraints

### Technology Stack
- Next.js App Router (TypeScript only, no JS files)
- Tailwind CSS + shadcn/ui for UI
- Neon Postgres as backing database
- Better-Auth for authentication framework
- JWT sessions
- Google OAuth provider
- Deploy target: Vercel

### Design System
- Dark theme by default
- Primary color: #0F4D92 (deep tech blue)
- Accent color: #22D3EE (cyan/futuristic highlight)
- Advanced, futuristic UI while remaining clean and minimal
- Responsive (mobile and desktop)

## Development Workflow

### Spec-Driven Development Flow
1. **Constitution** → Defines principles and constraints
2. **Spec** → User stories, requirements, acceptance criteria
3. **Plan** → Technical design, research, data models, contracts
4. **Tasks** → Testable, prioritized tasks organized by user story
5. **Implementation** → Red-Green-Refactor cycle

### Testing Strategy
- Manual testing for all main flows (sign-up, login, Google login, logout, protected routes)
- Jest + Testing Library for core auth helper functions and critical server-side logic
- Code structured for future E2E testing (Playwright/Cypress)

### Code Review Requirements
- All PRs must verify constitution compliance
- Complexity must be justified
- Tests must pass before merge

## Governance

Constitution supersedes all other practices. Amendments require documentation, approval, and migration plan. All development must follow the speckit journey/flow from constitution through implementation.

**Version**: 1.0.0 | **Ratified**: 2025-01-27 | **Last Amended**: 2025-01-27
