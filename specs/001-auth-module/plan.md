# Implementation Plan: Reusable Authentication Module

**Branch**: `001-auth-module` | **Date**: 2025-01-27 | **Spec**: [spec.md](./spec.md)
**Input**: Feature specification from `/specs/001-auth-module/spec.md`

## Summary

Build a reusable authentication module for Next.js using Better-Auth with email/password and Google OAuth, JWT sessions, Neon Postgres, packaged in a modular structure that can be extracted to a standalone package. The module must follow strict speckit workflow with small, testable steps.

## Technical Context

**Language/Version**: TypeScript 5.4.5, Node.js (latest LTS)  
**Primary Dependencies**: Next.js 14.2.0 (App Router), Better-Auth 1.4.5, Neon Postgres, Tailwind CSS, shadcn/ui  
**Storage**: Neon Postgres (serverless PostgreSQL)  
**Testing**: Jest + Testing Library for unit tests, manual testing for flows  
**Target Platform**: Vercel (serverless functions)  
**Project Type**: Web application (Next.js App Router)  
**Performance Goals**: <200ms p95 for auth operations, <100ms for session checks  
**Constraints**: Type-safe (no `any`), no hardcoded secrets, production-ready code  
**Scale/Scope**: Designed for 10k+ users, modular package structure

## Constitution Check

*GATE: Must pass before Phase 0 research. Re-check after Phase 1 design.*

✅ **Test-First Development**: All features will have testable acceptance criteria before implementation  
✅ **Small, Measurable Steps**: Each step will be independently testable and verified  
✅ **Package-Style Architecture**: Module structured in `lib/auth/` with clear separation  
✅ **Documentation-Driven**: Using Better-Auth official docs and reusable intelligence  
✅ **Type Safety**: Full TypeScript, no `any` types  
✅ **Security First**: All secrets from env vars, no hardcoding

## Project Structure

### Documentation (this feature)

```text
specs/001-auth-module/
├── plan.md              # This file
├── research.md          # Phase 0 output (Better-Auth API research)
├── data-model.md        # Phase 1 output (database schema)
├── quickstart.md        # Phase 1 output (usage guide)
├── contracts/           # Phase 1 output (API contracts)
└── tasks.md             # Phase 2 output (/sp.tasks command)
```

### Source Code (repository root)

```text
lib/
└── auth/
    ├── core/
    │   ├── client.ts         # Client-side Better-Auth instance
    │   ├── server.ts         # Server-side Better-Auth instance
    │   └── schema.ts         # Database schema/types
    ├── config/
    │   ├── env.ts            # Environment variable validation
    │   ├── providers.ts      # OAuth provider configs
    │   └── routes.ts         # Route path constants
    ├── adapters/
    │   ├── db-adapter.ts     # Neon Postgres adapter
    │   └── better-auth-adapter.ts  # Better-Auth adapter setup
    ├── http/
    │   ├── handlers.ts       # Next.js route handlers
    │   └── middleware.ts     # Auth middleware
    ├── ui/
    │   ├── components/
    │   │   ├── AuthForm.tsx
    │   │   ├── SocialButtons.tsx
    │   │   └── PasswordField.tsx
    │   └── pages/
    │       ├── LoginPage.tsx
    │       └── RegisterPage.tsx
    └── index.ts              # Single public entry point

app/
├── api/
│   └── auth/
│       └── [...route]/
│           └── route.ts      # Better-Auth API handler
├── login/
│   └── page.tsx              # Login page (uses lib/auth/ui)
└── dashboard/
    └── page.tsx               # Example protected page

tests/
├── unit/
│   └── lib/
│       └── auth/
│           └── core/         # Unit tests for core logic
└── integration/
    └── auth/                  # Integration tests for auth flows
```

**Structure Decision**: Package-style structure in `lib/auth/` with clear separation: core (pure logic), config (settings), adapters (DB), http (Next.js), ui (React). Single entry point via `lib/auth/index.ts`. Rest of app imports only from this entry point.

## Complexity Tracking

No violations - structure follows constitution principles.

