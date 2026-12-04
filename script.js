const toggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('[data-navigation]');
const interestForm = document.querySelector('[data-interest-form]');

interestForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = interestForm.querySelector('.form-status');
  if (status) status.textContent = 'This is a demo. Your details have not been sent or saved.';
});

function setMenu(open) {
  navigation?.classList.toggle('is-open', open);
  toggle?.setAttribute('aria-expanded', String(open));
  const label = toggle?.querySelector('.sr-only');
  if (label) label.textContent = open ? 'Close menu' : 'Open menu';
  const icon = toggle?.querySelector('i');
  if (icon) icon.className = open ? 'ph ph-x' : 'ph ph-list';
}

toggle?.addEventListener('click', () => setMenu(toggle.getAttribute('aria-expanded') !== 'true'));
navigation?.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => setMenu(false)));
document.addEventListener('keydown', (event) => {
  if (event.key === 'Escape' && toggle?.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    toggle.focus();
  }
});
