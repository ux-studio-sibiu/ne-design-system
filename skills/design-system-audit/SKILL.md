---
name: design-system-audit
description: >-
  Audit a repo's control-panel UI against the panel design system (casedeschise/design-system/): find the panel
  elements a repo uses that the design system doesn't have, the ones it has but the repo draws differently, and
  the ones the repo builds by hand where a system component exists; then suggest the steps to sync both ways (add
  elements to the design system, bring the repo's UI in line). Report only: changes nothing until the user picks
  steps. Use when the user asks to "audit", "check", "compare" or "sync" a repo, page or folder against the design
  system, asks "what's missing from the design system", "what in X isn't in the design system", or "how far is X
  from the design system".
---

# Design system audit

Compare one repo (or one folder of it) with the panel design system and report what to sync. The design system
lives in `C:\Users\razvan.turcanu\Desktop\casedeschise\design-system\`: `components.json` (the inventory, with the
selectors that give each component away), `css/` (tokens, studio panel and controls, components), `index.html`
(the specimen, the look that counts) and `skills/panel-ui/SKILL.md` (the rules).

The audit is read-only. It never edits the repo or the design system; it ends with a proposed plan for the user to
pick from.

## 1. Read the design system

- `components.json`: component ids, `detect` selectors, rules, tokens, marks, open decisions.
- `css/tokens.css` and `css/components.css`: the values and rules a repo's copies are compared with.
- Skim `index.html` for any card whose markup the inventory doesn't spell out.

## 2. Find the panel in the repo

The user names the repo or folder; ask only if they didn't. Then locate the panel pages and their files:

- markup: `class="panel"`, `class="phead"`, `class="pbody"`, `class="grp"` (HTML, JSX/TSX, Vue, Astro templates)
- styles: copies of `panel.css` / `controls.css` (often under `vendor/randomize-studio/`), a tokens `:root` block
  with `--panel`, `--ink`, `--ctl`, and page CSS / SCSS touching `.panel`, `.row`, `.chips`, `.phead`
- scripts: `panel-window.js`, `fine-tune.js`, `saved-ui.js`, `saved-image.js` or their equivalents

Skip `node_modules`, build output and vendored copies of unrelated libraries. List the panel pages found before
going on; if there are none, say so and stop.

## 3. Compare

For each panel page, work through the inventory and the page's own CSS:

- **Copies of system files:** diff each copy (`panel.css`, `controls.css`, tokens, `fine-tune.js`,
  `panel-window.js`) against the design system's. Identical, older (the system has moved on), or edited locally
  (list the edits).
- **Components the system has, drawn differently:** for every inventory component the page uses (its `detect`
  selectors), compare the page's rules with `components.css` and the rule text: e.g. grey unpicked chips, arrows
  always shown, a titlebar in another order, a mode switch whose knob moves, a select where chips belong.
- **Hand-built where a system component exists:** markup doing a component's job with other classes (a home-made
  toggle, a custom slider value box, a list of buttons acting as chips).
- **Not in the design system:** the page's own classes, components and `data-mark` icons with no inventory entry.
  For each: what it is, where (file and line), whether it looks reusable (would another page want it?) or
  page-specific (stays in the page).
- **Tokens and icons:** colours, sizes and faces used directly instead of tokens; marks defined in the page that the
  system already has under another name, or that the system lacks.
- **Rules:** titlebar order and contents, naming (current state, short), persistence (tab / saved / asset layers,
  stored looks dropped when defaults change), copied-in not linked (no `../../` out of the page), straight quotes,
  no BEM classes.
- **Open decisions** in `components.json` that this repo bears on: say which way the repo goes.

## 4. Report

One report, grouped, most useful first. Use file:line links. Keep each finding to a line or two.

1. **Summary:** pages audited, how close each is (a rough count: in line / differs / missing from the system).
2. **Missing from the design system** (candidates to add): component, where it lives, reusable or page-only, and
   what adding it involves (CSS block, specimen card, `components.json` entry, a rule in `panel-ui`).
3. **Differs from the design system:** component, what the repo does, what the system says, which is better if the
   repo's version is an improvement (then the system should change instead).
4. **Out-of-date or edited copies** of system files.
5. **Rule breaks:** linked-out files, raw colours, BEM, curly quotes, titlebar order.

## 5. Suggest the sync

End with numbered steps the user can pick from, in two lists:

- **Into the design system:** for each element worth adding, the steps in order: add its CSS to
  `css/components.css` (or its mark to `tokens.css`), a card to `index.html` (rule, source, live markup), an entry
  to `components.json` (`id`, `detect`, `rule`), and its rule to `skills/panel-ui/SKILL.md`. An element the repo
  does better than the system: change the system first.
- **Into the repo:** replace stale copies with the design system's files; swap hand-built pieces for the system's
  markup; change differing rules; move page CSS that duplicates the system out of the page. Note anything a step
  would change for the user (a look, a saved setting being dropped, a renamed control).

Then ask which steps to take. Do the chosen ones only, the design system first (it's the source of truth), then the
repo; after each, re-check that part of the audit.

## Ground rules

- Read-only until the user picks steps. Never overwrite a file you didn't create without checking it's committed
  (workspace CLAUDE.md): untracked files are not disposable.
- Don't commit. Don't push.
- The design system wins a disagreement unless the repo's version is clearly better; then say so and propose
  updating the system.
