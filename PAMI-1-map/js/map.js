// map.js – makes the map interactive, using ITEMS and SOURCES from data.js.
// Hover: the item and its links stay bright, the rest dims, the left panel shows its text.
// Click: keeps it open. Click empty space or press Esc to close.

const svg = document.getElementById('map');
const art = document.getElementById('art');
const hoverBoxes = document.getElementById('hover-boxes');
const info = document.getElementById('info');
const money = document.getElementById('money');
const startText = info.innerHTML;
let pinned = null;

// The item plus everything linked to it (links work both ways)
function linkedTo(name) {
  const lit = new Set([name, ...ITEMS[name].links]);
  for (const other in ITEMS) {
    if (ITEMS[other].links.includes(name)) lit.add(other);
  }
  // 'sat' means the whole satellite in the middle: all its parts
  if (lit.has('sat')) art.querySelectorAll('#satellite [data-id]').forEach(el => lit.add(el.dataset.id));
  return lit;
}

function show(name) {
  const item = ITEMS[name];
  const lit = linkedTo(name);

  document.body.classList.add('focus');
  art.querySelectorAll('[data-id]').forEach(el => el.classList.toggle('on', lit.has(el.dataset.id)));
  money.querySelectorAll('[data-item]').forEach(el => el.classList.toggle('on', lit.has(el.dataset.item)));

  const sources = item.sources
    .map(key => `<a href="${SOURCES[key][1]}" target="_blank">${SOURCES[key][0]}</a>`)
    .join(' · ');

  info.innerHTML = `
    <p class="small">${item.subtitle}</p>
    <h1>${item.name}</h1>
    <p>${item.text}</p>
    ${item.ties.length ? `<p class="small">Ties</p><ul class="ties"><li>${item.ties.join('</li><li>')}</li></ul>` : ''}
    <p class="small">Unknown</p>
    <ul class="unknown"><li>${item.unknown.join('</li><li>')}</li></ul>
    <p class="sources">Sources: ${sources}</p>`;
}

function hide() {
  document.body.classList.remove('focus');
  document.querySelectorAll('.on').forEach(el => el.classList.remove('on'));
  info.innerHTML = startText;
}

function addHover(el, name) {
  el.addEventListener('mouseenter', () => { if (!pinned) show(name); });
  el.addEventListener('mouseleave', () => { if (!pinned) hide(); });
  el.addEventListener('click', event => {
    event.stopPropagation();
    pinned = (pinned === name) ? null : name;
    show(name);
  });
}

// Parts of the satellite are hovered directly.
// Logos get an invisible box over them, so they are easy to hover.
const svgBox = svg.getBoundingClientRect();
const scale = 1920 / svgBox.width;

for (const name in ITEMS) {
  const el = art.querySelector(`[data-id="${name}"], [id="${name}"]`);
  if (!el) { console.warn('Not found in the artwork:', name); continue; }
  el.dataset.id = name;
  if (el.closest('#satellite')) { addHover(el, name); continue; }

  const b = el.getBoundingClientRect();
  const box = document.createElementNS('http://www.w3.org/2000/svg', 'rect');
  box.setAttribute('x', (b.left - svgBox.left) * scale - 8);
  box.setAttribute('y', (b.top - svgBox.top) * scale - 8);
  box.setAttribute('width', b.width * scale + 16);
  box.setAttribute('height', b.height * scale + 16);
  hoverBoxes.appendChild(box);
  addHover(box, name);
}

// The payer rows in the money panel work like the logos
money.querySelectorAll('[data-item]').forEach(row => addHover(row, row.dataset.item));

// Close
svg.addEventListener('click', () => { pinned = null; hide(); });
document.addEventListener('keydown', event => { if (event.key === 'Escape') { pinned = null; hide(); } });
