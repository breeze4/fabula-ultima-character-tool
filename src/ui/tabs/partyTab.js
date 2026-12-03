import { computeStats } from '../../engine.js';
import { getState } from '../../state.js';
import { ruleTip } from '../tooltip.js';
import { esc, renderPieClockSVG } from '../utils.js';

export function renderPartyTab() {
  return `
    <div class="space-y-6">
      <!-- PARTY ROSTER -->
      <section class="panel rounded-xl p-4 sm:p-5 space-y-3">
        <div class="flex items-center justify-between">
          <h2 class="font-display font-bold text-lg text-gold-light">Party Roster (${getState().heroes.length})</h2>
          <button onclick="openNewHeroModal()" class="px-3 py-1.5 rounded-lg bg-gold/20 hover:bg-gold/30 border border-gold/50 text-gold-light text-xs font-semibold">+ Add Hero</button>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          ${getState().heroes.map(h => {
            const s = computeStats(h);
            const active = h.id === getState().activeHeroId;
            return `
              <div class="subpanel rounded-xl p-3.5 space-y-2 ${active ? 'border-gold' : ''}">
                <div class="flex items-center justify-between">
                  <div>
                    <div class="font-display font-bold text-base text-gold-light">${esc(h.name)}</div>
                    <div class="text-[11px] text-slate-400">Lv ${s.level} • ${esc(h.identity)}</div>
                  </div>
                  <button onclick="selectHero('${h.id}')" class="px-2.5 py-1 rounded bg-obsidian-800 hover:bg-gold/25 border border-slate-600 text-xs font-semibold">Select</button>
                </div>
                <div class="grid grid-cols-2 gap-1.5 text-xs">
                  <div class="bg-obsidian-950/80 rounded px-2 py-1.5 flex items-center justify-between"><span class="text-[10px] text-emerald-400">Hit Points (HP)</span><span class="font-bold ${s.inCrisis?'text-crimsonFu':'text-white'}">${h.hp}/${s.maxHp}</span></div>
                  <div class="bg-obsidian-950/80 rounded px-2 py-1.5 flex items-center justify-between"><span class="text-[10px] text-arcane">Mind Points (MP)</span><span class="font-bold text-white">${h.mp}/${s.maxMp}</span></div>
                  <div class="bg-obsidian-950/80 rounded px-2 py-1.5 flex items-center justify-between"><span class="text-[10px] text-gold">Inventory Points (IP)</span><span class="font-bold text-white">${h.ip}/${s.maxIp}</span></div>
                  <div class="bg-obsidian-950/80 rounded px-2 py-1.5 flex items-center justify-between"><span class="text-[10px] text-gold-light">Fabula Points (FP)</span><span class="font-bold text-gold-light">${h.fp}</span></div>
                </div>
                <div class="text-[11px] text-slate-400">
                  Statuses: ${h.statuses.length ? `<span class="text-rose-300 font-semibold">${h.statuses.join(', ')}</span>` : 'None'}
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>

      <!-- SVG PIE CLOCKS MANAGER -->
      <section class="panel rounded-xl p-4 sm:p-5 space-y-4">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h2 class="font-display font-bold text-lg text-gold-light">${ruleTip('clocks', 'Campaign & Scene Clocks')}</h2>
          <button onclick="openNewClockModal()" class="px-3 py-1.5 rounded-lg bg-arcane/20 hover:bg-arcane/35 border border-arcane/50 text-arcane text-xs font-semibold">+ New Clock</button>
        </div>
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          ${getState().clocks.map((c, i) => {
            const col = c.category === 'Threat' ? '#e63946' : c.category === 'Ritual' ? '#56cfe1' : '#e6b85c';
            const fill = c.category === 'Threat' ? 'rgba(230,57,70,0.8)' : c.category === 'Ritual' ? 'rgba(86,207,225,0.8)' : 'rgba(230,184,92,0.8)';
            return `
              <div class="subpanel rounded-xl p-4 flex flex-col items-center gap-2.5 text-center">
                <div class="w-full flex items-center justify-between text-[10px] uppercase font-bold">
                  <span style="color:${col}">${esc(c.category)}</span>
                  <button onclick="removeClock(${i})" class="text-rose-400 hover:underline">Remove</button>
                </div>
                <div class="font-display font-bold text-sm text-white">${esc(c.name)}</div>
                ${renderPieClockSVG(c.sections, c.filled, 110, col, fill)}
                <div class="text-xs font-bold text-slate-300">${c.filled} / ${c.sections}</div>
                <div class="flex gap-2">
                  <button onclick="adjClock(${i},-1)" class="px-3 py-1 rounded bg-obsidian-800 hover:bg-obsidian-700 text-xs font-bold">-1</button>
                  <button onclick="adjClock(${i},1)" class="px-3 py-1 rounded bg-obsidian-800 hover:bg-obsidian-700 text-xs font-bold">+1</button>
                </div>
              </div>
            `;
          }).join('')}
        </div>
      </section>
    </div>
  `;
}
