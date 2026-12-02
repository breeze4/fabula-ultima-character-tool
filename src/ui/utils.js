const HTML_ESCAPE_MAP = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&#39;',
};

const TOAST_VARIANTS = {
  info: 'border-arcane/60 text-slate-100',
  gold: 'border-gold text-gold-light',
  success: 'border-emeraldFu text-emerald-300',
  danger: 'border-crimsonFu text-rose-300',
};

export function esc(value) {
  return String(value ?? '').replace(/[&<>"']/g, ch => HTML_ESCAPE_MAP[ch]);
}

export function toast(message, type = 'info') {
  const container = document.getElementById('toast-container');
  const variant = TOAST_VARIANTS[type] || 'border-slate-600 text-white';
  const el = document.createElement('div');
  el.className = `pointer-events-auto px-3.5 py-2 rounded-lg bg-obsidian-800 border shadow-xl text-xs font-semibold transition-opacity duration-300 ${variant}`;
  el.textContent = message;
  container.appendChild(el);

  setTimeout(() => {
    el.style.opacity = '0';
    setTimeout(() => el.remove(), 300);
  }, 2800);
}

export function openModal(html) {
  document.getElementById('modal-box').innerHTML = html;
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.remove('hidden');
  overlay.classList.add('flex');
}

export function closeModal() {
  const overlay = document.getElementById('modal-overlay');
  overlay.classList.add('hidden');
  overlay.classList.remove('flex');
}

export function initModalOverlay() {
  document.getElementById('modal-overlay').addEventListener('click', event => {
    if (event.target.id === 'modal-overlay') closeModal();
  });
}

export function renderPieClockSVG(
  sections,
  filled,
  size = 104,
  stroke = '#e6b85c',
  fill = 'rgba(230,184,92,0.82)'
) {
  const radius = size / 2 - 4;
  const cx = size / 2;
  const cy = size / 2;
  let paths = '';

  for (let i = 0; i < sections; i++) {
    const a1 = (i * 2 * Math.PI) / sections - Math.PI / 2;
    const a2 = ((i + 1) * 2 * Math.PI) / sections - Math.PI / 2;
    const x1 = cx + radius * Math.cos(a1);
    const y1 = cy + radius * Math.sin(a1);
    const x2 = cx + radius * Math.cos(a2);
    const y2 = cy + radius * Math.sin(a2);
    const largeArc = a2 - a1 > Math.PI ? 1 : 0;
    const d = `M ${cx} ${cy} L ${x1} ${y1} A ${radius} ${radius} 0 ${largeArc} 1 ${x2} ${y2} Z`;
    const sliceFill = i < filled ? fill : 'rgba(9,12,20,0.9)';
    paths += `<path d="${d}" fill="${sliceFill}" stroke="${stroke}" stroke-width="1.5" />`;
  }

  return `<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" class="drop-shadow">${paths}</svg>`;
}
