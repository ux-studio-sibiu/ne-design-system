# Panel design system

The source of truth for how the floating control panel looks and behaves in the workspace prototypes: the
randomize-studio panel, plus everything the effects-collection pages added on top of it. When a page and this
folder disagree, this folder is right, and the page is brought in line (or, if the page found something better, the
design system is updated first, then the page).

- `index.html`: the specimen. Every component, live, one card each: its rule, where it came from, and the
  component itself. Open it from a server (`design-system` in effects-collection's `.claude/launch.json`, port
  8140, or any static server pointed at this folder).
- `components.json`: the inventory: every component with the selectors that give it away in a repo, the tokens,
  the icon marks, and the open decisions. The `design-system-audit` skill reads it.
- `css/`, `js/`, `patterns/`: the files a page copies in.
- `img/`: sample pictures for the specimen page only.
- `skills/panel-ui/SKILL.md`: how to build a panel with the system: which component for which job, and the rules
  behind them.

## Skills

The skills live here, in `skills/`, and are installed as copies in the workspace (`D:\dev\.claude\skills\`),
so every repo under `D:\dev\` gets them:

- **panel-ui:** how to build a panel with the system (which component for which job, the rules).
- **design-system-audit:** compare a repo's panel UI with the system, report what's missing or different, and
  propose the sync steps both ways. Read-only until you pick steps.

Edit the copy here, then copy it over the installed one (same file name), so the two never drift. The older
`effects-collection/.claude/skills/ui-conventions/` still applies inside effects-collection; where it and the design
system differ, the design system wins.

## Using it in a page

Copy these into the page's own folder (`vendor/panel/` or `shared/`), never link out with `../../`: a folder served
on its own (Live Server) can't reach outside itself, and a copy can be adjusted for the page.

| File | What it is |
|---|---|
| `css/tokens.css` | colours, faces, sizes, icon marks |
| `css/panel.css`, `css/controls.css` | the randomize-studio panel and its controls, unchanged |
| `css/components.css` | what the collection added: ring and hatch, floating cards (info card, multi-pick list), titlebar flashes, mode switch, folding, fine tuning, hollow and icon chips, pill tabs, side tabs, multi-pick, image picker, saved thumbnails, templates, the copy / paste cursors (eyedropper, syringe) |
| `css/tooltip.css`, `js/tooltip.js` | the hover card: every `title` shown at once at the pointer (from randomize-studio) |
| `js/panel-window.js` | drag by the titlebar, minimise to a button and back |
| `js/fine-tune.js` | the ▲ / ▼ pair on every slider row, shown when the value is clicked |
| `js/fold.js` | every section folds, chevron on the left; the shut ones kept for the tab |
| `js/tabs.js` | side tabs switch panes, pill tabs switch a section's option sets |
| `js/popover.js` | the info card and the multi-pick: shut until pressed, Escape or a press outside shuts them |
| `js/filters.js` | the filter pills: toggling, category names, the clear button |
| `patterns/diagonal.svg` | the hatch the window's shadow is drawn with (panel.css reads it at `../patterns/`) |

Load the CSS in this order: tokens, panel, controls, components, tooltip, then the page's own. A page's own marks and
layout go in its own CSS, never into these files; when one turns out to be reusable, it moves here.

## Where it came from

Gathered on 20 Nov 2026 from `effects-collection/interactive-particles/` and `effects-collection/cubism/`, the two
pages that followed the house conventions (`effects-collection/.claude/skills/ui-conventions/`) most closely. Other
repos using the panel in one shape or another (randomize-studio itself, static-background, game-dev.ro's background
tools) haven't been audited yet: run the `design-system-audit` skill on each.

## Open decisions

- **Reset and undo share a mark.** Cubism uses the undo arrow for undo, beside redo; reset used it too, on the
  particles page, until that page dropped its reset. A page that brings reset back beside undo needs a distinct reset
  mark (a circular arrow is taken by "refresh": back to the default image).
- **Titlebar contents.** Particles: copy, minimize (reset and save were dropped: the page keeps its values just for
  the tab). Cubism: info, undo, redo, layout view, copy, minimize. The rule written here keeps one order (info, page
  actions, reset, save, copy, minimize, at most about six), with reset and save only on a page that keeps a look for
  good. The collection's `ui-conventions` skill and `effects-collection/CLAUDE.md` say the same.

## Changing the system

1. Change it here first: the CSS, the card in `index.html`, its entry in `components.json`, and the skill's rule.
2. Then sync the pages that use it, with the `design-system-audit` skill's report as the checklist.
