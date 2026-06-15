# Migration Safety Proof

This document proves how the architecture satisfies the "2-Year Survival Invariant".

## Scenario 1: Replacing the UI Library
**Current**: TailwindCSS + HeadlessUI
**Target**: ChakraUI / PandaCSS

### Impact Analysis
 | Layer | Status | Reason |
 | :--- | :--- | :--- |
 | `src/features` | **UNTOUCHED** | Features only import generic components from `@ui`. |
 | `src/domain`   | **UNTOUCHED** | Pure TS has no UI. |
 | `src/ui`       | **REWRITE**   | Only this folder needs changes. |

---

## Scenario 2: Replacing the ORM
**Current**: Prisma
**Target**: Drizzle

### Impact Analysis
 | Layer | Status | Reason |
 | :--- | :--- | :--- |
 | `src/features` | **UNTOUCHED** | Features interact with `server/ports` interfaces. |
 | `src/server/ports`| **UNTOUCHED** | Interfaces (e.g., `findUser(id)`) don't care about ORM. |
 | `src/server/services`| **REWRITE** | Replace `PrismaUserRepo` with `DrizzleUserRepo`. |

### Steps
1.  Install Drizzle.
2.  Create new classes in `src/server/services` implementing existing Ports.
3.  Update the Dependency Injection (or Factory) to return Drizzle instances.
4.  **Done**. Features don't know the DB changed.

---

## Scenario 3: Replacing a Third-Party Service (e.g. Emails)
**Current**: Resend
**Target**: SendGrid

### Impact Analysis
 | Layer | Status | Reason |
 | :--- | :--- | :--- |
 | `src/features` | **UNTOUCHED** | Calls `EmailPort.send()`. |
 | `src/server/services` | **REWRITE** | Only the specific `ResendService.ts` changes. |

### Steps
1.  Create `SendGridService` implementing `EmailPort`.
2.  Swap the instance.
3.  **Done**.

---

## Scenario 4: Replacing Auth (Bounded Context)
**Current**: Custom
**Target**: Clerk

This is distinct because Auth is a **Feature**, not just a utility.

### Impact Analysis
 | Layer | Status | Reason |
 | :--- | :--- | :--- |
 | `src/features/auth` | **REWRITE** | The Domain logic for Auth is changing entirely. |
 | `src/features/dashboard` | **UNTOUCHED** | If it strictly used `AuthPort.getUser()`, it survives. |
 | `src/server` | **UPDATE** | New adapters for Clerk webhooks/API. |

*Note*: If `dashboard` imported `User` entity from `features/auth/domain`, and Clerk has a different shape, an adapter might be needed in `dashboard`, or `features/auth` must expose the *Canonical App User* shape regardless of the provider.
