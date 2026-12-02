import {
  BASIC_ARMOR,
  BASIC_SHIELDS,
  BASIC_WEAPONS,
  ELEMENTS,
  WEAPON_CATEGORIES,
} from '../../data/equipment.js';
import { getForgeCost, getForgeSlotCount, isPowerfulDisabled } from '../../engine.js';
import { getState } from '../../state.js';
import { esc } from '../utils.js';

export function renderGearTab(hero, st) {
  const f = getState().forge;
  const slotCount = getForgeSlotCount(f.mods);
  const forgeCost = getForgeCost(f);
  const powerfulDisabled = isPowerfulDisabled(f.cat, f.mods);

  return `
    <div class="grid grid-cols-1 lg:grid-cols-12 gap-5">
      <!-- EQUIPPED & SHOP (6 COLS) -->
      <div class="lg:col-span-6 space-y-5">
        <section class="panel rounded-xl p-4 sm:p-5 space-y-3">
          <h2 class="font-display font-bold text-base text-gold-light">Equipped Gear</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            ${[
              ['mainHand', 'Main Hand', hero.equipment.mainHand?.name || 'Empty'],
              ['offHand', 'Off-Hand', hero.equipment.offHand?.name || (hero.equipment.mainHand?.hands===2 ? 'Locked (2H)' : 'Empty')],
              ['armor', 'Armor', hero.equipment.armor?.name || 'No Armor'],
              ['accessory', 'Accessory', hero.equipment.accessory?.name || 'Empty'],
            ].map(([slot, label, val]) => `
              <div class="subpanel rounded-lg p-2.5 flex items-center justify-between">
                <div><div class="text-[10px] uppercase text-gold font-bold">${label}</div><div class="text-xs font-bold text-white">${esc(val)}</div></div>
                ${hero.equipment[slot] && hero.equipment[slot].id !== 'no_armor' ? `<button onclick="unequip('${slot}')" class="text-[11px] text-rose-400 hover:underline">Unequip</button>` : ''}
              </div>
            `).join('')}
          </div>

          <div class="pt-2 border-t border-slate-700/60">
            <h3 class="text-xs font-bold uppercase text-slate-300 mb-2">Backpack (${hero.backpack.length})</h3>
            ${hero.backpack.length === 0 ? `<div class="text-xs text-slate-500 italic">Backpack is empty.</div>` : `
              <div class="space-y-1.5">
                ${hero.backpack.map((it, i) => `
                  <div class="flex items-center justify-between bg-obsidian-950/70 px-2.5 py-1.5 rounded text-xs border border-slate-800">
                    <span class="font-semibold text-white">${esc(it.name)} <span class="text-slate-400">(${it.slotType})</span></span>
                    <div class="flex gap-2">
                      <button onclick="equipFromPack(${i})" class="text-arcane hover:underline">Equip</button>
                      <button onclick="dropFromPack(${i})" class="text-rose-400 hover:underline">Drop</button>
                    </div>
                  </div>
                `).join('')}
              </div>
            `}
          </div>
        </section>

        <!-- BASIC SHOP -->
        <section class="panel rounded-xl p-4 sm:p-5 space-y-3">
          <div class="flex items-center justify-between">
            <h2 class="font-display font-bold text-base text-gold-light">Basic Equipment Shop</h2>
            <span class="text-xs text-amber-300 font-bold">${hero.zenit}z</span>
          </div>
          <div class="max-h-72 overflow-y-auto space-y-1.5 pr-1">
            ${BASIC_WEAPONS.map(w => `
              <div class="flex items-center justify-between bg-obsidian-950/70 px-2.5 py-1.5 rounded border border-slate-800 text-xs">
                <div>
                  <span class="font-bold text-white">${w.name}</span> ${w.martial ? '<span class="text-[10px] text-rose-300 bg-crimsonFu/25 px-1 rounded">Martial</span>' : ''}
                  <div class="text-[10px] text-slate-400">${w.cat} • ${w.hands}H ${w.range} • [${w.acc[0]}+${w.acc[1]}]${w.accMod?'+'+w.accMod:''} • HR+${w.dmg}</div>
                </div>
                <button onclick="buyItem('weapon','${w.id}')" class="px-2 py-1 rounded bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 font-bold">${w.cost}z</button>
              </div>
            `).join('')}
            ${BASIC_ARMOR.filter(a => a.id !== 'no_armor').map(a => `
              <div class="flex items-center justify-between bg-obsidian-950/70 px-2.5 py-1.5 rounded border border-slate-800 text-xs">
                <div>
                  <span class="font-bold text-white">${a.name}</span> ${a.martial ? '<span class="text-[10px] text-rose-300 bg-crimsonFu/25 px-1 rounded">Martial</span>' : ''}
                  <div class="text-[10px] text-slate-400">DEF ${a.defType==='fixed'?a.defVal:'DEX+'+a.defVal} • M.DEF +${a.mdefVal} • Init ${a.init}</div>
                </div>
                <button onclick="buyItem('armor','${a.id}')" class="px-2 py-1 rounded bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 font-bold">${a.cost}z</button>
              </div>
            `).join('')}
            ${BASIC_SHIELDS.map(s => `
              <div class="flex items-center justify-between bg-obsidian-950/70 px-2.5 py-1.5 rounded border border-slate-800 text-xs">
                <div>
                  <span class="font-bold text-white">${s.name}</span> ${s.martial ? '<span class="text-[10px] text-rose-300 bg-crimsonFu/25 px-1 rounded">Martial</span>' : ''}
                  <div class="text-[10px] text-slate-400">Shield • DEF +${s.def} • M.DEF +${s.mdef}</div>
                </div>
                <button onclick="buyItem('shield','${s.id}')" class="px-2 py-1 rounded bg-amber-500/20 hover:bg-amber-500/35 text-amber-200 font-bold">${s.cost}z</button>
              </div>
            `).join('')}
          </div>
        </section>
      </div>

      <!-- HIGH FANTASY CUSTOM WEAPON FORGE (6 COLS) -->
      <div class="lg:col-span-6">
        <section class="panel rounded-xl p-4 sm:p-5 space-y-3.5">
          <div class="flex items-center justify-between">
            <div>
              <h2 class="font-display font-bold text-base text-gold-light">High Fantasy Custom Weapon Forge</h2>
              <p class="text-[11px] text-slate-400">Base: 300z, 2H, [HR+5] physical. Max 3 customization slots.</p>
            </div>
            <span class="px-2.5 py-1 rounded bg-amber-500/20 border border-amber-500/40 text-amber-200 text-xs font-bold">${forgeCost}z</span>
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <div>
              <label class="block text-[10px] uppercase text-slate-400 mb-1">Weapon Name</label>
              <input type="text" value="${esc(f.name)}" onchange="setForgeField('name', this.value)" class="w-full bg-obsidian-900 border border-slate-600 rounded-lg px-2.5 py-1.5 text-xs text-white" />
            </div>
            <div>
              <label class="block text-[10px] uppercase text-slate-400 mb-1">Category</label>
              <select onchange="setForgeField('cat', this.value, true)" class="w-full bg-obsidian-900 border border-slate-600 rounded-lg px-2.5 py-1.5 text-xs text-white">
                ${WEAPON_CATEGORIES.map(c => `<option value="${c}" ${f.cat===c?'selected':''}>${c}</option>`).join('')}
              </select>
            </div>
            <div>
              <label class="block text-[10px] uppercase text-slate-400 mb-1">Range</label>
              <select onchange="setForgeField('range', this.value)" class="w-full bg-obsidian-900 border border-slate-600 rounded-lg px-2.5 py-1.5 text-xs text-white">
                <option value="Melee" ${f.range==='Melee'?'selected':''}>Melee</option>
                <option value="Ranged" ${f.range==='Ranged'?'selected':''}>Ranged</option>
              </select>
            </div>
            <div>
              <label class="block text-[10px] uppercase text-slate-400 mb-1">Accuracy Check</label>
              <select onchange="setForgeField('acc', this.value)" class="w-full bg-obsidian-900 border border-slate-600 rounded-lg px-2.5 py-1.5 text-xs text-white">
                <option value="DEX+INS" ${f.acc==='DEX+INS'?'selected':''}>[DEX + INS]</option>
                <option value="DEX+MIG" ${f.acc==='DEX+MIG'?'selected':''}>[DEX + MIG]</option>
              </select>
            </div>
          </div>

          <div>
            <div class="flex justify-between text-[11px] mb-1.5">
              <span class="text-gold font-bold uppercase">Form I Customizations</span>
              <span class="${slotCount > 3 ? 'text-crimsonFu font-bold' : 'text-slate-300'}">Slots: ${slotCount} / 3</span>
            </div>
            <div class="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs">
              ${[
                ['accurate', 'Accurate (+2 Acc, 1 slot)', false],
                ['def_boost', 'Defense Boost (+2 DEF, shield, 1 slot)', false],
                ['elemental', 'Elemental (+2 dmg, 1 slot)', false],
                ['mdef_boost', 'Magic Def Boost (+2 M.DEF, 1 slot)', false],
                ['powerful', `Powerful (+${f.cat==='Heavy'?7:5} dmg, 1 slot)`, powerfulDisabled],
                ['quick', 'Quick (Two-weapon, 2 slots)', false],
              ].map(([id, label, dis]) => {
                const chk = f.mods.includes(id);
                return `
                  <label class="flex items-center gap-2 p-2 rounded-lg border ${chk ? 'bg-gold/15 border-gold text-gold-light' : 'bg-obsidian-900/80 border-slate-700 text-slate-300'} ${dis ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}">
                    <input type="checkbox" ${chk?'checked':''} ${dis?'disabled':''} onchange="toggleForgeMod('${id}')" class="accent-gold" />
                    <span class="text-[11px]">${label}</span>
                  </label>
                `;
              }).join('')}
            </div>
            ${f.mods.includes('elemental') ? `
              <div class="mt-2 flex items-center gap-2 text-xs">
                <span class="text-slate-400">Element:</span>
                <select onchange="setForgeField('element', this.value)" class="bg-obsidian-900 border border-slate-600 rounded px-2 py-1 text-xs text-white">
                  ${ELEMENTS.map(e => `<option value="${e}" ${f.element===e?'selected':''}>${e}</option>`).join('')}
                </select>
              </div>
            ` : ''}
          </div>

          <!-- TRANSFORMING TOGGLE -->
          <div class="pt-2 border-t border-slate-700/60 space-y-2">
            <label class="flex items-center gap-2 text-xs font-bold text-arcane cursor-pointer">
              <input type="checkbox" ${f.transforming?'checked':''} onchange="setForgeField('transforming', this.checked, true)" class="accent-arcane" />
              Transforming Weapon (+100z — Enables Form II & Combat Toggle)
            </label>
            ${f.transforming ? `
              <div class="subpanel rounded-lg p-3 grid grid-cols-2 gap-2 text-xs">
                <input type="text" value="${esc(f.form2Name)}" placeholder="Form II Name" onchange="setForgeField('form2Name', this.value)" class="col-span-2 bg-obsidian-900 border border-slate-600 rounded px-2 py-1 text-white" />
                <select onchange="setForgeField('form2Cat', this.value)" class="bg-obsidian-900 border border-slate-600 rounded px-2 py-1 text-white">
                  ${WEAPON_CATEGORIES.map(c => `<option value="${c}" ${f.form2Cat===c?'selected':''}>${c}</option>`).join('')}
                </select>
                <select onchange="setForgeField('form2Range', this.value)" class="bg-obsidian-900 border border-slate-600 rounded px-2 py-1 text-white">
                  <option value="Melee" ${f.form2Range==='Melee'?'selected':''}>Melee</option>
                  <option value="Ranged" ${f.form2Range==='Ranged'?'selected':''}>Ranged</option>
                </select>
              </div>
            ` : ''}
          </div>

          <button onclick="forgeWeapon()" ${slotCount > 3 ? 'disabled' : ''} class="w-full py-2.5 rounded-lg bg-gradient-to-r from-gold to-gold-dark hover:from-gold-light hover:to-gold text-obsidian-950 font-display font-bold text-sm shadow disabled:opacity-40 transition">
            Forge & Equip Custom Weapon (${forgeCost}z)
          </button>
        </section>
      </div>
    </div>
  `;
}
