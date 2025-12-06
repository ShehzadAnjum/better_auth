# Tasks: Reusable Authentication Module

**Input**: Design documents from `/specs/001-auth-module/`
**Prerequisites**: plan.md (required), spec.md (required for user stories), research.md, data-model.md, contracts/

**Tests**: Manual testing for all flows. Jest + Testing Library for core functions.

**Organization**: Tasks grouped by user story to enable independent implementation and testing.

## Phase 1: Setup (Shared Infrastructure)

**Purpose**: Project initialization and basic structure

- [x] T001 Create project structure per implementation plan
- [x] T002 Initialize Next.js project with TypeScript and Tailwind CSS
- [x] T003 [P] Configure linting and formatting tools
- [x] T004 [P] Install Better-Auth, Neon, shadcn/ui dependencies
- [x] T005 [P] Set up Tailwind CSS with brand colors and dark theme

---

## Phase 2: Foundational (Blocking Prerequisites)

**Purpose**: Core infrastructure that MUST be complete before ANY user story can be implemented

**⚠️ CRITICAL**: No user story work can begin until this phase is complete

- [ ] T006 Setup environment variable validation (lib/auth/config/env.ts)
- [ ] T007 [P] Create Better-Auth server instance (lib/auth/core/server.ts)
- [ ] T008 [P] Create Better-Auth client instance (lib/auth/core/client.ts)
- [ ] T009 Setup Neon Postgres database connection
- [ ] T010 Configure Better-Auth database adapter for Neon
- [ ] T011 Create database schema/types (lib/auth/core/schema.ts)
- [ ] T012 Setup Better-Auth API route handler (app/api/auth/[...route]/route.ts)
- [ ] T013 Create route path constants (lib/auth/config/routes.ts)
- [ ] T014 Create provider configurations (lib/auth/config/providers.ts)

**Checkpoint**: Foundation ready - user story implementation can now begin

---

## Phase 3: User Story 1 - Email/Password Authentication (Priority: P1) 🎯 MVP

**Goal**: Users can create accounts and sign in using email and password

**Independent Test**: Create account with email/password → Sign in → Access protected route → Sign out

### Implementation for User Story 1

- [ ] T015 [US1] Create AuthForm component with email/password fields (lib/auth/ui/components/AuthForm.tsx)
- [ ] T016 [US1] Create LoginPage component (lib/auth/ui/pages/LoginPage.tsx)
- [ ] T017 [US1] Create RegisterPage component (lib/auth/ui/pages/RegisterPage.tsx)
- [ ] T018 [US1] Implement email/password sign-up API integration
- [ ] T019 [US1] Implement email/password sign-in API integration
- [ ] T020 [US1] Add form validation and error handling
- [ ] T021 [US1] Add loading states to auth forms
- [ ] T022 [US1] Create login page route (app/login/page.tsx)
- [ ] T023 [US1] Test: Manual test of sign-up flow
- [ ] T024 [US1] Test: Manual test of sign-in flow
- [ ] T025 [US1] Test: Manual test of error handling (invalid credentials)

**Checkpoint**: User Story 1 should be fully functional and testable independently

---

## Phase 4: User Story 2 - Google OAuth Login (Priority: P2)

**Goal**: Users can sign in using their Google account

**Independent Test**: Click "Continue with Google" → Complete OAuth → Access protected route

### Implementation for User Story 2

- [ ] T026 [US2] Create SocialButtons component (lib/auth/ui/components/SocialButtons.tsx)
- [ ] T027 [US2] Configure Google OAuth provider in Better-Auth
- [ ] T028 [US2] Implement Google OAuth callback handler
- [ ] T029 [US2] Add Google button to LoginPage
- [ ] T030 [US2] Test: Manual test of Google OAuth flow (first time)
- [ ] T031 [US2] Test: Manual test of Google OAuth flow (returning user)
- [ ] T032 [US2] Test: Manual test of OAuth cancellation/error

**Checkpoint**: User Stories 1 AND 2 should both work independently

---

## Phase 5: User Story 3 - Protected Routes & Session Management (Priority: P2)

**Goal**: Unauthenticated users redirected to login, authenticated users can access protected content and sign out

**Independent Test**: Access protected route unauthenticated (redirect) → Sign in → Access route (success) → Sign out (redirect)

### Implementation for User Story 3

- [ ] T033 [US3] Create auth middleware (lib/auth/http/middleware.ts)
- [ ] T034 [US3] Implement route protection helper functions
- [ ] T035 [US3] Create Next.js middleware (middleware.ts at root)
- [ ] T036 [US3] Implement getCurrentUser server helper
- [ ] T037 [US3] Implement sign-out functionality
- [ ] T038 [US3] Create example protected page (app/dashboard/page.tsx)
- [ ] T039 [US3] Test: Manual test of protected route redirect
- [ ] T040 [US3] Test: Manual test of authenticated access
- [ ] T041 [US3] Test: Manual test of sign-out flow
- [ ] T042 [US3] Test: Manual test of session persistence (refresh)

**Checkpoint**: All user stories should now be independently functional

---

## Phase 6: Package Structure & Polish

**Purpose**: Finalize module structure and add polish

- [ ] T043 Create main auth module index.ts export (lib/auth/index.ts)
- [ ] T044 [P] Add TypeScript types exports
- [ ] T045 [P] Add JSDoc documentation to public APIs
- [ ] T046 Setup Jest testing framework
- [ ] T047 Add unit tests for env validation (tests/unit/lib/auth/config/env.test.ts)
- [ ] T048 Add unit tests for route protection helpers
- [ ] T049 Verify all imports use single entry point (lib/auth/index.ts)
- [ ] T050 Code cleanup and refactoring
- [ ] T051 Update quickstart.md with usage examples

---

## Dependencies & Execution Order

### Phase Dependencies

- **Setup (Phase 1)**: No dependencies - can start immediately ✅
- **Foundational (Phase 2)**: Depends on Setup completion - BLOCKS all user stories
- **User Stories (Phase 3-5)**: All depend on Foundational phase completion
  - User stories can proceed sequentially in priority order (P1 → P2)
- **Polish (Phase 6)**: Depends on all desired user stories being complete

### Within Each User Story

- Core implementation before integration
- Manual testing after each feature
- Story complete before moving to next priority

### Parallel Opportunities

- All Setup tasks marked [P] can run in parallel ✅
- All Foundational tasks marked [P] can run in parallel (within Phase 2)
- Once Foundational phase completes, user stories proceed sequentially (P1 → P2)

---

## Implementation Strategy

### MVP First (User Story 1 Only)

1. Complete Phase 1: Setup ✅
2. Complete Phase 2: Foundational (CRITICAL - blocks all stories) ← **CURRENT**
3. Complete Phase 3: User Story 1
4. **STOP and VALIDATE**: Test User Story 1 independently
5. Deploy/demo if ready

### Next Steps

Starting with Phase 2, Task T006: Environment variable validation

