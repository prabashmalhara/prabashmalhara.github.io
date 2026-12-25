const nav = document.querySelector('nav');
const toggle = nav.querySelector('button');
const links = document.getElementById('links');
const compact = matchMedia('(max-width: 840px)');

function menu(open) {
  toggle.hidden = !compact.matches;
  toggle.setAttribute('aria-expanded', String(open));
  links.hidden = compact.matches && !open;
  toggle.querySelector('span').textContent = open ? '×' : '☰';
}

menu(false);
compact.addEventListener('change', () => menu(false));
toggle.addEventListener('click', () => menu(links.hidden));
links.addEventListener('click', () => menu(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && compact.matches && !links.hidden) {
    menu(false);
    toggle.focus();
  }
});
document.addEventListener('click', event => {
  if (!nav.contains(event.target) || event.target.closest('.brand')) menu(false);
});
nav.addEventListener('focusout', event => {
  if (event.relatedTarget && !nav.contains(event.relatedTarget)) menu(false);
});
