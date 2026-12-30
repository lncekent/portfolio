# Lance Kent portfolio · VS Code Codex guide

This repository powers [lancekent.dev](https://lancekent.dev/). Preserve one personal portfolio for software development, AI engineering, automation and Lance’s career journey.

## Start here

1. Read the assigned issue, its latest decisions and the requested acceptance IDs. Check [existing agent notes](.agents/AGENTS.md), [product brief](docs/PRD.md) and [task history](docs/task_state.md) where relevant. Verify current behavior in the source. Historical tasks are context, not additional scope.
2. Before editing, explain the problem, why it matters and the proposed approach. Follow Lance’s selected option when the handoff already specifies it. Present alternatives for unresolved product decisions and let Lance choose.
3. Check `git status --short --branch`. Preserve unrelated work. Use a focused branch from current `main` for each PR. For revisions, work on the existing PR branch.
4. Implement only the requested scope. Verify the behavior and use the [PR template](.github/pull_request_template.md). Return the issue URL, PR URL, head commit, checks and any gaps. Do not merge or deploy on Lance’s behalf.

## Find the relevant code

| Area | Start here |
| --- | --- |
| Routes and navigation | `src/App.jsx`, `src/components/Sidebar.jsx` |
| Project records, skills, experience and blog data | `src/data.jsx` |
| Page composition | `src/pages/` and matching folders in `src/components/` |
| Project lists | `src/components/projects/ProjectsContent.jsx` and `ProjectSubContent.jsx` |
| Project details | `src/components/projects/ProjectSelectedContent.jsx` |
| Layout and cards | `src/components/BentoCard.jsx` and existing Tailwind utilities |

## Development conventions

- Use React 19, JavaScript/JSX, functional components, hooks, React Router and Tailwind v4.
- Before creating a component, search `src/components/`, including the shadcn primitives in `src/components/ui/`, and check how similar features use them. Reuse or compose existing components when they fit so spacing, alignment, responsive behavior and animations stay consistent. Leave shared shadcn primitives unchanged.
- Keep content in `src/data.jsx`. Derive views from existing records. Preserve stable slugs, existing URLs, team credits and verified outcomes. Keep client data, credentials and unpublished material out of commits and screenshots.
- Preserve the bento layout, keyboard access, mobile drawer, class-based dark mode, loading states and responsive behavior. Avoid unrelated formatting, dependency changes and layout rewrites.

## Checks and handoff

Use Node.js 22 to match CI. Start with `npm ci` in a clean checkout and `npm run dev` for local review. Run `npm run lint`, `npm run build` and `git diff --check` for app changes. Use `npm run preview` to check the production build when needed. The current CI workflow builds the app. There is no `npm test` script.

For documentation changes, check Markdown, file paths, internal links and the staged diff with `git diff --cached --check`. Report any skipped check with its reason.

VS Code Codex implements and self-checks. ChatGPT reviews code against the issue when Lance shares the PR. Lance reviews UI, copy and the final merge decision. Leave both independent reviews pending when opening a PR. See [review workflow](docs/REVIEW_WORKFLOW.md).
