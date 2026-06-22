# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a full-stack admin platform called "硅谷甄选运营平台" (Guigu Select Admin) — a Vue 3 + Go (Gin) enterprise management system with RBAC (Role-Based Access Control) and product management features.

The repo root (`ATguiguuu/`) contains two sub-projects:

| Directory | Tech Stack | Description |
|---|---|---|
| `admin_project/` | Vue 3 + TypeScript + Vite + Pinia + Element Plus | Frontend SPA |
| `vue3_admin_backend/` | Go + Gin + MySQL + Viper + Zap | Backend API server |

## Key Commands

### Frontend (admin_project/)

```bash
pnpm install          # Install dependencies (requires pnpm@11.1.2, Node 20.19+ or 22.12+)
pnpm dev              # Start dev server with Vite (opens browser)
pnpm build            # TypeScript check + production build
pnpm preview          # Preview production build locally
pnpm lint             # ESLint on src/
pnpm fix              # ESLint with --fix
pnpm format           # Prettier format all files
pnpm lint:eslint      # ESLint fix only (ts/vue files)
pnpm lint:style       # Stylelint fix only (css/scss/vue files)
```

### Backend (vue3_admin_backend/)

```bash
go run main.go -f config.yaml          # Start backend server (default port 10086)
go run main.go -f conf/config.yaml     # Alternative config path
```

Swagger docs are available at `http://127.0.0.1:10086/swagger/index.html` after backend is running.

## Frontend Architecture

### Entry & Boot

`src/main.ts` → `App.vue` → `router/index.ts` (vue-router, createWebHistory) → `permission.ts` (global beforeEach guard for auth + fetch user info)

### Routing (`src/router/router.ts`)

Static route definitions in `constantRoute`. Three main feature areas:
- **`/acl`** — RBAC: User Management, Role Management, Menu/Permission Management
- **`/product`** — E-commerce: Trademark (Brand), Attr (Property), SPU, SKU management
- **`/screen`** — Data visualization dashboard

Layout is shared via `src/layout/index.vue` (sidebar + top nav + main content area).

### State Management (Pinia)

- `src/store/modules/user.ts` — Auth state (token, username, avatar, menuRoutes). Actions: `userLogin`, `UserInfo`, `userLogout`. Token persisted in localStorage via `src/utils/token.ts`.
- `src/store/modules/layout_setting.ts` — Sidebar fold/unfold state.
- `src/store/modules/Category.ts` — Product category tree state (c1/c2/c3 levels).
- Types in `src/store/modules/types/type.ts`.

### API Layer

Organized by domain under `src/api/`:
- `api/acl/` — User, Role, Permission/Menu APIs
- `api/product/` — Trademark, Category, Attr, SPU, SKU APIs
- `api/user/` — Login/auth APIs

Each domain has:
- `index.ts` — API functions using `axios` via `src/utils/request.ts` (interceptors for JWT token injection, error handling)
- `type.ts` — TypeScript interfaces for request/response shapes

### Key Patterns

- All view components use `<script setup lang="ts">` with Vue 3 Composition API
- Forms use Element Plus with custom validators (not async)
- Drawer/Dialog components for modals (add/edit)
- `window.location.reload()` after successful form submission (simpler than reactive refresh)
- Mock data via `vite-plugin-mock` in dev

## Backend Architecture (Go/Gin)

### Directory Structure

```
vue3_admin_backend/
├── controller/    # HTTP handlers (one per domain: user, role, menu, trademark, attr, sku, spu, category)
├── service/       # Business logic layer
├── dao/mysql/     # Data access layer (sqlx queries)
├── model/         # Request/Response structs
├── middleware/     # JWT auth, CORS
├── router/router.go  # Route registration, grouped by /admin/acl and /admin/product
├── settings/      # Viper config loader
├── logger/        # Zap logger setup
├── pkg/           # Snowflake ID generator, translation
└── main.go        # Bootstrap: config → logger → mysql → snowflake → router → server
```

### Authentication Flow

1. Frontend sends login POST to `/admin/acl/index/login`
2. Backend issues JWT token, frontend stores in localStorage
3. Axios request interceptor injects token into `headers.token`
4. `JWTAuthMiddleware` validates JWT on protected routes
5. `permission.ts` frontend guard calls `/admin/acl/index/info` on navigation to populate user info + menu routes

### API Groups (all prefixed `/admin`)

**`/admin/acl`** — Access Control (JWT required):
- `POST /index/login`, `POST /index/logout`, `GET /index/info`
- User CRUD: `POST /user/save`, `GET /user/:page/:limit`, `PUT /user/update`, `DELETE /user/remove/:id`, `DELETE /user/batchRemove`
- Role assignment: `GET /user/toAssign/:adminId`, `POST /user/doAssignRole`
- Role CRUD: `POST /role/save`, `GET /role/:page/:limit`, `PUT /role/update`, `DELETE /role/remove/:id`
- Menu CRUD: `POST /permission/save`, `GET /permission`, `PUT /permission/update`, `DELETE /permission/remove/:id`
- Menu assignment: `GET /permission/toAssign/:roleId`, `POST /permission/doAssign`

**`/admin/product`** — Product Management (JWT required):
- File upload, Trademark (brand), Category (3-level tree), Attr, SPU, SKU endpoints

## Important Notes

- Backend uses snowflake IDs (int64) for all entities — frontend `row.id` is numeric, not a string
- The backend module path is `vue3_admin` (not the directory name)
- Config is loaded via Viper from a YAML file (path via `-f` flag)
- Database schema is initialized from `init-sql/` directory
- No test framework configured — manual testing through the frontend UI or curl
