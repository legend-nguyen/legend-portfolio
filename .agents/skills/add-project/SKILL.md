---
name: add-project
description: >-
  Add a new personal or enterprise project to this portfolio following the
  existing projects-data, i18n (EN/VN), and AI chatbot knowledge conventions
  without editing JSX. Use when the user invokes the add-project skill or asks
  to add a new project with inputs such as website link, website name, logo,
  githubUrl, stack, or project screenshots.
---

# Add Project

Add a new project to the portfolio by updating data, i18n, and chatbot knowledge files only — **no JSX edits needed**.

## 1. Parse User Input

Accept any subset of the following fields (freeform or structured). **Any field not provided means the project does not have it — never fabricate links, credentials, or screenshots.**

| Input | Maps to | When omitted |
| :--- | :--- | :--- |
| **Link website** | `demoUrl`, `mockupUrl` (clean domain/path without `https://`) | `demoUrl: ""`, `mockupUrl` derived from slug |
| **Tên website** | `title` (EN & VN), `id` (short kebab/camel slug) | Ask the user if missing |
| **Logo** | `logo` (đường dẫn ảnh trong `public/images/projects/...`, hiển thị nhỏ cạnh tiêu đề) + `icon` (`lucide-react` fallback) | Bỏ qua `logo`, chọn `icon` phù hợp từ `lucide-react` |
| **githubUrl** | `githubUrl` | `""` (GitHub icon auto-hides) |
| **Stack** | `stack` (3–4 short card badges) & `fullStack` (5–7 modal badges) | Use only verified technologies from input/site; do not guess |
| **Các hình ảnh** | `image` (card thumbnail, `16 / 10`) & `detailImages` (modal gallery) | `image: ""` (renders placeholder automatically); omit `detailImages` |
| **Nhóm** *(optional)* | `PERSONAL_PROJECTS` (default) or `ENTERPRISE_PROJECTS` | Default to `PERSONAL_PROJECTS` |
| **Tài khoản demo** *(optional)* | `demoCredentials: { username, password }` | Omit completely |
| **Thời gian / Meta** *(optional)* | `projects.items.<id>.meta` | `""` |

### Image Handling Rules
- Store all project images under `public/images/projects/`. If the user supplies local file paths outside `public/images/projects/`, copy them into `public/images/projects/` first.
- **0 images**: set `image: ""` and omit `detailImages`.
- **1 image**: set `image: "/images/projects/<file>"` and omit `detailImages`.
- **2+ images**: set `image` to the 1st image (card thumbnail) and `detailImages` to the full ordered array (enables the drag/swipe book-flip gallery in the detail modal automatically).

## 2. Inspect Live Website (when Link website is provided)

Before writing descriptions, inspect the live website at `demoUrl`:
- Visit the URL (use the `browser` subagent for client-rendered/interactive apps, or `search_web`/fetch for static sites) to observe what the app actually does, its core modules/features, target users, and workflow.
- Distill what you observed into concise, accurate copy for `categoryLabel`, `summary`, `description`, `role`, `impact`, and `imageAlt` in both English and Vietnamese.
- If the site is gated behind login (and no `demoCredentials` were given) or unreachable, base the copy strictly on what is publicly visible and user-provided — never invent features.

## 3. Update Project Files (No JSX Edits)

1. **`components/projects/projects-data.ts`**
   - Add 1 `Project` object to `PERSONAL_PROJECTS` (default) or `ENTERPRISE_PROJECTS` following the `legentail` entry pattern.
   - `id` powers `/projects#<id>` deep links (automatically switches to the right tab and opens the detail modal).
   - Set `imageRatio: 16 / 10`.
   - Leave `githubUrl: ""` / `demoUrl: ""` if not provided; omit `demoCredentials` if not provided.

2. **`shared/i18n/translation-keys.ts`**
   - Add `projects.items.<id>` with keys: `iconLabel`, `categoryLabel`, `title`, `summary`, `description`, `role`, `impact`, `meta`, `imageAlt`.

3. **`shared/i18n/translates/lang-en.ts` & `shared/i18n/translates/lang-vn.ts`**
   - Fill `projects.items.<id>` in both English and Vietnamese matching the concise, technical tone and length of existing entries (`legentail`, `hr`, `recruitment`).
   - `summary`: 1 crisp sentence (fits 2-line clamp on card).
   - `description`: 2–3 concise sentences covering purpose & core features.
   - `role`: 1 sentence on architecture/engineering contribution.
   - `impact`: 1 sentence on practical value/outcome.
   - `meta`: `""` unless timeline/meta was explicitly provided.

4. **`lib/chat/knowledge.ts`**
   - Add 1 concise `{ type: "PROJECT", title, content, url: "/projects" }` entry (next to existing `PROJECT` entries) so the portfolio AI assistant knows about the new project. Keep it brief to respect chatbot token budget.

### Automatic UI Behavior (Do Not Edit UI Files)
- `/projects` (`components/projects/projects.tsx`) automatically renders the project in its tab, displays GitHub/Demo icons beside `type-heading` only when non-empty, enables the book-flip gallery when `detailImages` has 2+ images, shows the image placeholder when `image` is `""`, and renders the collapsed-by-default `DemoCredentialsDisclosure` + card `KeyRound` trigger when `demoCredentials` is set.
- Home (`components/home/featured-work.tsx`) automatically prioritizes `[...PERSONAL_PROJECTS, ...ENTERPRISE_PROJECTS].slice(0, 3)`.

## 4. Verify

1. Confirm every referenced `/images/projects/...` file exists in `public/images/projects/`.
2. Run `npm run typecheck` and `npm run lint` and fix any issues.
3. Report the updated files and summarize the generated EN/VN project description so the user can review or tweak any wording.

## Example Invocation

```text
/add-project
- Link website: https://example.vercel.app/
- Tên website: ExampleApp
- Logo: Store
- githubUrl: https://github.com/user/example-app
- Stack: Next.js, TypeScript, Tailwind CSS, PostgreSQL
- Hình ảnh: public/images/projects/example_1.png, public/images/projects/example_2.png
```

