import { QUIRKS_DB, ZERO_EFFECTS } from '../../data/rules.js';
import { ruleTip } from '../tooltip.js';
import { esc, renderPieClockSVG } from '../utils.js';

export function renderZeroTab(hero, st) {
  const zp = hero.zeroPower;
  const eff = ZERO_EFFECTS.find(e => e.id === zp.effectId) || ZERO_EFFECTS[0];
  const q = QUIRKS_DB.find(x => x.id === hero.quirk.id) || QUIRKS_DB[0];

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <!-- ZERO POWER (7 COLS) -->
      <div class="lg:col-span-7">
        <section class="panel rounded-xl p-5 space-y-4">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <h2 class="font-display font-bold text-lg text-gold-light">${ruleTip('zeroPower', 'High Fantasy Zero Power')}</h2>
            <button onclick="genZeroName()" class="px-3 py-1.5 rounded-lg bg-arcane/20 hover:bg-arcane/35 border border-arcane/50 text-arcane text-xs font-semibold">🎲 Generate JRPG Name</button>
          </div>

          <div class="flex flex-col sm:flex-row items-center gap-5 bg-obsidian-950/70 rounded-xl p-4 border border-gold/25">
            <div class="flex flex-col items-center gap-2 shrink-0">
              ${renderPieClockSVG(6, zp.clock, 120, '#56cfe1', 'rgba(86,207,225,0.85)')}
              <div class="text-xs font-bold text-arcane">Zero Clock: ${zp.clock} / 6</div>
              <div class="flex gap-1.5">
                <button onclick="adjZeroClock(-1)" class="px-2.5 py-1 rounded bg-obsidian-800 hover:bg-obsidian-700 text-xs font-bold">-1</button>
                <button onclick="adjZeroClock(1)" class="px-2.5 py-1 rounded bg-obsidian-800 hover:bg-arcane/30 text-xs font-bold">+1</button>
                <button onclick="unleashZero()" ${zp.clock < 6 ? 'disabled' : ''} class="px-3 py-1 rounded ${zp.clock>=6?'bg-gold text-obsidian-950 font-extrabold animate-pulse':'bg-obsidian-800 text-slate-500'} text-xs">UNLEASH!</button>
              </div>
            </div>
            <div class="flex-1 w-full space-y-2.5">
              <div>
                <label class="block text-[10px] uppercase text-gold font-bold mb-1">Zero Power Name</label>
                <input type="text" value="${esc(zp.name)}" onchange="setNested('zeroPower','name',this.value)" class="w-full bg-obsidian-900 border border-slate-600 rounded-lg px-2.5 py-1.5 text-sm font-display font-bold text-gold-light" />
              </div>
              <div>
                <label class="block text-[10px] uppercase text-gold font-bold mb-1">Zero Trigger</label>
                <input type="text" value="${esc(zp.trigger)}" onchange="setNested('zeroPower','trigger',this.value)" class="w-full bg-obsidian-900 border border-slate-600 rounded-lg px-2.5 py-1.5 text-xs text-white" />
              </div>
              <div>
                <label class="block text-[10px] uppercase text-gold font-bold mb-1">Zero Effect</label>
                <select onchange="setNested('zeroPower','effectId',this.value)" class="w-full bg-obsidian-900 border border-slate-600 rounded-lg px-2.5 py-1.5 text-xs text-white">
                  ${ZERO_EFFECTS.map(e => `<option value="${e.id}" ${zp.effectId===e.id?'selected':''}>${e.name}</option>`).join('')}
                </select>
                <p class="text-[11px] text-slate-300 mt-1">${eff.desc}</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      <!-- QUIRK (5 COLS) -->
      <div class="lg:col-span-5">
        <section class="panel rounded-xl p-5 space-y-3">
          <h2 class="font-display font-bold text-lg text-gold-light">${ruleTip('quirk', 'High Fantasy Quirk')}</h2>
          <select onchange="setNested('quirk','id',this.value)" class="w-full bg-obsidian-900 border border-gold/40 rounded-lg px-3 py-2 text-sm text-white">
            ${QUIRKS_DB.map(x => `<option value="${x.id}" ${hero.quirk.id===x.id?'selected':''}>${x.name}</option>`).join('')}
          </select>
          <div class="subpanel rounded-lg p-3 text-xs text-slate-300">${q.desc}</div>
          <div>
            <label class="block text-[10px] uppercase text-gold font-bold mb-1">Quirk Notes / Prophecy / Curse Details</label>
            <textarea rows="4" onchange="setNested('quirk','notes',this.value)" class="w-full bg-obsidian-900 border border-slate-600 rounded-lg p-2.5 text-xs text-white">${esc(hero.quirk.notes || '')}</textarea>
          </div>
        </section>
      </div>
    </div>
  `;
}
