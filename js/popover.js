// Floating cards (components.css "floating cards"): the info card and the multi-pick's list. Each is shut until its
// button is pressed, and Escape or a press anywhere outside shuts it again, as stop-motion-studio's option menus do.
// Pass the panel (or any element holding them); every card inside it is wired.

const GAP = 8; // px between the field and its list, as in components.css

// The info card: the titlebar's .infobtn names its card with aria-controls; the card starts with `hidden`.
export function infoCard(root) {
  for (const button of root.querySelectorAll('.infobtn[aria-controls]')) {
    const card = document.getElementById(button.getAttribute('aria-controls'));
    if (!card) continue;
    const set = open => { card.hidden = !open; button.setAttribute('aria-expanded', open); };
    set(!card.hidden);
    button.addEventListener('click', () => set(card.hidden));
    document.addEventListener('pointerdown', e => { if (!card.hidden && !card.contains(e.target) && !button.contains(e.target)) set(false); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
  }
}

// The multi-pick (<details class="multi-pick">): its summary opens and shuts it (the browser's own); this adds the
// shutting from outside, and opens the list above the field (data-flip="up") when the window has no room below and
// more above.
export function multiPick(root) {
  for (const pick of root.querySelectorAll('details.multi-pick')) {
    const fit = () => {
      delete pick.dataset.flip; // measured where it opens first: below
      const list = pick.querySelector('.menu');
      if (!pick.open || !list) return;
      const box = list.getBoundingClientRect();
      const above = pick.getBoundingClientRect().top - GAP;
      if (box.bottom > innerHeight - GAP && above > innerHeight - box.top) pick.dataset.flip = 'up';
    };
    pick.addEventListener('toggle', fit);
    addEventListener('resize', fit);
    document.addEventListener('pointerdown', e => { if (pick.open && !pick.contains(e.target)) pick.open = false; });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') pick.open = false; });
  }
}
