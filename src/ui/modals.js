import { BASIC_ARMOR, BASIC_WEAPONS, ELEMENTS } from '../data/equipment.js';
import { createCorranVale } from '../data/presets.js';
import { computeStats } from '../engine.js';
import { getHero, getState, saveState } from '../state.js';
import { render } from './render.js';
import { closeModal, esc, openModal, toast } from './utils.js';

export function openIpModal() {
  const hero = getHero();
  const stats = computeStats(hero);
  openModal(`
    <div class="space-y-3">
      <div class="flex justify-between items-center">
        <h3 class="font-display font-bold text-base text-gold-light">Inventory Points (IP) — ${hero.ip}/${stats.maxIp}</h3>
        <button onclick="closeModal()" class="text-slate-400">✕</button>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
        <button onclick="spendIp('Remedy',3,'hp',50)" class="p-2.5 rounded-lg bg-obsidian-800 hover:bg-emeraldFu/20 border border-slate-700 text-left"><div class="font-bold text-emerald-300">Remedy (3 IP)</div><div class="text-slate-400">+50 HP</div></button>
        <button onclick="spendIp('Elixir',3,'mp',50)" class="p-2.5 rounded-lg bg-obsidian-800 hover:bg-arcane/20 border border-slate-700 text-left"><div class="font-bold text-arcane">Elixir (3 IP)</div><div class="text-slate-400">+50 MP</div></button>
        <button onclick="spendIp('Tonic',2,'tonic',0)" class="p-2.5 rounded-lg bg-obsidian-800 hover:bg-gold/20 border border-slate-700 text-left"><div class="font-bold text-gold-light">Tonic (2 IP)</div><div class="text-slate-400">Cure all statuses</div></button>
        <button onclick="spendIp('Elemental Shard',2,'shard',10)" class="p-2.5 rounded-lg bg-obsidian-800 hover:bg-crimsonFu/20 border border-slate-700 text-left"><div class="font-bold text-rose-300">Elemental Shard (2 IP)</div><div class="text-slate-400">10 elemental dmg</div></button>
        <button onclick="spendIp('Magic Tent',4,'tent',0)" class="sm:col-span-2 p-2.5 rounded-lg bg-obsidian-800 hover:bg-indigo-500/20 border border-slate-700 text-left"><div class="font-bold text-indigo-300">Magic Tent (4 IP)</div><div class="text-slate-400">Wilderness Rest (Full HP/MP &amp; clear statuses)</div></button>
      </div>
      <div class="pt-2 border-t border-slate-700 flex justify-between items-center">
        <span class="text-xs text-amber-300">Zenit: ${hero.zenit}z</span>
        <button onclick="rechargeIp()" class="px-3 py-1.5 rounded-lg bg-amber-500/20 hover:bg-amber-500/35 border border-amber-500/40 text-amber-200 text-xs font-bold">Recharge Full IP (10z/IP)</button>
      </div>
    </div>
  `);
}

export function spendIp(name, cost, type, amount) {
  const hero = getHero();
  const stats = computeStats(hero);
  if (hero.ip < cost) return toast('Not enough IP!', 'danger');

  hero.ip -= cost;
  if (type === 'hp') hero.hp = Math.min(stats.maxHp, hero.hp + amount);
  if (type === 'mp') hero.mp = Math.min(stats.maxMp, hero.mp + amount);
  if (type === 'tonic') hero.statuses = [];
  if (type === 'tent') {
    hero.hp = stats.maxHp;
    hero.mp = stats.maxMp;
    hero.statuses = [];
  }

  toast(`Used ${name} (-${cost} IP)!`, 'success');
  saveState();
  closeModal();
  render();
}

export function rechargeIp() {
  const hero = getHero();
  const stats = computeStats(hero);
  const missing = stats.maxIp - hero.ip;
  if (missing <= 0) return toast('IP is already full!', 'info');

  const cost = missing * 10;
  if (hero.zenit < cost) {
    return toast(`Need ${cost}z to recharge ${missing} IP!`, 'danger');
  }

  hero.zenit -= cost;
  hero.ip = stats.maxIp;
  toast(`Recharged ${missing} IP (-${cost}z)!`, 'success');
  saveState();
  closeModal();
  render();
}

export function openXpModal() {
  const hero = getHero();
  openModal(`
    <div class="space-y-3 text-xs">
      <div class="flex justify-between items-center">
        <h3 class="font-display font-bold text-base text-gold-light">Experience Points (XP) &amp; Session Calculator</h3>
        <button onclick="closeModal()" class="text-slate-400">✕</button>
      </div>
      <div class="subpanel rounded-lg p-3 space-y-2">
        <div class="font-bold text-arcane">Session XP Formula: 5 + Ultima Points Spent + floor(Party Fabula Points Spent / Party Size)</div>
        <div class="grid grid-cols-2 gap-2">
          <label>Ultima Points Spent <input id="xp-ult" type="number" value="0" class="w-full bg-obsidian-900 border border-slate-600 rounded px-2 py-1 mt-1 text-white" /></label>
          <label>Party Fabula Points (FP) Spent <input id="xp-fp" type="number" value="0" class="w-full bg-obsidian-900 border border-slate-600 rounded px-2 py-1 mt-1 text-white" /></label>
        </div>
        <button onclick="awardSessionXp()" class="w-full py-1.5 rounded bg-arcane/20 hover:bg-arcane/35 border border-arcane/50 text-arcane font-bold">Award Session XP to All Heroes</button>
      </div>
      <div class="flex items-center justify-between pt-2 border-t border-slate-700">
        <span>${esc(hero.name)} XP: <strong class="text-gold-light">${hero.xp} / 10</strong></span>
        <button onclick="levelUpHero()" ${hero.xp < 10 ? 'disabled' : ''} class="px-3 py-1.5 rounded bg-gold text-obsidian-950 font-bold disabled:opacity-40">Spend 10 XP → Level Up</button>
      </div>
    </div>
  `);
}

export function awardSessionXp() {
  const ult = Number(document.getElementById('xp-ult').value) || 0;
  const fp = Number(document.getElementById('xp-fp').value) || 0;
  const { heroes } = getState();
  const gained = 5 + ult + Math.floor(fp / Math.max(1, heroes.length));

  heroes.forEach(hero => {
    hero.xp += gained;
  });
  toast(`Awarded +${gained} XP to all party members!`, 'gold');
  saveState();
  closeModal();
  render();
}

export function levelUpHero() {
  const hero = getHero();
  if (hero.xp < 10) return;
  hero.xp -= 10;
  toast(`${hero.name} Leveled Up! Add 1 Class Skill Level in Tab 2.`, 'gold');
  getState().activeTab = 'classes';
  saveState();
  closeModal();
  render();
}

export function openNewHeroModal() {
  openModal(`
    <div class="space-y-3 text-xs">
      <div class="flex justify-between items-center">
        <h3 class="font-display font-bold text-base text-gold-light">Create New Hero</h3>
        <button onclick="closeModal()" class="text-slate-400">✕</button>
      </div>
      <input id="nh-name" type="text" placeholder="Hero Name" class="w-full bg-obsidian-900 border border-slate-600 rounded-lg px-2.5 py-1.5 text-white" />
      <input id="nh-id" type="text" placeholder="Identity (e.g. Wandering Blade)" class="w-full bg-obsidian-900 border border-slate-600 rounded-lg px-2.5 py-1.5 text-white" />
      <div class="grid grid-cols-2 gap-2">
        <input id="nh-theme" type="text" placeholder="Theme (e.g. Hope)" class="bg-obsidian-900 border border-slate-600 rounded-lg px-2.5 py-1.5 text-white" />
        <input id="nh-origin" type="text" placeholder="Origin" class="bg-obsidian-900 border border-slate-600 rounded-lg px-2.5 py-1.5 text-white" />
      </div>
      <button onclick="createNewHero()" class="w-full py-2 rounded-lg bg-gold text-obsidian-950 font-bold">Create Hero</button>
    </div>
  `);
}

export function createNewHero() {
  const name = document.getElementById('nh-name').value.trim() || 'New Hero';
  const id = `hero-${Date.now()}`;
  const starterWeapon = BASIC_WEAPONS.find(w => w.id === 'bronze_sword');
  const starterArmor = BASIC_ARMOR.find(a => a.id === 'travel_garb');

  const newHero = {
    ...createCorranVale(),
    id,
    name,
    pronouns: '',
    identity: document.getElementById('nh-id').value.trim() || 'Adventurer',
    theme: document.getElementById('nh-theme').value.trim() || 'Hope',
    origin: document.getElementById('nh-origin').value.trim() || 'Unknown Lands',
    attributes: { dex: 8, ins: 8, mig: 8, wlp: 8 },
    classes: [{ id: 'weaponmaster', skills: { melee_mastery: 1 } }],
    spells: [],
    customSpells: [],
    bonds: [],
    backpack: [],
    equipment: {
      mainHand: { ...starterWeapon },
      offHand: null,
      armor: { ...starterArmor },
      accessory: null,
    },
    hp: 46,
    mp: 41,
    ip: 6,
    fp: 3,
    zenit: 200,
    xp: 0,
  };

  const state = getState();
  state.heroes.push(newHero);
  state.activeHeroId = id;
  saveState();
  closeModal();
  render();
  toast(`Created ${name}!`, 'success');
}

export function openCustomSpellModal() {
  openModal(`
    <div class="space-y-2.5 text-xs">
      <div class="flex justify-between items-center">
        <h3 class="font-display font-bold text-base text-gold-light">Add Custom / Mimicked Spell</h3>
        <button onclick="closeModal()" class="text-slate-400">✕</button>
      </div>
      <input id="cs-name" type="text" placeholder="Spell Name" class="w-full bg-obsidian-900 border border-slate-600 rounded px-2.5 py-1.5 text-white" />
      <div class="grid grid-cols-3 gap-2">
        <input id="cs-mp" type="number" value="10" placeholder="MP" class="bg-obsidian-900 border border-slate-600 rounded px-2 py-1.5 text-white" />
        <input id="cs-dmg" type="number" value="15" placeholder="Dmg Bonus" class="bg-obsidian-900 border border-slate-600 rounded px-2 py-1.5 text-white" />
        <select id="cs-type" class="bg-obsidian-900 border border-slate-600 rounded px-2 py-1.5 text-white">${ELEMENTS.map(e => `<option value="${e}">${e}</option>`).join('')}</select>
      </div>
      <label class="flex items-center gap-2"><input id="cs-off" type="checkbox" checked class="accent-gold" /> Offensive Spell (Rolls [INS+WLP])</label>
      <textarea id="cs-desc" rows="2" placeholder="Description" class="w-full bg-obsidian-900 border border-slate-600 rounded p-2 text-white"></textarea>
      <button onclick="saveCustomSpell()" class="w-full py-2 rounded-lg bg-arcane text-obsidian-950 font-bold">Add to Grimoire</button>
    </div>
  `);
}

export function saveCustomSpell() {
  const name = document.getElementById('cs-name').value.trim() || 'Mimicked Spell';
  getHero().customSpells.push({
    id: `cs-${Date.now()}`,
    name,
    cls: 'Chimerist',
    mp: Number(document.getElementById('cs-mp').value) || 10,
    perTarget: false,
    maxT: 1,
    dur: 'Instantaneous',
    off: document.getElementById('cs-off').checked,
    dmg: Number(document.getElementById('cs-dmg').value) || 15,
    dmgType: document.getElementById('cs-type').value,
    desc: document.getElementById('cs-desc').value.trim() || 'Custom spell.',
  });
  saveState();
  closeModal();
  render();
}

export function openNewClockModal() {
  openModal(`
    <div class="space-y-3 text-xs">
      <div class="flex justify-between items-center">
        <h3 class="font-display font-bold text-base text-gold-light">New Campaign Clock</h3>
        <button onclick="closeModal()" class="text-slate-400">✕</button>
      </div>
      <input id="nc-name" type="text" placeholder="Clock Name" class="w-full bg-obsidian-900 border border-slate-600 rounded px-2.5 py-1.5 text-white" />
      <div class="grid grid-cols-2 gap-2">
        <select id="nc-sec" class="bg-obsidian-900 border border-slate-600 rounded px-2 py-1.5 text-white">
          ${[4, 6, 8, 10, 12].map(n => `<option value="${n}">${n} Sections</option>`).join('')}
        </select>
        <select id="nc-cat" class="bg-obsidian-900 border border-slate-600 rounded px-2 py-1.5 text-white">
          <option value="Objective">Objective</option>
          <option value="Threat">Threat</option>
          <option value="Ritual">Ritual</option>
        </select>
      </div>
      <button onclick="createClock()" class="w-full py-2 rounded-lg bg-gold text-obsidian-950 font-bold">Create Clock</button>
    </div>
  `);
}

export function createClock() {
  getState().clocks.push({
    id: `clk-${Date.now()}`,
    name: document.getElementById('nc-name').value.trim() || 'New Clock',
    sections: Number(document.getElementById('nc-sec').value) || 6,
    filled: 0,
    category: document.getElementById('nc-cat').value,
  });
  saveState();
  closeModal();
  render();
}

export function openMiscModal() {
  const misc = getHero().misc;
  openModal(`
    <div class="space-y-3 text-xs">
      <div class="flex justify-between items-center">
        <h3 class="font-display font-bold text-base text-gold-light">Manual Stat Bonuses / Overrides</h3>
        <button onclick="closeModal()" class="text-slate-400">✕</button>
      </div>
      <div class="grid grid-cols-2 sm:grid-cols-3 gap-2">
        ${[
          ['hp', 'Hit Points (HP)'],
          ['mp', 'Mind Points (MP)'],
          ['ip', 'Inventory Points (IP)'],
          ['def', 'Defense (DEF)'],
          ['mdef', 'Magic Defense (M.DEF)'],
          ['init', 'Initiative (INIT)'],
        ]
          .map(
            ([key, label]) => `
          <label class="text-[11px] text-slate-300">${label}
            <input id="misc-${key}" type="number" value="${misc[key] || 0}" class="w-full bg-obsidian-900 border border-slate-600 rounded px-2 py-1 mt-1 text-white" />
          </label>
        `
          )
          .join('')}
      </div>
      <button onclick="saveMisc()" class="w-full py-2 rounded-lg bg-gold text-obsidian-950 font-bold">Save Bonuses</button>
    </div>
  `);
}

export function saveMisc() {
  const misc = getHero().misc;
  ['hp', 'mp', 'ip', 'def', 'mdef', 'init'].forEach(key => {
    misc[key] = Number(document.getElementById(`misc-${key}`).value) || 0;
  });
  saveState();
  closeModal();
  render();
}

export function openResetModal() {
  openModal(`
    <div class="space-y-3 text-xs">
      <h3 class="font-display font-bold text-base text-rose-300">Reset Companion to Defaults?</h3>
      <p class="text-slate-300">This restores Corran Vale, Seraphina Vance, and default clocks, erasing unsaved local changes.</p>
      <div class="flex justify-end gap-2">
        <button onclick="closeModal()" class="px-3 py-1.5 rounded bg-obsidian-800 text-slate-300">Cancel</button>
        <button onclick="resetToDefaults()" class="px-3 py-1.5 rounded bg-crimsonFu text-white font-bold">Reset Now</button>
      </div>
    </div>
  `);
}
