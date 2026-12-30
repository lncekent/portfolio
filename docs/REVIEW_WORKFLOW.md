# Portfolio review workflow

## Who does what

| Owner | Responsibility | Handoff |
| --- | --- | --- |
| ChatGPT | Write the issue, scope the next task and review code | Acceptance IDs, developer prompt, findings and verdict |
| VS Code Codex | Implement one agreed change and verify it | PR link, commit, checks, preview and remaining gaps |
| Lance | Decide scope, review UI and copy, report bugs and decide when to merge | UI verdict, reproduction steps and optional improvements |

## From issue to merge

1. Lance sends the developer prompt with the GitHub issue and acceptance IDs. Make the issue the shared record of requirements.
2. The developer follows [AGENTS.md](../AGENTS.md), opens a focused PR against `main` and fills in the [template](../.github/pull_request_template.md). Suggested branch names include `feat/42-project-filters`, `fix/42-filter-history` and `docs/42-review-guide`. Use short commit subjects such as `feat: preserve project filters on refresh`.
3. Lance shares the PR URL with ChatGPT for code QA. In parallel, Lance checks the preview. The template records the reviews. It does not trigger an automatic reviewer.
4. For each confirmed defect, the developer fixes the same branch, reruns affected checks and identifies the new commit. Review the updated diff and retest the reported steps. Track optional enhancements separately.
5. Lance decides whether to merge after reviewing the evidence and unresolved risks. Keep a multi-PR issue open until all required sections have been verified.

## Code QA checklist

- Compare the actual base-to-head diff and CI results with each scoped acceptance ID. Record the reviewed commit. Mark each ID **Pass**, **Fail** or **Unverified** with evidence. Exclude deferred IDs from the current verdict.
- Review data handling, routes, component behavior, edge cases, accessibility, regressions and test coverage. Distinguish checks run independently from developer-reported results.
- For each blocking finding, include severity, file and line, expected and actual behavior, reproduction steps and a retest. Separate suggestions from blockers. Use **Ready**, **Changes requested** or **Verification pending** for the code verdict. Report UI status separately.

## UI QA checklist for Lance

Open the PR preview on a phone and desktop. Check both themes, readable copy, spacing, navigation, keyboard focus and zoom. Try the primary action and one unusual case. Include browser, viewport, URL, steps, expected behavior, actual result and a screenshot when reporting a problem.

### Example for project filtering

1. Open `/projects?category=ai`. Confirm PlantCam and eHakbang each appear once. Reload, open a project and go Back. The AI choice should remain selected.
2. Open `/projects?category=unknown&ref=cv`. Confirm all projects appear. Select Software Development, then All Projects. The URL should keep `ref=cv`.
3. Select AI Automation. Check for verified workflows or a clear empty state with a working reset. Try each control using the keyboard at 200% zoom.

## Reusable handoffs

**Developer prompt**

> Read AGENTS.md and issue [URL]. Implement only [IDs] on a focused branch. Explain the plan, use the approved scope, verify each ID and open a PR with the template. Share the PR, commit, evidence, preview steps and any remaining gaps. Leave merge and independent reviews to us.

**Code review prompt**

> Review [PR URL] against [issue URL] for [IDs]. Inspect the current diff and checks. Give me a verdict per requirement, prioritized findings with file and line references, test gaps and a short UI checklist. Keep optional enhancements separate.

**UI report**

> [PR and commit] · [Device, browser, theme, zoom] · [URL] · [Steps] · [Expected] · [Actual] · [Screenshot] · [Bug or suggestion]
