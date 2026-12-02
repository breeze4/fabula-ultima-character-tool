import { SPELLS_DB } from '../../data/spells.js';
import { esc } from '../utils.js';

export function renderGrimoireTab(hero, st) {
  const known = [...hero.spells.map(id => SPELLS_DB.find(s => s.id === id)).filter(Boolean), ...(hero.customSpells || [])];
  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <!-- KNOWN SPELLS (7 COLS) -->
      <div class="lg:col-span-7 space-y-4">
        <section class="panel rounded-xl p-4 sm:p-5 space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="font-display font-bold text-lg text-gold-light">Known Spells</h2>
            <button onclick="openCustomSpellModal()" class="px-3 py-1.5 rounded-lg bg-arcane/20 hover:bg-arcane/35 border border-arcane/50 text-arcane text-xs font-semibold">+ Custom / Mimic</button>
          </div>
          ${known.length === 0 ? `<div class="text-xs text-slate-500 italic py-4">No spells learned yet. Add from the library on the right.</div>` : `
            <div class="space-y-2">
              ${known.map(sp => {
                const isCust = !SPELLS_DB.some(s => s.id === sp.id);
                return `
                  <div class="subpanel rounded-lg p-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                    <div>
                      <div class="flex items-center gap-2">
                        <span class="font-bold text-sm text-white">${esc(sp.name)}</span>
                        ${sp.off ? '<span class="text-gold text-xs" title="Offensive">⚡</span>' : ''}
                        <span class="px-1.5 py-0.5 rounded bg-obsidian-900 text-[10px] text-arcane font-semibold">${esc(sp.cls)}</span>
                        <span class="text-[11px] text-gold-light font-semibold">${sp.mp}${sp.perTarget?'×T':''} MP</span>
                      </div>
                      <div class="text-[11px] text-slate-400 mt-0.5">${esc(sp.desc)}</div>
                    </div>
                    <div class="flex items-center gap-1.5 shrink-0">
                      ${sp.perTarget ? `
                        <select id="sp-t-${sp.id}" class="bg-obsidian-900 border border-slate-600 rounded px-1.5 py-1 text-xs text-white">
                          ${Array.from({length: sp.maxT || 3}, (_,i)=>`<option value="${i+1}">${i+1}T (${sp.mp*(i+1)} MP)</option>`).join('')}
                        </select>
                      ` : ''}
                      <button onclick="castSpell('${sp.id}', ${isCust})" class="px-3 py-1.5 rounded-lg bg-arcane/20 hover:bg-arcane/35 border border-arcane/50 text-arcane text-xs font-bold">Cast</button>
                      <button onclick="removeSpell('${sp.id}', ${isCust})" class="px-2 py-1.5 rounded bg-obsidian-900 text-rose-400 text-xs">×</button>
                    </div>
                  </div>
                `;
              }).join('')}
            </div>
          `}
        </section>
      </div>

      <!-- SPELL LIBRARY (5 COLS) -->
      <div class="lg:col-span-5">
        <section class="panel rounded-xl p-4 sm:p-5 space-y-3">
          <h2 class="font-display font-bold text-base text-gold-light">Core & Chimerist Spell Library</h2>
          <div class="max-h-[520px] overflow-y-auto space-y-1.5 pr-1">
            ${SPELLS_DB.map(sp => {
              const has = hero.spells.includes(sp.id);
              return `
                <div class="flex items-center justify-between bg-obsidian-950/70 px-2.5 py-2 rounded border border-slate-800 text-xs gap-2">
                  <div>
                    <span class="font-bold text-white">${sp.name}</span> ${sp.off ? '<span class="text-gold">⚡</span>' : ''}
                    <span class="text-[10px] text-arcane ml-1">${sp.cls} • ${sp.mp}${sp.perTarget?'×T':''} MP</span>
                    <div class="text-[10px] text-slate-400">${sp.desc}</div>
                  </div>
                  <button onclick="learnSpell('${sp.id}')" ${has?'disabled':''} class="px-2.5 py-1 rounded ${has?'bg-obsidian-800 text-slate-500':'bg-gold/20 hover:bg-gold/35 text-gold-light font-bold'} shrink-0">${has?'Known':'+ Learn'}</button>
                </div>
              `;
            }).join('')}
          </div>
        </section>
      </div>
    </div>
  `;
}
