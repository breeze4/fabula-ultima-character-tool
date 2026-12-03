import {
  CHANTER_KEYS,
  CHANTER_TONES,
  CLASSES_DB,
  DANCER_DANCES,
  HEROIC_SKILLS_DB,
  SYMBOL_TYPES,
} from '../../data/classes.js';
import { ruleTip } from '../tooltip.js';
import { esc } from '../utils.js';

export function renderClassesTab(hero, st) {
  const takenIds = hero.classes.map(c => c.id);
  const avail = CLASSES_DB.filter(c => !takenIds.includes(c.id));
  const symCls = hero.classes.find(c => c.id === 'symbolist');
  const maxSym = symCls ? ((symCls.skills.personal_touch || 0) + 1) : 1;

  return `
    <div class="space-y-5">
      <section class="panel rounded-xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 class="font-display font-bold text-lg text-gold-light">${ruleTip('classes', `Classes & Skills (Total Lv ${st.level}/50)`)}</h2>
          <p class="text-xs text-slate-400">All 15 Core + 4 High Fantasy Atlas classes. Max 10 levels per class; each skill's Skill Level (SL) scales its effects.</p>
          ${st.nonMastered > 3 ? `<div class="mt-1.5 text-xs text-rose-300 font-semibold">⚠ Rule check: Max 3 non-mastered classes at once (currently ${st.nonMastered}).</div>` : ''}
        </div>
        <div class="flex items-center gap-2">
          <select id="add-class-sel" class="bg-obsidian-900 border border-gold/40 rounded-lg px-2.5 py-1.5 text-xs text-white">
            ${avail.map(c => `<option value="${c.id}">${c.name} (${c.src}) — ${c.benText}</option>`).join('')}
          </select>
          <button onclick="addClass()" class="px-3.5 py-1.5 rounded-lg bg-gold text-obsidian-950 font-bold text-xs hover:bg-gold-light">+ Add Class</button>
        </div>
      </section>

      <div class="grid grid-cols-1 lg:grid-cols-2 gap-5">
        ${hero.classes.map(hc => {
          const def = CLASSES_DB.find(c => c.id === hc.id);
          if (!def) return '';
          const lv = Object.values(hc.skills || {}).reduce((a, b) => a + b, 0);
          return `
            <section class="panel rounded-xl p-4 space-y-3 ${lv >= 10 ? 'border-gold' : ''}">
              <div class="flex items-start justify-between border-b border-slate-700/70 pb-2.5">
                <div>
                  <div class="flex items-center gap-2">
                    <h3 class="font-display font-bold text-base text-gold-light">${def.name}</h3>
                    <span class="px-1.5 py-0.5 rounded text-[10px] font-bold ${def.src==='High Fantasy'?'bg-arcane/20 text-arcane':'bg-slate-700 text-slate-300'}">${def.src}</span>
                    ${lv >= 10 ? `<span class="px-1.5 py-0.5 rounded bg-gold text-obsidian-950 text-[10px] font-extrabold">MASTERED</span>` : ''}
                  </div>
                  <div class="text-[11px] text-emerald-300">Free Benefit: ${def.benText}</div>
                  ${def.id === 'dancer' ? `
                    <div class="mt-1 flex items-center gap-1.5 text-[11px]">
                      <span class="text-slate-400">Bonus:</span>
                      <button onclick="setHeroField('dancerChoice','hp')" class="px-2 py-0.5 rounded ${hero.dancerChoice==='hp'?'bg-gold text-obsidian-950 font-bold':'bg-obsidian-800 text-slate-300'}">+5 HP</button>
                      <button onclick="setHeroField('dancerChoice','mp')" class="px-2 py-0.5 rounded ${hero.dancerChoice!=='hp'?'bg-gold text-obsidian-950 font-bold':'bg-obsidian-800 text-slate-300'}">+5 MP</button>
                    </div>
                  ` : ''}
                </div>
                <div class="text-right">
                  <div class="font-display font-bold text-lg text-white">Lv ${lv}/10</div>
                  <button onclick="removeClass('${def.id}')" class="text-[11px] text-rose-400 hover:underline">Remove</button>
                </div>
              </div>
              <div class="space-y-1.5">
                ${def.skills.map(sk => {
                  const sl = (hc.skills && hc.skills[sk.id]) || 0;
                  return `
                    <div class="subpanel rounded-lg p-2 flex items-center justify-between gap-2">
                      <div>
                        <div class="text-xs font-bold text-white">${sk.name} <span class="text-slate-400 font-normal">(Max ${sk.max})</span></div>
                        <div class="text-[11px] text-slate-400">${sk.desc}</div>
                      </div>
                      <div class="flex items-center gap-1 shrink-0">
                        <button onclick="adjSkill('${def.id}','${sk.id}',-1,${sk.max})" class="w-6 h-6 rounded bg-obsidian-800 hover:bg-crimsonFu/40 text-xs font-bold">-</button>
                        <span class="w-5 text-center text-xs font-bold ${sl>0?'text-gold-light':'text-slate-500'}">${sl}</span>
                        <button onclick="adjSkill('${def.id}','${sk.id}',1,${sk.max})" class="w-6 h-6 rounded bg-obsidian-800 hover:bg-emeraldFu/40 text-xs font-bold">+</button>
                      </div>
                    </div>
                  `;
                }).join('')}
              </div>
            </section>
          `;
        }).join('')}
      </div>

      <!-- HIGH FANTASY CLASS TRACKERS (CHANTER, DANCER, SYMBOLIST) -->
      <div class="grid grid-cols-1 md:grid-cols-3 gap-4">
        <!-- Chanter -->
        <section class="panel rounded-xl p-4 space-y-2.5">
          <h3 class="font-display font-bold text-sm text-gold uppercase">Chanter Verses</h3>
          <select onchange="setNested('chanter','volume',this.value)" class="w-full bg-obsidian-900 border border-slate-600 rounded px-2 py-1 text-xs text-white">
            <option value="low" ${hero.chanter.volume==='low'?'selected':''}>Low (10 MP — Self/1 Target)</option>
            <option value="med" ${hero.chanter.volume==='med'?'selected':''}>Medium (20 MP — All Allies)</option>
            <option value="high" ${hero.chanter.volume==='high'?'selected':''}>High (30 MP — All Enemies)</option>
          </select>
          <div class="grid grid-cols-2 gap-1.5">
            <select onchange="setNested('chanter','key',this.value)" class="bg-obsidian-900 border border-slate-600 rounded px-2 py-1 text-xs text-white">
              ${CHANTER_KEYS.map(k => `<option value="${k.id}" ${hero.chanter.key===k.id?'selected':''}>Key: ${k.name}</option>`).join('')}
            </select>
            <select onchange="setNested('chanter','tone',this.value)" class="bg-obsidian-900 border border-slate-600 rounded px-2 py-1 text-xs text-white">
              ${CHANTER_TONES.map(t => `<option value="${t.id}" ${hero.chanter.tone===t.id?'selected':''}>Tone: ${t.name}</option>`).join('')}
            </select>
          </div>
          <button onclick="singVerse()" class="w-full py-1.5 rounded-lg bg-gold/20 hover:bg-gold/30 border border-gold/50 text-gold-light text-xs font-bold">
            Sing Verse (${hero.chanter.volume==='low'?10:hero.chanter.volume==='med'?20:30} MP)
          </button>
        </section>

        <!-- Dancer -->
        <section class="panel rounded-xl p-4 space-y-2.5">
          <h3 class="font-display font-bold text-sm text-gold uppercase">Dancer Stances</h3>
          <div class="text-xs text-slate-300">Active: <strong class="text-gold-light">${esc(hero.dancer.active || 'None')}</strong></div>
          <div class="flex flex-wrap gap-1.5">
            ${DANCER_DANCES.slice(0, 6).map(d => `
              <button onclick="performDance('${d}')" class="px-2 py-1 rounded text-[11px] border ${hero.dancer.active===d?'bg-gold/25 border-gold text-gold-light':'bg-obsidian-900 border-slate-700 text-slate-300 hover:border-gold/50'}">${d}</button>
            `).join('')}
          </div>
        </section>

        <!-- Symbolist -->
        <section class="panel rounded-xl p-4 space-y-2.5">
          <h3 class="font-display font-bold text-sm text-gold uppercase">Symbolist (${hero.symbolist.activeSymbols.length}/${maxSym})</h3>
          <div class="flex gap-1">
            <input id="sym-tgt" type="text" placeholder="Target" class="flex-1 bg-obsidian-900 border border-slate-600 rounded px-2 py-1 text-xs text-white" />
            <select id="sym-typ" class="bg-obsidian-900 border border-slate-600 rounded px-1.5 py-1 text-xs text-white">
              ${SYMBOL_TYPES.map(s => `<option value="${s}">${s}</option>`).join('')}
            </select>
            <button onclick="addSymbol(${maxSym})" class="px-2 py-1 rounded bg-arcane/20 hover:bg-arcane/35 border border-arcane/50 text-arcane text-xs font-bold">2 IP</button>
          </div>
          <div class="space-y-1">
            ${hero.symbolist.activeSymbols.map((s, i) => `
              <div class="flex items-center justify-between bg-obsidian-950/80 px-2 py-1 rounded text-[11px] border border-slate-800">
                <span><strong class="text-gold-light">${esc(s.type)}</strong> → ${esc(s.target)}</span>
                <button onclick="removeSymbol(${i})" class="text-rose-400">×</button>
              </div>
            `).join('')}
          </div>
        </section>
      </div>

      <!-- HEROIC SKILLS -->
      <section class="panel rounded-xl p-4 sm:p-5 space-y-3">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <h3 class="font-display font-bold text-sm text-gold uppercase">Heroic Skills (${hero.heroicSkills.length} / ${st.mastered} Unlocked)</h3>
          <div class="flex gap-2">
            <select id="hs-sel" class="bg-obsidian-900 border border-gold/40 rounded-lg px-2 py-1 text-xs text-white">
              ${HEROIC_SKILLS_DB.map(h => `<option value="${h.id}">${h.name} (${h.req})</option>`).join('')}
            </select>
            <button onclick="addHeroicSkill()" class="px-3 py-1 rounded-lg bg-gold/20 hover:bg-gold/30 border border-gold/50 text-gold-light text-xs font-semibold">+ Add</button>
          </div>
        </div>
        <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5">
          ${hero.heroicSkills.length === 0 ? `<div class="text-xs text-slate-500 italic">Master a class (Lv 10) to unlock Heroic Skills.</div>` :
            hero.heroicSkills.map((h, i) => `
              <div class="subpanel rounded-lg p-2.5 flex justify-between gap-2">
                <div><div class="text-xs font-bold text-gold-light">${esc(h.name)}</div><div class="text-[11px] text-slate-300">${esc(h.desc)}</div></div>
                <button onclick="removeHeroicSkill(${i})" class="text-xs text-rose-400">×</button>
              </div>
            `).join('')
          }
        </div>
      </section>
    </div>
  `;
}
