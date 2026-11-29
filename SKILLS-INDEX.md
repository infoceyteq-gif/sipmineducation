# SKILLS-INDEX — compact skill manifest

This file is the **only file you need to carry between sessions** to make the agent
"skill-aware". Full skill text lives in `skills/<name>/SKILL.md` and is read on demand
(progressive disclosure). Do not paste all 19 SKILL.md files into a chat every time.

## How this works

- A "skill" is **not** weight training. The agent cannot fine-tune its model from files.
  A skill works by being read into context at the moment it is needed — that is the
  standard way skills are given to agents (Claude Skills / Agent Skills format:
  `skills/<name>/SKILL.md` with YAML frontmatter `name` + `description`).
- The frontmatter `description` is the trigger: when a task matches it, the agent opens
  that folder's `SKILL.md` and follows it. Everything else stays out of context.
- Memory is per-conversation. The durable store is **this repository** (or Drive/Notion),
  not the agent. Keep `skills/` here and point the agent at it.

## Skill catalog (19 skills, 3 families)

### A. AnimatedWebs — premium animated websites (7)

Needs the `animatedwebs` MCP server (`search_catalog`, `get_template`, …). Without it the
catalog tools do not run, but the built-in build guidance (hero steps, shader/gradient
integration, DESIGN.md token export) is still usable by hand.

| Skill | Use when | Next-work relevance |
|---|---|---|
| `animatedwebs-site` | building a complete premium/animated website | ★★★ — main skill for the website build |
| `animatedwebs-hero` | hero section upgrade (video/WebGL, oversized type) | ★★★ — the viewer's landing page |
| `animatedwebs-style` | design system / palette / DESIGN.md tokens | ★★★ — one style across the viewer |
| `animatedwebs-gradients` | live WebGL gradient background (no video file) | ★★☆ — hero background option (user pastes embed from animatedwebs.com/gradients) |
| `animatedwebs-backgrounds` | cinematic looping video background | ★★☆ — needs MCP + a clean MP4 |
| `animatedwebs-components` | animated buttons, text effects, loaders | ★★☆ — polish pass |
| `animatedwebs-design` | connect Design Studio MCP workspace | ★☆☆ — optional |

### B. Design/product process (3) — slash-command style

| Skill | Use when | Next-work relevance |
|---|---|---|
| `design-system` | audit / document / extend a design system | ★★★ — tokens + components for the viewer |
| `ux-copy` | microcopy: CTAs, errors, empty states, dialogs | ★★★ — every label in the viewer |
| `user-research` | research plans, interview guides, synthesis | ★★☆ — before/while designing for real users |

### C. UI/UX Behaves (9) — the suite; entry point is `ui-ux`

The suite speaks in behave keys (`table.noResults`, `field.invalid`) and token roles.
Companion files live in `skills/ui-ux/references/`: `behave-catalog.md` (all 90 behave keys),
`masters.md` (Norman/Nielsen/Gestalt/UX-writing rules), `design-system-mapping.md` (template —
copy into your design-system skill and fill in per design system),
`cognitive-walkthrough.md` (walkthrough method). **Still missing:** `warn-but-recover.md`
(referenced by `ui-ux-active` and `masters.md`) and the plugin's `examples/` audit config.
Mapping check: the `behave-keys` blocks of `behave-catalog.md` and `design-system-mapping.md`
currently match exactly (90 keys).

| Skill | Use when | Next-work relevance |
|---|---|---|
| `ui-ux` | entry point; any page/flow/states review | ★★★ — start every screen here |
| `ui-ux-table` | lists, tables, search, filter, bulk actions | ★★★ — the skill list itself |
| `ui-ux-form` | forms, inputs, validation, submit | ★★★ — search box, filters, add-skill form |
| `ui-ux-passive` | loading, empty, error, toasts, stale data | ★★★ — every page state of the viewer |
| `ui-ux-tabs` | splitting one object into views | ★★☆ — skill detail tabs (body / meta / preview) |
| `ui-ux-dialog` | modals, confirmations, side panels | ★★☆ — delete/edit skill confirmations |
| `ui-ux-active` | buttons, destructive actions, undo | ★★☆ — manage/delete skills safely |
| `ui-ux-chart` | KPIs, charts, dashboards | ★★☆ — optional stats page |
| `ui-ux-date` | date fields, ranges, presets | ★☆☆ — "last updated" filters only |

## Verdict for the next project (skill-viewer website)

- **Use now, every screen:** `ui-ux` → `ui-ux-table`/`ui-ux-form`/`ui-ux-passive`,
  plus `ux-copy` and `design-system` for wording and tokens.
- **Use for the look:** `animatedwebs-site` + `animatedwebs-hero` + `animatedwebs-style`
  (MCP missing → apply the guidance manually; gradients can be embedded by pasting the
  export from https://animatedwebs.com/gradients).
- **Defer:** `user-research` (when real users are defined), `ui-ux-chart` (stats page),
  `ui-ux-date` (minor), `animatedwebs-design` (optional connect).

## Quick start in a new chat

1. If the repo is available: "Read `SKILLS-INDEX.md`, then open the relevant
   `skills/<name>/SKILL.md` before you start."
2. If not: paste this file only (~2 KB), then attach the 1–3 SKILL.md files that match
   the task. The frontmatter `name` + `description` lines alone are the minimum viable
   "training" payload for the agent to know what exists.
