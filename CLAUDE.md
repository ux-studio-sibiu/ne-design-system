# design-system

The floating control panel shared by the workspace's prototypes: live specimen, inventory, copy-in files and two
skills. Plain HTML, CSS (native nesting) and JS. No package.json, build, tests or linter.

## Open only what the task needs

| Task | Read |
|---|---|
| Use the panel in a page | `skills/panel-ui/SKILL.md` (rules, which component, persistence) |
| Audit a repo against it | `skills/design-system-audit/SKILL.md` |
| Which files a page copies, load order | `README.md`, "Using it in a page" |
| One component's markup | search `index.html` for `id="<id>"` and read that section only |
| One component's rule and selectors | search `components.json` for `"id": "<id>"` |
| Change a style | search `css/` for the class (table below) |

`index.html` is about 90 KB with long data URIs: never read it whole.

## Layout

| Path | Holds |
|---|---|
| `index.html` | specimen: header with a mock panel, filter pills, one `<section class="specimen" id="...">` per component, then the wiring `<script type="module">` |
| `components.json` | keys: `about`, `files`, `tokens`, `marks`, `components`, `open-decisions` |
| `css/tokens.css` | colours, sizes, fonts, icon marks |
| `css/panel.css` | window, titlebar, sections, sub-layers (from randomize-studio) |
| `css/controls.css` | rows, fields, sliders, buttons, eye / lock, pattern grid, anchor, tabs (from randomize-studio) |
| `css/components.css` | additions; new component styles go here |
| `css/tooltip.css` | hover card |
| `css/specimen.css` | the specimen page only, never copied into a page |
| `js/panel-window.js` | drag, minimize; classic script, needs `#panel`, `#panelShow`, `#panelToggle`, `.phead` |
| `js/tooltip.js` | classic script, turns every `title` into the hover card |
| `js/fine-tune.js`, `fold.js`, `tabs.js`, `popover.js`, `filters.js` | ES modules: `fineTune`, `foldSections`, `sideTabs` / `pillTabs`, `infoCard` / `multiPick`, `filterPills` |
| `patterns/diagonal.svg` | the window's hatch shadow |
| `img/` | the specimen's sample pictures, never copied into a page |
| `skills/` | source of the two skills |

## Run

Serve the folder with any static server. The workspace config is `design-system` in
`../effects-collection/.claude/launch.json` (port 8140).

## Changing the system

1. CSS / JS, then the card in `index.html`, its entry in `components.json`, the rule in `skills/panel-ui/SKILL.md`.
2. If a skill changed, copy it to `../.claude/skills/<name>/SKILL.md` (the installed copy).
3. Pages hold copies of these files: sync them with the audit skill, never link to this folder.

Card and inventory ids match, except `tokens` and `icons`, which are cards only.
