// Filter pills (.filters in components.css): any number of pills on at once, a category name toggles all of its
// pills, and the clear button shows only while something is on. onChange gets the pills that are on; what they
// filter is the page's business.
export function filterPills(root, onChange = () => {}) {
  const pills = [...root.querySelectorAll('.group-pills button')];
  const names = [...root.querySelectorAll('.group-name')];
  const clear = root.querySelector('.clear-filters');
  const inGroup = name => [...name.parentElement.querySelectorAll('.group-pills button')];
  const set = (button, on) => { button.classList.toggle('is-active', on); button.setAttribute('aria-pressed', on); };
  const apply = () => {
    for (const name of names) set(name, inGroup(name).every(p => p.classList.contains('is-active')));
    const on = pills.filter(p => p.classList.contains('is-active'));
    for (const p of pills) p.setAttribute('aria-pressed', on.includes(p));
    if (clear) clear.hidden = on.length === 0;
    onChange(on);
  };
  for (const p of pills) p.addEventListener('click', () => { set(p, !p.classList.contains('is-active')); apply(); });
  for (const name of names) name.addEventListener('click', () => {
    const turnOn = !name.classList.contains('is-active');
    for (const p of inGroup(name)) set(p, turnOn);
    apply();
  });
  clear?.addEventListener('click', () => { for (const p of pills) set(p, false); apply(); });
  apply();
}
