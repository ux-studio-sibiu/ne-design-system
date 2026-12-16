---
name: panel-ui
description: >-
  Build or change the floating control panel on a workspace prototype the way the panel design system
  (D:/dev/design-system/) defines it: which files to copy in, which component for which job (sliders with
  fine tuning, chips, icon chips, mode switches, folding groups, image picker, templates, saved thumbnails,
  dropdowns, buttons, pill tabs, side tabs, the info card), the titlebar and its order, icons, naming and persistence. Use whenever a
  page gets a panel or a new control, button, icon or section on one, or when the user says a control should look
  or behave "like the others", "like the design system", or "like the panel".
---

# Panel UI, from the design system

The design system in `D:\dev\design-system\` is the source of truth: `index.html` shows every component
live, `components.json` lists them, `css/` and `js/` are the files to copy. Open the specimen card for a component
before building it, and copy its markup. When a page needs something the system doesn't have, build it in the
system's terms (tokens, marks, hairlines, ink) and say it should be added to the system (the
`design-system-audit` skill reports such gaps).

## Setting up a page

- Copy into the page's own folder, never link out with `../../`: `css/tokens.css`, `css/panel.css`,
  `css/controls.css`, `css/components.css`, `js/panel-window.js`, `js/fine-tune.js`, `js/fold.js`, `js/tabs.js` (if it has tabs), `js/popover.js` (if it has an
  info card or a multi-pick), `js/filters.js` (if it has filter pills), `css/tooltip.css` and `js/tooltip.js` (the hover card), `patterns/diagonal.svg` (keep
  the `css/` and `patterns/` folders side by side: panel.css reads the hatch at `../patterns/diagonal.svg`).
- Load the CSS in this order: tokens, panel, controls, components, tooltip, the page's own last. The page's own marks and layout go in its own CSS, never
  into the copied files.
- Never a new panel look or palette: paper, ink, `--muted`, `--faint`, `--wash`. No warning colour.

## Which component for which job

| The page needs | Use (specimen card) |
|---|---|
| a number in a range | slider row, with fine tuning (`#slider`) |
| filtering a list, from a dark surface outside a panel | filter pills (`#filter-pills`): `.filters`, several on at once; hover brightens the background only, never the border; `filterPills(root, onChange)` from `js/filters.js` |
| one of a few options | hollow chips (`#chips`) |
| which of a section's option sets shows | pill tabs, the others hidden in place (`#pill-tabs`) |
| one of a few shapes or tools | icon chips: marks, names hidden (`#icon-chips`) |
| one of many (a long list) | the studio select (`#dropdowns`) |
| several of many | the multi-pick (`#dropdowns`) |
| a mode of a whole section (on / off) | the mode switch as the section's title (`#mode-switch`) |
| a colour, a flag, a name | fields (`#fields`) |
| a colour and its opacity | one fields row: the well, then the slider (`#fields`) |
| groups of properties, some rarely used | folding sub-groups, a dot when one is in use (`#folding`) |
| several lines of text | a textarea (`#fields`) |
| a small on / off for the row's control | an end-of-row checkbox (`#fields`) |
| sample pictures with their own looks | the image picker, a preset per tile, the upload's tile after (`#image-picker`) |
| saved named looks | templates (`#templates`) |
| saved things that are pictures | saved thumbnails (`#thumb-list`) |
| a large set of textures | the pattern grid (`#patterns`) |
| what the mouse and keys do | the info card under the info button (`#help`) |
| several views of one panel | side tabs, one per pane (`#side-tabs`) |
| exact values on a slider | fine tuning, the value clicked (`#fine-tune`) |
| show / hide a layer, hold it through a re-roll | the eye and the lock in its header (`#layer-buttons`) |
| the point a position is measured from | the anchor grid (`#anchor-grid`) |
| a credit, a catch, what just happened | the hint line (`#hint`) |
| what an unlabelled button does | its `title`, shown as the hover card (`#tooltip`) |

## The rules behind them

- **Window:** 2 px black edge, a 2 px white ring outside it, the hatch shadow outside the ring. Nothing on the stage
  overlaps its top-right corner. 320 px wide (`--panel`); a page whose rows are crowded (a colour, a slider, a value
  and the fine-tune pair) widens it in its own CSS, after `tokens.css`, as randomize-studio does (356 px).
- **Titlebar:** no title text. Info first (if the page has an info card), then the page's own actions (undo, redo, view
  toggles), then reset and save (only on a page that keeps a look for good; a page that keeps its values just for the
  tab, as both the particles page and cubism now do, leaves them out), copy, minimize: at most about six. A panel laid
  over someone else's page (the studio's texture and type kits) ends with close (`data-mark="close"`), after
  minimize: it shuts the panel and puts the page back. Every button an `iconbtn` with a `data-mark`, a
  `title` saying what it does (and any catch) and an `aria-label`. An action flashes inverted ~900 ms
  (`is-copied`, `is-saved`, `is-reset`) only when it really happened; with nothing to do it is `disabled` and dims.
  - **Reset:** every control to its HTML default through the events a person fires, saved settings forgotten; the
    user's asset untouched. **Save:** the current values become the look the page opens with. **Copy:** a prompt
    that rebuilds the page as it looks now, every current value, the user's assets left out and the prompt says so.
- **Text buttons** (Upload, Random photo, Plain screen...): a 2 px ink border, heavier than the hairline fields
  and chips, like the titlebar's icon buttons; icon buttons in a section's header take the same 2 px border.
- **Section dice** (`data-mark="randomize"` in the `h3`): rolls only its section, within tasteful ranges; rare or
  strong effects by chance; values snapped to each slider's step.
- **Slider rows:** `<div class="row"><label>name</label><input type="range"><output></output></div>`; handlers find
  the value with `closest('.row').querySelector('output')`. Ranges cover the whole expressive range, ends included.
  The ▲ / ▼ pair shows only once the value is clicked (a click away or Esc hides it), its room kept. The slider's
  line is 2 px.
- **Chips:** hollow (ink outline and text) until picked, `--wash` on hover, solid ink when picked. Never grey. A
  choice of shapes or tools is drawn as marks, the name in a visually hidden span and the `title`. A chip that needs a
  value of its own (tone's **solid**: one colour for every particle) has its control right after the chips, with no
  label (`.row > .chips + input[type="color"]`). The studio's segmented `.radios` are the old form: use chips.
- **Colour with opacity:** wherever a colour has an opacity of its own (a fill and how see-through it is, a stage
  colour and how far the photo over it fades), they are one row, never two:
  `<div class="row"><label>colour</label><input type="color"><input type="range" aria-label="Opacity" title="Opacity: ..."><output title="Opacity"></output></div>`.
  No second label; the slider's `aria-label` and `title` name it.
- **Side tabs:** icon tabs out of the window's left edge (`.side-tabs`, each a `role="tab"` `.side-tab` with a
  `data-mark`, `aria-selected` on the open one). The open tab is the paper at full width, joined over the window's
  edge; the closed ones are tucked under the window, so they show **narrower** than the open one, never wider, in the
  wash; the pointer gives them the paper; the mark stays ink on every tab. Each pane is a `role="tabpanel"` named by
  its tab's `aria-controls`, starts with a `.pane-title`, and is `hidden` when its tab is closed; `sideTabs(panel)`
  from `js/tabs.js` switches them (a click, ↑ / ↓). The window is never shorter than its column of tabs (a min
  height from `--side-tab-count`, which `sideTabs` sets), so no tab hangs below a short pane; a pane's last section
  draws no bottom rule, as the body's last doesn't.
- **Pill tabs:** for two to four option sets of one section: a `.chips.pill-tabs` bar of radios, each with a
  `value`, and a `.tab-set` with the matching `data-tab` per set, in the same `.grp`; only the picked set shows
  (`pillTabs(panel)`, `js/tabs.js`). More sets than that is side tabs. The studio's underlined `.tabs` are the old
  form: use pill tabs.
- **Eye and lock:** in a layer's header after its name, before the dice: `.eyebtn` shows or hides the layer,
  `.lockbtn` holds it through a re-roll; `aria-pressed` is the state and draws it, the `title` says what the next
  press does.
- **Hover card:** every `title` is shown at once as a card at the pointer (`css/tooltip.css`, `js/tooltip.js`,
  copied in); a title with line breaks reads as a heading and the rest; `data-plain-title` keeps the browser's own.
- **Floating cards** (the info card, the multi-pick's list): hung 8 px under the button that opens them, edges
  lined up, over what follows, so nothing moves; one row per item, thin lines between; a 2 px ink edge and the white
  ring (the multi-pick's list also takes the hatch shadow, the info card does not). Shut until pressed; the button,
  Escape or a press outside shuts them; with no room below the multi-pick opens above (`data-flip="up"`).
  `infoCard(panel)` and `multiPick(panel)` from `js/popover.js` do all of it. The info card is `.help` with an id,
  `hidden` at first, named by the `.infobtn`'s `aria-controls`.
- **Every section folds:** the chevron (7 px, centred on the capitals) first in its header, on the left; the header
  stays ink under the pointer (it does not lighten); contents in a `.grp-body`, folded by
  `js/fold.js` (the header toggles, its own controls excepted; a mode switch's name is the title and folds too, only
  its knob flips it; the chevron takes the keyboard). Rarely used sections
  start shut (`data-fold-shut`); which are shut is kept for the tab.
- **Mode switch:** the title names the current state, both names in one grid cell so the knob never moves; a real
  `checkbox role="switch"` inside the label. No hover effect; a disabled checkbox draws it faint.
- **Image picker:** each tile is a preset: its image and the panel values it opens with (values left out take the
  defaults); a preset sets every control, so picking one never leaves a value from the last; one preset is the
  page's default look (`DEFAULT_PRESET`): its values become the panel's defaults and the effect's starting options,
  so changing the default is one edit (the values in the HTML are only a fallback); a text preset's tile shows its
  words, drawn as the particles will draw them; a second look on an image another tile already shows draws its tile
  from the look (`lookThumb`: the photo sampled on a coarse grid, thresholded, in the look's tone, on its background); the upload gets a tile after them and keeps the current look; the last two tiles are dotted action squares
  (`.action-tile`, the mark over the name): **Random image** (the dice; a picsum.photos `/seed/` photo, fetched and
  brought in as an upload: the photo tile shows it, each roll replacing it, and is the picked one; the action tiles
  themselves never take the frame, only a keyboard ring), then **Upload image**; the tiles stretch square to fill the row; the picked tile is a radio, so it is
  remembered with the panel; credits in the tile's `title`.
- **Deleting** (a template, a saved thumbnail) arms on the first click: the row turns solid ink (a tile gets an ink outline and a solid trash) and says
  what the next click does; a second click within a few seconds deletes.
- **Icons:** reuse a mark first (`tokens.css`, `components.css`, the specimen's icon sheet), then other pages, then
  `icons/js/icons-data.js`. A new one is a 20 x 20 path in a data URI, a mask in `currentColor`:
  `[data-mark="name"] { --mark: url("data:image/svg+xml,...") }`, with a comment saying where it came from. Small
  glyphs that aren't icons (the fine-tune triangles) are CSS shapes, not characters.
- **Copy object properties:** where objects on the stage have settings worth repeating (walls, text blocks, colour tokens,
  layers), **Alt+click** one copies its properties (its settings, never its content) and **Ctrl+Alt+click** (Cmd+Option on
  a Mac) another injects them there, one undo step on that object; Shift held is the page's own click. While the keys
  are held, the cursor over what takes part says what a click does, updated on key down and up, not only on a move:
  `--cursor-copy` (an eyedropper), `--cursor-paste` (a syringe), `not-allowed` when nothing is copied yet; set
  `data-copy-hover="copy" | "paste" | "blocked"` on the element under the pointer (`css/components.css`). Both
  cursors are dark on a white outline, tip as hotspot, the system's `copy` / `crosshair` as fallback (from
  stop-motion-studio's `colourCopy.ts`). A short note (the stage badge) says what was copied or injected, or "Nothing
  copied yet". Ctrl+Option-click on a Mac is a right-click: paste from `contextmenu` too. After an Alt-click, the Alt
  keyup is `preventDefault`ed so the browser's menu bar doesn't take the keyboard. The specimen's "Copy object properties" card
  has the whole script.
- **Naming:** short and accurate, at most ~20 letters; name what the user gets or the state it's in, never the
  mechanism; a toggling label shows the current state.

## Persistence

| What | Where | Lasts |
|---|---|---|
| the user's uploaded asset | IndexedDB (the original `File`) | until back-to-default |
| every control's value, the picked preset | sessionStorage, one record per page | refreshes, until the tab closes |
| saved settings (save button, where the page has one) | localStorage | for good; reset forgets them |
| templates | localStorage (an upload's picture in IndexedDB under `template:<name>`) | until deleted |

On load: the tab's values, else the saved ones (if the page saves), else the defaults (the default preset's, where
the page has presets). A stored record carries the HTML defaults
it was made under, and is dropped when the page's defaults change, so new defaults always show. Everything fails
silently (private window, blocked storage) and the page still works.

## Code

- Straight quotes only. No BEM `__` / `--` classes; hyphenated names, `is-` / `has-` for state.
- The design system's helpers are copied into the page (`shared/` or `vendor/`), never linked.
