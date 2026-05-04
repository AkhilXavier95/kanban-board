# Kanban board

A [Next.js](https://nextjs.org) App Router app with Tailwind CSS for design tokens, [Ant Design](https://ant.design/) for UI, [TanStack Query](https://tanstack.com/query) for cached data fetching, and [Axios](https://axios-http.com/) for HTTP (with interceptors wired to Ant Design messages).

---

## Prerequisites

- **Node.js** 22+ (Dockerfile targets Node 22)
- **pnpm** — pinned via `packageManager` in [`package.json`](package.json); enable with [Corepack](https://pnpm.io/installation):

  ```bash
  corepack enable
  ```

---

## Scripts

| Command             | Description                                                                        |
| ------------------- | ---------------------------------------------------------------------------------- |
| `pnpm dev`          | Start the dev server (Turbopack) at [http://localhost:3000](http://localhost:3000) |
| `pnpm build`        | Production build                                                                   |
| `pnpm start`        | Run the production server (after `pnpm build`)                                     |
| `pnpm lint`         | ESLint                                                                             |
| `pnpm docker:build` | Build the Docker image as `kanban-board`                                           |
| `pnpm docker:up`    | `docker compose up --build`                                                        |
| `pnpm docker:down`  | `docker compose down`                                                              |

---

## Environment variables

| Variable              | Required | Description                                                                                                                                             |
| --------------------- | -------- | ------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `NEXT_PUBLIC_API_URL` | No       | Base URL for the Axios client (`api` in [`lib/axiosIntercepter.ts`](lib/axiosIntercepter.ts)). Leave empty to call only absolute URLs from the browser. |

Create a `.env.local` file in the project root (ignored by Git) for local values.

---

## Project layout

```
app/                 App Router routes, layouts, global CSS
components/
  ui/               Reusable wrappers around Ant Design (see below)
  Icons/            SVG icon components + barrel [`index`](components/Icons/index.ts)
  AntDesignShowcase.tsx, AppProviders.tsx, QueryProvider.tsx
constant/
  antd-theme.ts     Ant Design ThemeConfig aligned with brand colors
  global.ts         Shared constants (e.g. Tailwind swatch class lists)
hooks/
  queries/          useQuery / useMutation hooks (co-located with API usage)
lib/
  axiosIntercepter.ts   Shared Axios instance + response interceptors
  cx.ts                 Small className join helper
  query-keys.ts          Central React Query keys
```

Paths use the `@/` alias configured in [`tsconfig.json`](tsconfig.json).

---

## Design system (Tailwind v4)

Tokens live in [`app/globals.css`](app/globals.css) under `@theme inline` and `:root` (with a `prefers-color-scheme: dark` block):

- **Colors:** `primary`, `secondary`, `tertiary`, `neutral` scales (50–950), plus semantic `background`, `foreground`, `surface`, `border`, `ring`.
- **Typography:** **Manrope** for headings (`font-heading`), **Inter** for body (`font-sans` / `font-label`).
- **Components:** Utility-style classes prefixed with `ds-` for buttons, inputs, nav pills, progress (see [`app/globals.css`](app/globals.css) `@layer components`).

Fonts load in [`app/layout.tsx`](app/layout.tsx) via `next/font/google`.

---

## UI layer (`@/components/ui`)

Ant Design primitives are wrapped in PascalCase files under [`components/ui/`](components/ui/) and exported from [`components/ui/index.ts`](components/ui/index.ts). Import everything from a single barrel:

```ts
import {
  Button,
  Card,
  Form,
  Input,
  Modal,
  MutedText,
  PageHeading,
  SectionHeading,
  Select,
  Space,
  Spin,
  TextArea,
} from "@/components/ui";
```

Each wrapper forwards Ant Design props; defaults include things like `allowClear` on inputs, padded card bodies, and explicit text colors so copy stays readable next to Tailwind-driven light/dark **page** backgrounds. The app shell still uses Ant Design’s **light** algorithm unless you add a dark algorithm to `ConfigProvider` (optional follow-up).

Root providers: [`AntdRegistry`](https://github.com/ant-design/nextjs-registry) → `ConfigProvider` + `App` → `QueryProvider` in [`components/AppProviders.tsx`](components/AppProviders.tsx), mounted from [`app/layout.tsx`](app/layout.tsx).

Theme tokens sit in [`constant/antd-theme.ts`](constant/antd-theme.ts).

---

## Data fetching

### Axios (`lib/axiosIntercepter.ts`)

- Export: **`api`** — preconfigured Axios instance (`baseURL` from `NEXT_PUBLIC_API_URL`, JSON headers, 30s timeout).
- **Response interceptor**
  - **Success toast** (`antd` `message.success`): defaults to **`true`** for `POST`, `PUT`, `PATCH`, `DELETE`; override per request with `showSuccessToast: true | false`.
  - **Error toast** (`message.error`): on unless `skipErrorToast: true` on the request config.
  - Reads `response.data.message` when it’s a string for toast text where applicable.
- Toasts run only in the browser (`typeof window !== "undefined"`).

### TanStack Query

- **`QueryProvider`** ([`components/QueryProvider.tsx`](components/QueryProvider.tsx)) wraps the app with a stable `QueryClient` in the browser (`isServer`-aware defaults: `staleTime` ~60s, `retry: 1`, etc.).
- **Hooks** belong under [`hooks/queries/`](hooks/queries/) (example: [`demo-post.ts`](hooks/queries/demo-post.ts)).
- **Keys:** define in [`lib/query-keys.ts`](lib/query-keys.ts) so invalidation stays consistent.

Usage pattern: **`useQuery` / `useMutation`** call `api` inside `queryFn` / `mutationFn`.

---

## Docker

Production image: multi-stage build with **pnpm**, **standalone** Next output (`output: "standalone"` in [`next.config.ts`](next.config.ts)).

[`docker-compose.yml`](docker-compose.yml) exposes **`3000:3000`**. Build and run:

```bash
pnpm docker:up
```

---

## Local development notes

1. **Hydration warnings:** extensions (e.g. Grammarly) can inject attributes onto `<body>`. [`app/layout.tsx`](app/layout.tsx) sets `suppressHydrationWarning` on `<body>` to avoid noisy mismatches in dev.
2. **Next.js internals:** This repo targets **Next 16.x** behaviors; when in doubt check the shipped docs under `node_modules/next/dist/docs/` per [`AGENTS.md`](AGENTS.md).

---

## Learn more

- [Next.js documentation](https://nextjs.org/docs)
- [Ant Design + Next.js (App Router)](https://ant.design/docs/react/use-with-next)
- [TanStack Query](https://tanstack.com/query/latest)
- [pnpm](https://pnpm.io/)
