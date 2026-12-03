import { RULES_GLOSSARY } from '../data/glossary.js';
import { esc } from './utils.js';

let tooltipEl = null;
let activeTrigger = null;
let pinnedByClick = false;

/**
 * Render an inline label with a subtle dotted underline and `?` badge that opens
 * a detailed Fabula Ultima rules tooltip on hover, focus, or tap.
 */
export function ruleTip(key, label, { stopProp = false, className = '' } = {}) {
  const stopAttr = stopProp ? ' data-tip-stop="true"' : '';
  return `<span class="rule-term ${className}" data-tip="${key}"${stopAttr} tabindex="0" role="button" aria-label="${esc(label)} — show game rules">${label}<span class="rule-tip-icon" aria-hidden="true">?</span></span>`;
}

/**
 * Render a standalone compact `?` rules badge (ideal inside clickable buttons so
 * tapping `?` shows the rule popover without triggering the parent button).
 */
export function ruleInfoIcon(key, ariaLabel = 'Show game rules') {
  return `<span class="rule-tip-btn" data-tip="${key}" data-tip-stop="true" tabindex="0" role="button" aria-label="${esc(ariaLabel)}">?</span>`;
}

function ensureTooltipEl() {
  if (tooltipEl) return tooltipEl;
  tooltipEl = document.createElement('div');
  tooltipEl.id = 'rules-tooltip';
  tooltipEl.setAttribute('role', 'tooltip');
  tooltipEl.className =
    'fixed z-[60] hidden max-w-xs sm:max-w-sm rounded-xl bg-obsidian-950 border border-gold/70 shadow-2xl p-3.5 text-left text-xs text-slate-200 pointer-events-auto';
  document.body.appendChild(tooltipEl);
  return tooltipEl;
}

function renderTooltipContent(entry) {
  const formulaHtml = entry.formula
    ? `<div class="mt-2 px-2 py-1 rounded bg-obsidian-800/90 border border-arcane/35 text-[11px] font-mono text-arcane">${esc(entry.formula)}</div>`
    : '';
  const bulletsHtml = (entry.bullets || [])
    .map(line => `<li class="leading-relaxed">${esc(line)}</li>`)
    .join('');

  return `
    <div class="flex items-start justify-between gap-2">
      <div>
        <div class="font-display font-bold text-sm text-gold-light leading-tight">${esc(entry.title)}</div>
        ${entry.subtitle ? `<div class="text-[10px] uppercase tracking-wider text-slate-400 mt-0.5">${esc(entry.subtitle)}</div>` : ''}
      </div>
      <button type="button" data-tip-close="true" class="text-slate-400 hover:text-white text-xs px-1 -mr-1 -mt-0.5" aria-label="Close tooltip">✕</button>
    </div>
    ${formulaHtml}
    <ul class="mt-2 space-y-1.5 list-disc pl-4 text-[11px] text-slate-200">
      ${bulletsHtml}
    </ul>
  `;
}

function positionTooltip(triggerEl, el) {
  const rect = triggerEl.getBoundingClientRect();
  const margin = 10;

  // Measure while visible off-screen
  el.style.left = '-9999px';
  el.style.top = '-9999px';
  el.classList.remove('hidden');

  const tipRect = el.getBoundingClientRect();
  const vw = window.innerWidth;
  const vh = window.innerHeight;

  let top = rect.bottom + 8;
  if (top + tipRect.height > vh - margin) {
    top = rect.top - tipRect.height - 8;
  }
  top = Math.max(margin, Math.min(vh - tipRect.height - margin, top));

  let left = rect.left + rect.width / 2 - tipRect.width / 2;
  left = Math.max(margin, Math.min(vw - tipRect.width - margin, left));

  el.style.top = `${Math.round(top)}px`;
  el.style.left = `${Math.round(left)}px`;
}

export function showTooltip(triggerEl, { pin = false } = {}) {
  const key = triggerEl?.dataset?.tip;
  const entry = key ? RULES_GLOSSARY[key] : null;
  if (!entry) return;

  const el = ensureTooltipEl();
  el.innerHTML = renderTooltipContent(entry);
  positionTooltip(triggerEl, el);
  activeTrigger = triggerEl;
  pinnedByClick = pin;
}

export function hideTooltip() {
  if (tooltipEl) {
    tooltipEl.classList.add('hidden');
  }
  activeTrigger = null;
  pinnedByClick = false;
}

export function initTooltips() {
  // Desktop hover
  document.addEventListener('pointerenter', event => {
    if (event.pointerType === 'touch') return;
    const trigger = event.target?.closest?.('[data-tip]');
    if (!trigger) return;
    if (pinnedByClick && activeTrigger === trigger) return;
    showTooltip(trigger, { pin: false });
  }, true);

  document.addEventListener('pointerleave', event => {
    if (event.pointerType === 'touch') return;
    const trigger = event.target?.closest?.('[data-tip]');
    if (!trigger || pinnedByClick) return;
    if (event.relatedTarget && tooltipEl?.contains(event.relatedTarget)) return;
    if (activeTrigger === trigger) hideTooltip();
  }, true);

  // Close when pointer leaves the popover itself (unless pinned)
  document.addEventListener('pointerout', event => {
    if (event.pointerType === 'touch' || pinnedByClick) return;
    if (!tooltipEl || !activeTrigger) return;
    const leavingTooltip = event.target === tooltipEl || tooltipEl.contains(event.target);
    if (!leavingTooltip) return;
    if (
      event.relatedTarget &&
      (tooltipEl.contains(event.relatedTarget) || activeTrigger.contains(event.relatedTarget))
    ) {
      return;
    }
    hideTooltip();
  });

  // Tap / Click in capture phase so stop-propagation triggers intercept parent button onclicks
  document.addEventListener('click', event => {
    if (event.target?.closest?.('[data-tip-close]')) {
      event.preventDefault();
      event.stopPropagation();
      hideTooltip();
      return;
    }

    const trigger = event.target?.closest?.('[data-tip]');
    if (trigger) {
      if (trigger.dataset.tipStop === 'true') {
        event.preventDefault();
        event.stopPropagation();
      }
      if (activeTrigger === trigger && pinnedByClick) {
        hideTooltip();
      } else {
        showTooltip(trigger, { pin: true });
      }
      return;
    }

    if (tooltipEl && !tooltipEl.contains(event.target)) {
      hideTooltip();
    }
  }, true);

  // Keyboard accessibility
  document.addEventListener('focusin', event => {
    const trigger = event.target?.closest?.('[data-tip]');
    if (trigger) showTooltip(trigger, { pin: false });
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') {
      hideTooltip();
    } else if (
      (event.key === 'Enter' || event.key === ' ') &&
      document.activeElement?.matches?.('[data-tip]')
    ) {
      event.preventDefault();
      event.stopPropagation();
      const trigger = document.activeElement;
      if (activeTrigger === trigger && pinnedByClick) hideTooltip();
      else showTooltip(trigger, { pin: true });
    }
  }, true);

  // Dismiss on scroll/resize so popover never floats detached
  window.addEventListener('scroll', hideTooltip, { passive: true });
  window.addEventListener('resize', hideTooltip, { passive: true });
}
