const filters = document.querySelector('.filters');
const entries = [...document.querySelectorAll('.project-list li')];
const status = document.querySelector('#filter-status');
const buttons = [...filters.querySelectorAll('button')];

filters.addEventListener('click', (event) => {
  const button = event.target.closest('button[data-filter]');
  if (!button) return;
  const filter = button.dataset.filter;
  for (const control of buttons) control.setAttribute('aria-pressed', String(control === button));
  for (const entry of entries) entry.hidden = filter !== 'all' && entry.dataset.status !== filter;
  status.textContent = `Показано: ${entries.filter((entry) => !entry.hidden).length} из ${entries.length}.`;
});

filters.hidden = false;

const sim = document.querySelector('.sim');
const commandStatus = document.querySelector('#command-status');
sim.addEventListener('change', (event) => {
  const state = event.target.value === 'blocked' ? 'blocked' : 'safe';
  commandStatus.textContent = sim.querySelector(`.sim-result.${state}`).textContent;
});

const viewer = document.querySelector('.image-viewer');
const viewerImage = viewer.querySelector('img');
if (typeof viewer.showModal === 'function') {
  for (const link of document.querySelectorAll('.evidence-pane > a, .spectrum > a')) {
    link.addEventListener('click', (event) => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      viewerImage.alt = link.querySelector('img').alt;
      viewerImage.src = link.href;
      viewer.showModal();
    });
  }
}
