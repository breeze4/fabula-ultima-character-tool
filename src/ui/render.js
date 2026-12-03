import { computeStats } from '../engine.js';
import { getHero, getState, saveState } from '../state.js';
import { renderClassesTab } from './tabs/classesTab.js';
import { renderGearTab } from './tabs/gearTab.js';
import { renderGrimoireTab } from './tabs/grimoireTab.js';
import { renderOverviewTab } from './tabs/overviewTab.js';
import { renderPartyTab } from './tabs/partyTab.js';
import { renderZeroTab } from './tabs/zeroTab.js';
import { ruleInfoIcon, ruleTip } from './tooltip.js';
import { esc } from './utils.js';

const TAB_RENDERERS = {
  overview: renderOverviewTab,
  classes: renderClassesTab,
  gear: renderGearTab,
  grimoire: renderGrimoireTab,
  zero: renderZeroTab,
  party: () => renderPartyTab(),
};

export function switchTab(tab) {
  getState().activeTab = tab;
  saveState();
  render();
}

export function initHeroSwitcher() {
  document.getElementById('hero-switcher').addEventListener('change', event => {
    const state = getState();
    state.activeHeroId = event.target.value;
    state.lastRoll = null;
    saveState();
    render();
  });
}

function renderVitalStrip(hero, st) {
  const hpPct = Math.max(0, Math.min(100, Math.round((hero.hp / Math.max(1, st.maxHp)) * 100)));
  const mpPct = Math.max(0, Math.min(100, Math.round((hero.mp / Math.max(1, st.maxMp)) * 100)));
  const crisisPct = Math.round((st.crisis / Math.max(1, st.maxHp)) * 100);

  return `
    <div class="max-w-7xl mx-auto px-3 sm:px-5 py-2.5 grid grid-cols-1 lg:grid-cols-12 gap-2.5 items-stretch text-xs">
      <!-- HP -->
      <div class="lg:col-span-5 bg-obsidian-950/80 rounded-lg px-3 py-2 border ${st.inCrisis ? 'border-crimsonFu crisis-glow' : 'border-slate-700/80'}">
        <div class="flex items-center justify-between gap-2 mb-1.5">
          <span class="font-bold text-emerald-400 text-xs sm:text-sm inline-flex items-center gap-1.5">${ruleTip('hp', 'Hit Points (HP)')} <span class="text-white">${hero.hp}/${st.maxHp}</span></span>
          <span class="text-[11px] text-rose-400 font-medium shrink-0">${ruleTip('crisis', `Crisis ≤${st.crisis}`)}</span>
        </div>
        <div class="relative h-2 bg-obsidian-800 rounded-full overflow-hidden">
          <div class="h-full transition-all duration-300 ${st.inCrisis ? 'bg-crimsonFu' : 'bg-emeraldFu'}" style="width:${hpPct}%"></div>
          <div class="absolute top-0 bottom-0 w-0.5 bg-gold" style="left:${crisisPct}%" title="Crisis Threshold"></div>
        </div>
        <div class="grid grid-cols-6 gap-1.5 mt-2">
          ${[-10, -5, -1, 1, 5, 10]
            .map(
              v =>
                `<button onclick="adjVital('hp',${v})" class="min-h-[38px] sm:min-h-[34px] px-1.5 py-1.5 rounded-md bg-obsidian-800 hover:bg-obsidian-600 active:scale-95 border border-slate-700/80 ${v < 0 ? 'text-rose-200 hover:border-crimsonFu/60' : 'text-emerald-200 hover:border-emeraldFu/60'} text-xs sm:text-[13px] font-bold transition touch-manipulation">${v > 0 ? '+' + v : v}</button>`
            )
            .join('')}
        </div>
      </div>

      <!-- MP -->
      <div class="lg:col-span-3 bg-obsidian-950/80 rounded-lg px-3 py-2 border border-slate-700/80">
        <div class="flex items-center justify-between mb-1.5">
          <span class="font-bold text-arcane text-xs sm:text-sm inline-flex items-center gap-1.5">${ruleTip('mp', 'Mind Points (MP)')} <span class="text-white">${hero.mp}/${st.maxMp}</span></span>
        </div>
        <div class="h-2 bg-obsidian-800 rounded-full overflow-hidden">
          <div class="h-full bg-arcane transition-all duration-300" style="width:${mpPct}%"></div>
        </div>
        <div class="grid grid-cols-4 gap-1.5 mt-2">
          ${[-10, -5, 5, 10]
            .map(
              v =>
                `<button onclick="adjVital('mp',${v})" class="min-h-[38px] sm:min-h-[34px] px-1.5 py-1.5 rounded-md bg-obsidian-800 hover:bg-obsidian-600 active:scale-95 border border-slate-700/80 ${v < 0 ? 'text-slate-200' : 'text-arcane'} text-xs sm:text-[13px] font-bold transition touch-manipulation">${v > 0 ? '+' + v : v}</button>`
            )
            .join('')}
        </div>
      </div>

      <!-- IP, FP, ZENIT, XP -->
      <div class="lg:col-span-4 grid grid-cols-2 gap-1.5">
        <button onclick="openIpModal()" class="flex items-center justify-between gap-1.5 bg-obsidian-950/80 hover:bg-obsidian-800 border border-slate-700 rounded-lg px-2.5 py-1.5 transition touch-manipulation text-left" title="Spend or Recharge Inventory Points">
          <span class="text-gold font-bold leading-tight inline-flex items-center gap-1">Inventory Points (IP) ${ruleInfoIcon('ip', 'Inventory Points rules')}</span>
          <span class="font-bold text-white shrink-0">${hero.ip}/${st.maxIp}</span>
        </button>

        <div class="flex items-center justify-between gap-1 bg-obsidian-950/80 border border-gold/40 rounded-lg px-2 py-1">
          <span class="text-gold font-bold leading-tight">${ruleTip('fp', 'Fabula Points (FP)')}</span>
          <div class="flex items-center gap-1 shrink-0">
            <button onclick="adjFp(-1, 'Spent Fabula Point')" class="w-7 h-7 rounded-md bg-obsidian-800 hover:bg-obsidian-600 active:scale-95 text-sm font-bold transition touch-manipulation">-</button>
            <span class="font-display font-bold text-gold-light text-sm px-0.5">${hero.fp}</span>
            <button onclick="adjFp(1, 'Gained Fabula Point')" class="w-7 h-7 rounded-md bg-obsidian-800 hover:bg-obsidian-600 active:scale-95 text-sm font-bold transition touch-manipulation">+</button>
          </div>
        </div>

        <div class="flex items-center justify-between gap-1 bg-obsidian-950/80 border border-slate-700 rounded-lg px-2.5 py-1.5">
          <span class="text-amber-300 font-bold">${ruleTip('zenit', 'Zenit (z)')}</span>
          <input type="number" value="${hero.zenit}" onchange="setHeroField('zenit', Math.max(0, Number(this.value)||0))" class="w-16 bg-transparent text-white font-bold text-right focus:outline-none" />
        </div>

        <button onclick="openXpModal()" class="flex items-center justify-between gap-1.5 px-2.5 py-1.5 rounded-lg ${hero.xp >= 10 ? 'bg-gold text-obsidian-950 font-extrabold animate-pulse' : 'bg-obsidian-800 border border-slate-700 text-arcane font-bold'} transition touch-manipulation text-left">
          <span class="leading-tight inline-flex items-center gap-1">Experience (XP) ${ruleInfoIcon('xp', 'Experience Points rules')}</span>
          <span class="shrink-0">${hero.xp}/10</span>
        </button>
      </div>
    </div>
  `;
}

export function render() {
  const state = getState();
  const hero = getHero();
  const st = computeStats(hero);

  hero.hp = Math.max(0, Math.min(st.maxHp, hero.hp));
  hero.mp = Math.max(0, Math.min(st.maxMp, hero.mp));
  hero.ip = Math.max(0, Math.min(st.maxIp, hero.ip));

  const switcher = document.getElementById('hero-switcher');
  switcher.innerHTML = state.heroes
    .map(h => {
      const heroStats = computeStats(h);
      const selected = h.id === hero.id ? 'selected' : '';
      return `<option value="${h.id}" ${selected} class="bg-obsidian-900">${esc(h.name)} (Lv ${heroStats.level})</option>`;
    })
    .join('');

  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.tab === state.activeTab);
  });

  document.getElementById('crisis-banner').classList.toggle('hidden', !st.inCrisis);
  document.getElementById('vital-strip').innerHTML = renderVitalStrip(hero, st);

  const renderer = TAB_RENDERERS[state.activeTab] || renderOverviewTab;
  document.getElementById('app-content').innerHTML = renderer(hero, st);

  document.querySelectorAll('textarea[data-autosize]').forEach(el => {
    el.style.height = 'auto';
    el.style.height = `${el.scrollHeight}px`;
  });
}
