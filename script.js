'use strict';

const filters = document.querySelectorAll('[data-filter]');
const publications = document.querySelectorAll('.publication');
filters.forEach(button => button.addEventListener('click', () => {
  const category = button.dataset.filter;
  filters.forEach(item => item.setAttribute('aria-pressed', String(item === button)));
  let count = 0;
  publications.forEach(paper => {
    paper.hidden = category !== 'all' && !paper.dataset.categories.split(' ').includes(category);
    if (!paper.hidden) count++;
  });
  document.getElementById('filter-status').textContent = `Showing ${count} ${category === 'selected' ? 'selected publications' : 'works'}.`;
  document.querySelector('.section-note').textContent = category === 'selected' ? 'Selected work, newest first' : `${count} works`;
}));

document.querySelectorAll('.summary-toggle').forEach(button => button.addEventListener('click', () => {
  const summary = document.getElementById(button.getAttribute('aria-controls'));
  const expanded = button.getAttribute('aria-expanded') === 'true';
  button.setAttribute('aria-expanded', String(!expanded));
  button.querySelector('span').textContent = expanded ? '+' : '−';
  summary.hidden = expanded;
}));

const citations = {
  fuzzwarp: `@inproceedings{kokolakis2027fuzzwarp,
  title = {FuzzWarp: GPU-Aware Memory Error Detection in Deep Learning Frameworks},
  author = {Kokolakis, G. and Christou, N. and Ibn Ziad, M. T. and Atlidakis, V. and Keromytis, A. D. and Kemerlis, V. P.},
  booktitle = {Network and Distributed System Security Symposium (NDSS)},
  year = {2027}
}`,
  hardware: `@inproceedings{kokolakis2024hardware,
  title = {Harnessing the Power of General-Purpose LLMs in Hardware Trojan Design},
  author = {Kokolakis, G. and Moschos, A. and Keromytis, A. D.},
  booktitle = {Artificial Intelligence in Hardware Security, ACNS Workshops},
  year = {2024}
}`,
  honeychart: `@inproceedings{kokolakis2022honeychart,
  title = {HoneyChart: Automated Honeypot Management over Kubernetes},
  author = {Kokolakis, G. and Ntousakis, G. and Karatsoris, I. and Antonatos, S. and Athanatos, M. and Ioannidis, S.},
  booktitle = {ESORICS International Workshops},
  year = {2022},
  doi = {10.1007/978-3-031-25460-4_18}
}`,
  abstractions: `@misc{moschos2026abstractions,
  title = {Exploiting Software-level Abstractions To Support Practical Hardware Trojan Attacks},
  author = {Moschos, A. and Valakuzhy, K. and Kokolakis, G. and Monrose, F. and Keromytis, A. D.},
  year = {2026},
  eprint = {2609.23173},
  archivePrefix = {arXiv}
}`
};
const citationDialog = document.getElementById('citation-dialog');
document.querySelectorAll('[data-cite]').forEach(button => button.addEventListener('click', () => {
  document.getElementById('citation-text').textContent = citations[button.dataset.cite];
  document.getElementById('copy-status').textContent = '';
  citationDialog.showModal();
}));
document.querySelector('.close-dialog').addEventListener('click', () => citationDialog.close());
citationDialog.addEventListener('click', event => {
  const bounds = citationDialog.getBoundingClientRect();
  if (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom) citationDialog.close();
});
document.querySelector('.copy-button').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(document.getElementById('citation-text').textContent);
    document.getElementById('copy-status').textContent = 'Copied to clipboard.';
  } catch {
    const selection = window.getSelection();
    const range = document.createRange();
    range.selectNodeContents(document.getElementById('citation-text'));
    selection.removeAllRanges(); selection.addRange(range);
    document.getElementById('copy-status').textContent = 'Citation selected. Press Ctrl+C or ⌘C to copy.';
  }
});

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => link.addEventListener('click', () => {
  navLinks.forEach(item => item.classList.toggle('active', item === link));
}));
if ('IntersectionObserver' in window) {
  const spy = new IntersectionObserver(entries => entries.forEach(entry => {
    if (entry.isIntersecting) navLinks.forEach(item => item.classList.toggle('active', item.getAttribute('href') === `#${entry.target.id}`));
  }), { rootMargin: '-30% 0px -65% 0px' });
  navLinks.forEach(link => {
    const section = document.querySelector(link.getAttribute('href'));
    if (section) spy.observe(section);
  });
}

document.querySelector('.bug-button').addEventListener('click', event => {
  const button = event.currentTarget;
  const found = button.classList.toggle('found');
  document.getElementById('bug-label').textContent = found ? 'Found it. This one can stay.' : 'One harmless bug.';
  button.setAttribute('aria-label', found ? 'Reset the harmless bug' : 'Find the harmless bug');
});
