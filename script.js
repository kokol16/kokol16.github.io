'use strict';

const filters = document.querySelectorAll('[data-filter]');
const publications = [...document.querySelectorAll('.publication')];
const statusLine = document.getElementById('filter-status');

function filterPapers(category) {
  filters.forEach(button => {
    button.setAttribute('aria-pressed', String(button.dataset.filter === category));
  });
  let count = 0;
  publications.forEach(paper => {
    paper.hidden = category !== 'all' && !paper.dataset.categories.split(' ').includes(category);
    if (!paper.hidden) count++;
  });
  statusLine.textContent = `Showing ${count} of ${publications.length} publications.`;
}

function showLinkedPaper() {
  const paper = publications.find(item => '#' + item.id === location.hash);
  if (!paper || !paper.hidden) return;
  filterPapers('all');
  paper.scrollIntoView();
}

filters.forEach(button => {
  button.addEventListener('click', () => filterPapers(button.dataset.filter));
});
document.querySelector('.filters').hidden = false;
filterPapers('selected');
showLinkedPaper();
window.addEventListener('hashchange', showLinkedPaper);

document.querySelectorAll('.summary-toggle').forEach(button => {
  const summary = document.getElementById(button.getAttribute('aria-controls'));
  summary.hidden = true;
  button.addEventListener('click', () => {
    summary.hidden = !summary.hidden;
    button.setAttribute('aria-expanded', String(!summary.hidden));
  });
});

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

document.querySelector('.bug-button').addEventListener('click', event => {
  const button = event.currentTarget;
  const found = button.getAttribute('aria-pressed') !== 'true';
  button.setAttribute('aria-pressed', String(found));
  document.getElementById('bug-label').textContent = found ? 'Found it. This one can stay.' : 'One harmless bug.';
});

// Keep the section links accurate after filtering papers or opening an overview.
const links = [...document.querySelectorAll('.site-header nav a[href^="#"]')];
const sections = links.map(link => document.querySelector(link.hash));
function updateNavigation() {
  const atBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 1;
  const active = atBottom ? sections.length - 1 :
    sections.reduce((last, section, i) => section.getBoundingClientRect().top <= 130 ? i : last, 0);
  links.forEach((link, i) => {
    if (i === active) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNavigation, { passive: true });
if ('ResizeObserver' in window) new ResizeObserver(updateNavigation).observe(document.body);
updateNavigation();

document.documentElement.classList.add('interactive');
