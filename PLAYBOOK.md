# Feature Development Playbook

This document defines the **ONLY** way to build features in this architecture.
Follow these rules strictly.

## 1. Canonical Feature Structure (Mandatory)
Every feature **MUST** follow this exact structure:

```text
src/features/dashboard/
├── domain/        # 🟢 PURE TS Logic (Entities, Rules, Validation)
│   ├── model.ts   # Data structures (interfaces/types)
│   └── rules.ts   # Core business logic (pure functions)
├── components/    # 🟡 React (Server & Client Components)
├── actions/       # 🔵 Server Actions (Interop)
├── index.ts       # 🟢 Public API (Exports to app/)
└── README.md      # Feature documentation
```

### The `domain/` Rule
*   **NO** React.
*   **NO** Next.js imports.
*   **NO** Browser APIs.
*   **NO** Server code (db calls).
*   **ONLY** Pure TypeScript.
*   *Why?* The domain logic is the heart of the feature. It must be testable without a framework.

## 2. Data Access (Server Actions + Ports)
*   **Pattern**: Features define *what* they need via Repository Interfaces (Ports).
*   **Impl**: Server Actions import from `@server/ports` to fetch data.
*   **Injection**: The actual implementation is wired up in the Server Layer.

### Example Flow
1.  **Feature**: `features/auth/action.ts` calls `AuthRepository.getUser()`.
2.  **Server**: `server/ports/auth-repository.ts` defines the Interface.
3.  **Service**: `server/services/prisma-auth-repository.ts` Implements it.

**DON'T** import `db` (Prisma) directly in a Feature.
**DON'T** use `fetch` in a Feature.

## 3. Adding UI
*   **DO** use components from `@ui/*`.
*   **DO** build feature-specific composite components in `components/`.
*   **DON'T** import 3rd party UI libs directly. Use `@ui` adapters.

## 4. Anti-Patterns (Immediate Rejection)
1.  **The "API" Folder Shortcut**
    *   *Violation*: Creating a `src/features/api` folder with `fetch` calls.
    *   *Fix*: Use Server Actions.
2.  **The "Domain Leaking"**
    *   *Violation*: Defining a Zod schema in `components/form.tsx`.
    *   *Fix*: Move Schema to `domain/validation.ts`.
3.  **The "Direct DB Access"**
    *   *Violation*: `import { db } from '@/server/db'` in a Server Action.
    *   *Fix*: Import an interface from `@server/ports`.
