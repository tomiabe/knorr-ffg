const toggle = document.querySelector('[data-menu-toggle]');
const navigation = document.querySelector('[data-navigation]');
const interestForm = document.querySelector('[data-interest-form]');

interestForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  const status = interestForm.querySelector('.form-status');
  if (status) status.textContent = 'This is a demo. Your details have not been sent or saved.';
});

document.querySelectorAll('[data-video-card]').forEach((card) => {
  const frame = card.querySelector('[data-video-frame]');
  card.querySelectorAll('[data-video-play]').forEach((trigger) => {
    trigger.addEventListener('click', () => {
      if (!frame) return;
      let player = frame.querySelector('iframe');
      if (!player) {
        player = document.createElement('iframe');
        player.src = `https://www.youtube-nocookie.com/embed/${card.dataset.videoId}?autoplay=1&playsinline=1&enablejsapi=1`;
        player.title = card.dataset.videoTitle;
        player.allow = 'autoplay; encrypted-media; picture-in-picture; web-share';
        player.allowFullscreen = true;
        player.referrerPolicy = 'strict-origin-when-cross-origin';
        frame.replaceChildren(player);
      } else {
        player.contentWindow?.postMessage(JSON.stringify({ event: 'command', func: 'playVideo', args: [] }), 'https://www.youtube-nocookie.com');
      }
      player.focus();
    });
  });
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
