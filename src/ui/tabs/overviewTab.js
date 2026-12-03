import { ATTRIBUTE_LABELS, DIE_STEPS, STATUS_EFFECTS } from '../../data/rules.js';
import { SPELLS_DB } from '../../data/spells.js';
import { getActiveForm, getBondStrength } from '../../engine.js';
import { getState } from '../../state.js';
import { ruleTip } from '../tooltip.js';
import { esc } from '../utils.js';

export function renderOverviewTab(hero, st) {
  const activeW = getActiveForm(hero.equipment.mainHand);
  const knownSpells = [...hero.spells.map(id => SPELLS_DB.find(s => s.id === id)).filter(Boolean), ...(hero.customSpells || [])];

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <!-- LEFT: CHARACTER SHEET (7 COLS) -->
      <div class="lg:col-span-7 space-y-5">
        <!-- TRAITS -->
        <section class="panel rounded-xl p-4 sm:p-5 space-y-3">
          <div class="flex flex-wrap items-center justify-between gap-2">
            <div class="flex items-center gap-2 flex-1 min-w-[200px]">
              <input type="text" value="${esc(hero.name)}" onchange="setHeroField('name', this.value)"
                class="font-display font-bold text-xl text-gold-light bg-transparent border-b border-transparent hover:border-gold/40 focus:border-gold focus:outline-none w-full" />
              <input type="text" value="${esc(hero.pronouns||'')}" placeholder="pronouns" onchange="setHeroField('pronouns', this.value)"
                class="text-xs text-slate-400 bg-obsidian-800 border border-slate-700 rounded px-2 py-1 w-20" />
            </div>
            <div class="flex items-center gap-2">
              <span class="px-2.5 py-1 rounded-full bg-gold/20 border border-gold/40 text-gold-light text-xs font-bold">Lv ${st.level}</span>
              <label class="flex items-center gap-1 text-[11px] text-slate-300 cursor-pointer">
                <input type="checkbox" ${hero.higherHp ? 'checked' : ''} onchange="setHeroField('higherHp', this.checked)" class="accent-gold" /> +10 HP Rule
              </label>
            </div>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            <div class="subpanel rounded-lg p-2.5 space-y-1">
              <div class="text-[10px] uppercase text-gold font-bold">${ruleTip('identity', 'Identity')}</div>
              <textarea
                rows="2"
                data-autosize
                aria-label="Identity"
                placeholder="e.g. Wandering Blade"
                oninput="this.style.height='auto';this.style.height=this.scrollHeight+'px';setHeroTextLive('identity', this.value)"
                class="w-full min-h-[42px] bg-obsidian-900/75 border border-slate-700/80 hover:border-gold/45 focus:border-gold rounded-md px-2 py-1.5 text-xs sm:text-sm text-white leading-snug resize-none overflow-hidden break-words focus:outline-none transition"
              >${esc(hero.identity)}</textarea>
            </div>
            <div class="subpanel rounded-lg p-2.5 space-y-1">
              <div class="text-[10px] uppercase text-gold font-bold">${ruleTip('theme', 'Theme')}</div>
              <textarea
                rows="2"
                data-autosize
                aria-label="Theme"
                placeholder="e.g. Mercy, Duty, Hope"
                oninput="this.style.height='auto';this.style.height=this.scrollHeight+'px';setHeroTextLive('theme', this.value)"
                class="w-full min-h-[42px] bg-obsidian-900/75 border border-slate-700/80 hover:border-gold/45 focus:border-gold rounded-md px-2 py-1.5 text-xs sm:text-sm text-white leading-snug resize-none overflow-hidden break-words focus:outline-none transition"
              >${esc(hero.theme)}</textarea>
            </div>
            <div class="subpanel rounded-lg p-2.5 space-y-1">
              <div class="text-[10px] uppercase text-gold font-bold">${ruleTip('origin', 'Origin')}</div>
              <textarea
                rows="2"
                data-autosize
                aria-label="Origin"
                placeholder="e.g. The Wilds"
                oninput="this.style.height='auto';this.style.height=this.scrollHeight+'px';setHeroTextLive('origin', this.value)"
                class="w-full min-h-[42px] bg-obsidian-900/75 border border-slate-700/80 hover:border-gold/45 focus:border-gold rounded-md px-2 py-1.5 text-xs sm:text-sm text-white leading-snug resize-none overflow-hidden break-words focus:outline-none transition"
              >${esc(hero.origin)}</textarea>
            </div>
          </div>
        </section>

        <!-- ATTRIBUTES, STATUS EFFECTS & DERIVED STATS -->
        <section class="panel rounded-xl p-4 sm:p-5 space-y-4">
          <div class="flex items-center justify-between">
            <h2 class="font-display font-bold text-sm text-gold uppercase tracking-wider">Attributes &amp; ${ruleTip('statuses', 'Status Effects')}</h2>
            <button onclick="openMiscModal()" class="text-[11px] text-arcane hover:underline">Manual Overrides</button>
          </div>

          <div class="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            ${['dex','ins','mig','wlp'].map(a => {
              const base = hero.attributes[a], cur = st.cur[a];
              return `
                <div class="subpanel rounded-lg p-3 text-center">
                  <div class="text-[11px] font-bold text-gold leading-tight flex justify-center">${ruleTip(a, ATTRIBUTE_LABELS[a])}</div>
                  <div class="text-2xl font-display font-extrabold my-0.5 ${cur < base ? 'text-crimsonFu' : 'text-white'}">d${cur}</div>
                  <div class="text-[11px] text-slate-400">Base:
                    <select onchange="setBaseAttr('${a}', this.value)" class="bg-obsidian-900 border border-slate-600 rounded px-1 py-0.5 text-xs text-white">
                      ${DIE_STEPS.map(d => `<option value="${d}" ${base===d?'selected':''}>d${d}</option>`).join('')}
                    </select>
                  </div>
                </div>
              `;
            }).join('')}
          </div>

          <!-- STATUS PILLS -->
          <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
            ${STATUS_EFFECTS.map(s => {
              const on = hero.statuses.includes(s.id);
              return `
                <button onclick="toggleStatus('${s.id}')" class="px-2.5 py-2 rounded-lg border text-left transition ${on ? 'bg-crimsonFu/25 border-crimsonFu text-rose-200' : 'bg-obsidian-900/80 border-slate-700 text-slate-300 hover:border-slate-500'}">
                  <div class="text-xs font-bold flex items-center justify-between"><span>${s.name}</span>${on ? '<span class="w-2 h-2 rounded-full bg-crimsonFu"></span>' : ''}</div>
                  <div class="text-[10px] text-slate-400">${s.desc}</div>
                </button>
              `;
            }).join('')}
          </div>

          <!-- DERIVED -->
          <div class="grid grid-cols-3 gap-3 pt-2 border-t border-slate-700/60">
            <div class="bg-obsidian-950/70 rounded-lg p-2.5 text-center border border-slate-800">
              <div class="text-[10px] uppercase text-slate-400 font-semibold flex justify-center">${ruleTip('def', 'Defense (DEF)')}</div>
              <div class="text-xl font-display font-bold text-gold-light">${st.def}</div>
            </div>
            <div class="bg-obsidian-950/70 rounded-lg p-2.5 text-center border border-slate-800">
              <div class="text-[10px] uppercase text-slate-400 font-semibold flex justify-center">${ruleTip('mdef', 'Magic Defense (M.DEF)')}</div>
              <div class="text-xl font-display font-bold text-arcane">${st.mdef}</div>
            </div>
            <div class="bg-obsidian-950/70 rounded-lg p-2.5 text-center border border-slate-800">
              <div class="text-[10px] uppercase text-slate-400 font-semibold flex justify-center">${ruleTip('init', 'Initiative (INIT)')}</div>
              <div class="text-xl font-display font-bold text-white">${st.init >= 0 ? '+'+st.init : st.init}</div>
            </div>
          </div>
        </section>

        <!-- BONDS (UP TO 6) -->
        <section class="panel rounded-xl p-4 sm:p-5 space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="font-display font-bold text-sm text-gold uppercase tracking-wider">${ruleTip('bonds', `Bonds (${hero.bonds.length}/6)`)}</h2>
            <button onclick="addBond()" ${hero.bonds.length >= 6 ? 'disabled' : ''} class="px-2.5 py-1 rounded-lg bg-gold/20 hover:bg-gold/30 border border-gold/50 text-gold-light text-xs font-semibold disabled:opacity-40">+ Add Bond</button>
          </div>
          ${hero.bonds.length === 0 ? `<div class="text-xs text-slate-500 italic">No Bonds created yet.</div>` : `
            <div class="space-y-2">
              ${hero.bonds.map((b, i) => `
                <div class="subpanel rounded-lg p-2.5 space-y-2">
                  <div class="flex items-center justify-between gap-2">
                    <input type="text" value="${esc(b.target)}" onchange="updateBondTarget(${i}, this.value)" class="bg-obsidian-900 border border-slate-700 rounded px-2 py-1 text-xs font-bold text-white flex-1" />
                    <span class="px-2 py-0.5 rounded bg-arcane/20 text-arcane text-[11px] font-bold">Strength ${getBondStrength(b)}</span>
                    <button onclick="removeBond(${i})" class="text-xs text-rose-400 hover:underline">×</button>
                  </div>
                  <div class="grid grid-cols-3 gap-1.5 text-[10px]">
                    <div class="flex gap-1">
                      <button onclick="toggleBondEmo(${i},'adm','inf')" class="flex-1 py-1 rounded border ${b.adm?'bg-emeraldFu/25 border-emeraldFu text-emerald-200':'bg-obsidian-900 border-slate-700 text-slate-400'}">Admiration</button>
                      <button onclick="toggleBondEmo(${i},'inf','adm')" class="flex-1 py-1 rounded border ${b.inf?'bg-crimsonFu/25 border-crimsonFu text-rose-200':'bg-obsidian-900 border-slate-700 text-slate-400'}">Inferiority</button>
                    </div>
                    <div class="flex gap-1">
                      <button onclick="toggleBondEmo(${i},'loy','mis')" class="flex-1 py-1 rounded border ${b.loy?'bg-emeraldFu/25 border-emeraldFu text-emerald-200':'bg-obsidian-900 border-slate-700 text-slate-400'}">Loyalty</button>
                      <button onclick="toggleBondEmo(${i},'mis','loy')" class="flex-1 py-1 rounded border ${b.mis?'bg-crimsonFu/25 border-crimsonFu text-rose-200':'bg-obsidian-900 border-slate-700 text-slate-400'}">Mistrust</button>
                    </div>
                    <div class="flex gap-1">
                      <button onclick="toggleBondEmo(${i},'aff','hat')" class="flex-1 py-1 rounded border ${b.aff?'bg-emeraldFu/25 border-emeraldFu text-emerald-200':'bg-obsidian-900 border-slate-700 text-slate-400'}">Affection</button>
                      <button onclick="toggleBondEmo(${i},'hat','aff')" class="flex-1 py-1 rounded border ${b.hat?'bg-crimsonFu/25 border-crimsonFu text-rose-200':'bg-obsidian-900 border-slate-700 text-slate-400'}">Hatred</button>
                    </div>
                  </div>
                </div>
              `).join('')}
            </div>
          `}
        </section>
      </div>

      <!-- RIGHT: DICE ROLLER, ACTIVE ATTACKS & SPELLS, COMBAT LOG (5 COLS) -->
      <div class="lg:col-span-5 space-y-5">
        <!-- DICE ROLLER -->
        <section class="panel rounded-xl p-4 sm:p-5 space-y-3.5">
          <h2 class="font-display font-bold text-sm text-gold uppercase tracking-wider">${ruleTip('roller', 'Interactive Dice Roller')}</h2>
          <div class="grid grid-cols-3 gap-2">
            <div>
              <label class="block text-[10px] uppercase text-slate-400 mb-1">Attribute 1</label>
              <select onchange="setRollerField('a1', this.value)" class="w-full bg-obsidian-900 border border-slate-600 rounded-lg px-2 py-1.5 text-xs text-white">
                ${['DEX','INS','MIG','WLP'].map(a => `<option value="${a}" ${getState().roller.a1===a?'selected':''}>${ATTRIBUTE_LABELS[a.toLowerCase()]} — d${st.cur[a.toLowerCase()]}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-[10px] uppercase text-slate-400 mb-1">Attribute 2</label>
              <select onchange="setRollerField('a2', this.value)" class="w-full bg-obsidian-900 border border-slate-600 rounded-lg px-2 py-1.5 text-xs text-white">
                ${['DEX','INS','MIG','WLP'].map(a => `<option value="${a}" ${getState().roller.a2===a?'selected':''}>${ATTRIBUTE_LABELS[a.toLowerCase()]} — d${st.cur[a.toLowerCase()]}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-[10px] uppercase text-slate-400 mb-1">Flat Modifier</label>
              <input type="number" value="${getState().roller.mod}" onchange="setRollerField('mod', Number(this.value) || 0)" class="w-full bg-obsidian-900 border border-slate-600 rounded-lg px-2 py-1.5 text-xs text-white text-center" />
            </div>
          </div>
          <button onclick="rollAttributeCheck()" class="w-full py-2.5 rounded-lg bg-gradient-to-r from-gold to-gold-dark hover:from-gold-light hover:to-gold text-obsidian-950 font-display font-bold text-sm shadow transition">
            Roll Attribute Check
          </button>

          ${renderLastRollBox(hero)}
        </section>

        <!-- ACTIVE ATTACKS & QUICK SPELLS -->
        <section class="panel rounded-xl p-4 sm:p-5 space-y-3">
          <h2 class="font-display font-bold text-sm text-gold uppercase tracking-wider">Active Attacks & Spells</h2>
          ${activeW ? `
            <div class="subpanel rounded-lg p-3 flex flex-wrap items-center justify-between gap-2">
              <div>
                <div class="text-xs font-bold text-white flex items-center gap-1.5">
                  <span>${esc(hero.equipment.mainHand.name)}</span>
                  ${hero.equipment.mainHand.isTransforming ? `<span class="px-1.5 py-0.5 rounded bg-arcane/20 text-arcane text-[10px]">Form ${(hero.equipment.mainHand.activeForm||0)+1}</span>` : ''}
                </div>
                <div class="text-[11px] text-slate-400">Accuracy [${activeW.acc[0]}+${activeW.acc[1]}]${activeW.accMod?(activeW.accMod>0?'+'+activeW.accMod:activeW.accMod):''} • Damage [High Roll (HR) + ${activeW.dmg}] ${activeW.dmgType}</div>
              </div>
              <div class="flex gap-1.5">
                ${hero.equipment.mainHand.isTransforming ? `<button onclick="toggleWeaponForm()" class="px-2.5 py-1.5 rounded-lg bg-arcane/20 hover:bg-arcane/35 border border-arcane/50 text-arcane text-xs font-semibold">Switch Form</button>` : ''}
                <button onclick="rollWeaponAttack()" class="px-3 py-1.5 rounded-lg bg-crimsonFu hover:bg-rose-500 text-white text-xs font-bold shadow">Attack</button>
              </div>
            </div>
          ` : `<div class="text-xs text-slate-500 italic">No weapon equipped.</div>`}

          ${knownSpells.length > 0 ? `
            <div class="space-y-1.5 pt-1">
              ${knownSpells.slice(0, 5).map(sp => {
                const isCust = !SPELLS_DB.some(s => s.id === sp.id);
                return `
                  <div class="flex items-center justify-between bg-obsidian-950/70 px-2.5 py-1.5 rounded-lg border border-slate-800 text-xs">
                    <div>
                      <span class="font-bold text-white">${esc(sp.name)}</span>
                      ${sp.off ? '<span class="text-gold ml-1">⚡</span>' : ''}
                      <span class="text-[10px] text-arcane ml-1">${sp.mp}${sp.perTarget?'×T':''} MP</span>
                    </div>
                    <button onclick="castSpell('${sp.id}', ${isCust}, 1)" class="px-2.5 py-1 rounded bg-arcane/20 hover:bg-arcane/35 border border-arcane/40 text-arcane font-bold text-[11px]">Cast</button>
                  </div>
                `;
              }).join('')}
            </div>
          ` : ''}
        </section>

        <!-- SESSION ROLL LOG -->
        <section class="panel rounded-xl p-4 space-y-2">
          <div class="flex items-center justify-between">
            <h2 class="font-display font-bold text-xs text-gold uppercase tracking-wider">Session Roll Log</h2>
            <button onclick="clearRollLog()" class="text-[10px] text-slate-400 hover:text-white">Clear</button>
          </div>
          <div class="max-h-44 overflow-y-auto space-y-1.5 text-xs pr-1">
            ${getState().rollLog.length === 0 ? `<div class="text-slate-500 italic text-[11px]">No rolls yet this session.</div>` :
              getState().rollLog.map(l => `<div class="bg-obsidian-950/70 px-2.5 py-1.5 rounded border border-slate-800/80 text-slate-300">${l}</div>`).join('')
            }
          </div>
        </section>
      </div>
    </div>
  `;
}

export function renderLastRollBox(hero) {
  const r = getState().lastRoll;
  if (!r) return `<div class="p-3 rounded-lg bg-obsidian-950/60 border border-slate-800 text-center text-xs text-slate-500">Roll a Check, Weapon Attack, or Offensive Spell.</div>`;
  const hr = Math.max(r.d1, r.d2);
  const total = r.d1 + r.d2 + r.mod + (r.bondBonus || 0);
  const isFumble = r.d1 === 1 && r.d2 === 1;
  const isCrit = r.d1 === r.d2 && r.d1 >= 6;
  const dmg = r.dmgBonus != null ? hr + r.dmgBonus : null;

  return `
    <div class="p-3.5 rounded-xl bg-obsidian-950/90 border ${isCrit ? 'border-gold' : isFumble ? 'border-crimsonFu' : 'border-arcane/40'} space-y-2.5">
      <div class="flex items-center justify-between">
        <span class="text-xs font-bold text-arcane uppercase">${esc(r.label)}</span>
        ${isCrit ? `<span class="px-2 py-0.5 rounded bg-gold text-obsidian-950 text-[10px] font-extrabold">CRITICAL! OPPORTUNITY!</span>` : ''}
        ${isFumble ? `<span class="px-2 py-0.5 rounded bg-crimsonFu text-white text-[10px] font-extrabold">FUMBLE!</span>` : ''}
      </div>
      <div class="flex items-center justify-around">
        <div class="text-center"><div class="text-[10px] text-slate-400">${r.a1} (d${r.s1})</div><div class="w-10 h-10 rounded-lg bg-obsidian-800 border border-gold/40 flex items-center justify-center text-lg font-display font-bold text-white mx-auto">${r.d1}</div></div>
        <span class="text-slate-500 font-bold">+</span>
        <div class="text-center"><div class="text-[10px] text-slate-400">${r.a2} (d${r.s2})</div><div class="w-10 h-10 rounded-lg bg-obsidian-800 border border-gold/40 flex items-center justify-center text-lg font-display font-bold text-white mx-auto">${r.d2}</div></div>
        <span class="text-slate-500 font-bold">=</span>
        <div class="text-center"><div class="text-[10px] text-slate-400">Total${r.mod?` (${r.mod>0?'+'+r.mod:r.mod})`:''}${r.bondBonus?` (+${r.bondBonus}B)`:''}</div><div class="text-2xl font-display font-extrabold text-gold-light">${total}</div></div>
      </div>
      <div class="flex items-center justify-between text-xs bg-obsidian-900 rounded px-2.5 py-1.5 border border-slate-800">
        <span>${ruleTip('hr', 'High Roll (HR)')}: <strong class="text-white">${hr}</strong></span>
        ${dmg !== null ? `<span>Damage: <strong class="text-rose-400">${dmg} ${esc(r.dmgType)}</strong></span>` : ''}
      </div>
      ${isFumble && !r.fumbleClaimed ? `
        <button onclick="claimFumbleFp()" class="w-full py-1.5 rounded bg-crimsonFu/25 hover:bg-crimsonFu/40 border border-crimsonFu text-rose-200 text-xs font-bold">+1 Fabula Point (Fumble)</button>
      ` : ''}
      ${!isFumble ? `
        <div class="pt-2 border-t border-slate-800 space-y-1.5">
          <div class="grid grid-cols-3 gap-1.5 text-[11px]">
            <button onclick="rerollCheck('d1')" class="py-1 rounded bg-obsidian-800 hover:bg-gold/20 border border-slate-700">Reroll Die 1 (1 FP)</button>
            <button onclick="rerollCheck('d2')" class="py-1 rounded bg-obsidian-800 hover:bg-gold/20 border border-slate-700">Reroll Die 2 (1 FP)</button>
            <button onclick="rerollCheck('both')" class="py-1 rounded bg-obsidian-800 hover:bg-gold/20 border border-slate-700">Reroll Both (1 FP)</button>
          </div>
          ${hero.bonds.length > 0 && !r.bondBonus ? `
            <div class="flex flex-wrap gap-1">
              ${hero.bonds.map(b => {
                const s = getBondStrength(b);
                return s > 0 ? `<button onclick="invokeBondOnRoll('${b.id}')" class="px-2 py-1 rounded bg-arcane/15 hover:bg-arcane/30 border border-arcane/40 text-arcane text-[10px] font-semibold">Invoke ${esc(b.target)} (+${s}, 1 FP)</button>` : '';
              }).join('')}
            </div>
          ` : ''}
        </div>
      ` : ''}
    </div>
  `;
}
