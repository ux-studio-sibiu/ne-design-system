// Tabs in the panel: the side tabs (one pane of the panel per tab) and the pill tabs (one option set of a section per
// pill). Only the picked one's content is on the page; the others are `hidden`.

// Side tabs: each .side-tab (role="tab") names its pane with aria-controls. A click, or ↑ / ↓ on the focused tab,
// opens that pane; only the open tab is in the tab order.
export function sideTabs(panel) {
  const tabs = [...panel.querySelectorAll('.side-tabs [role="tab"]')];
  // the window keeps at least the tabs' height (components.css), so none hangs below a short pane
  panel.style.setProperty('--side-tab-count', tabs.length);
  if (!tabs.length) return;
  const pick = (tab, focus) => {
    for (const t of tabs) {
      const on = t === tab;
      t.setAttribute('aria-selected', on);
      t.tabIndex = on ? 0 : -1;
      const pane = document.getElementById(t.getAttribute('aria-controls'));
      if (pane) pane.hidden = !on;
    }
    if (focus) tab.focus();
  };
  for (const tab of tabs) {
    tab.addEventListener('click', () => pick(tab, true));
    tab.addEventListener('keydown', e => {
      const step = { ArrowDown: 1, ArrowUp: -1 }[e.key];
      if (!step) return;
      e.preventDefault();
      pick(tabs[(tabs.indexOf(tab) + step + tabs.length) % tabs.length], true);
    });
  }
  pick(tabs.find(t => t.getAttribute('aria-selected') === 'true') ?? tabs[0], false);
}

// Pill tabs: a .pill-tabs bar of radios, each with a value; the .tab-set with that data-tab, in the same section
// (.grp), shows and the others hide.
export function pillTabs(root) {
  for (const bar of root.querySelectorAll('.pill-tabs')) {
    const grp = bar.closest('.grp') ?? bar.parentElement;
    const show = () => {
      const picked = bar.querySelector('input:checked')?.value;
      for (const set of grp.querySelectorAll('.tab-set')) set.hidden = set.dataset.tab !== picked;
    };
    bar.addEventListener('change', show);
    show();
  }
}
