# Architecture Contract

This project adheres to a **Feature-Driven Monolith** architecture.
The goal is long-term survival (3-5+ years) by enforcing strict boundaries.

## 0. Framework Assumption (Immutable)
> [!IMPORTANT]
> **Next.js (App Router, RSC, Server Actions) is the permanent framework.**
> We do NOT abstraction away the framework. We embrace it.
> - **Server Actions** are our API layer.
> - **React Server Components (RSC)** are our default component type.
> - **Next.js Routing** is our router.

## 1. Directory Structure & Responsibilities

### `src/app` (Integration Layer)
- **Purpose**: Next.js App Router entry points (`page.tsx`, `layout.tsx`, `icon.tsx`).
- **Responsibility**: Routing, Layouts, Metadata, Composition.
- **Rules**:
    - ❌ NO business logic.
    - ❌ NO direct database calls (delegate to `@server`).
    - ❌ NO UI components defined here (import from `@features` or `@ui`).
    - ✅ Import features to compose pages.

### `src/features` (Business Capabilities)
- **Purpose**: Isolated business verticals (e.g., `auth`, `payments`, `dashboard`).
- **Responsibility**: All logic, UI, and domain rules specific to a vertical.
- **Rules**:
    - ✅ **MUST** contain a `domain/` folder for pure TS business logic (No React, No Next, No Browser).
    - ❌ NO imports from other sibling features.
    - ❌ NO direct client-side fetching (use Server Actions via hooks).
    - ✅ Expose a distinct public API (`index.ts`).

### `src/ui` (Design System)
- **Purpose**: Dumb, reusable UI components (Buttons, Inputs, Modals).
- **Responsibility**: Visual consistency, accessibility.
- **Rules**:
    - ❌ NO business logic.
    - ❌ NO direct backend calls.
    - ✅ Pure components only.

### `src/core` (Framework Agnostic Utilities)
- **Purpose**: Shared helpers, types, and constants.
- **Responsibility**: Date formatting, string manipulation, validation schemas.
- **Rules**:
    - ❌ NO React / Next.js dependencies.

### `src/server` (Backend Services)
- **Purpose**: The "Backend" of our application.
- **Structure**:
    - `ports/`: Interfaces defining *what* needs to be done (e.g., `UserRepository`).
    - `services/`: Implementations defining *how* it is done (e.g., `PrismaUserRepository`).
- **Rules**:
    - ❌ Features NEVER import from `services/` directly.
    - ✅ Features ONLY import from `ports/` (Inversion of Control).
    - ✅ `app/` injects `services` into features (if needed) or services are resolved via DI container.

## 2. The "2-Year Survival Invariant"
If we delete `node_modules` and change our UI library (e.g., from Tailwind to Emotion) or our ORM (e.g., from Prisma to Drizzle), **`src/features` should remain largely untouched**.

## 3. Enforcement
These rules are enforced via:
1. **ESLint**: `no-restricted-imports`.
2. **TypeScript**: Path aliases `@features/*` and `@server/ports`.
3. **Code Review**: Zero tolerance for violations.
