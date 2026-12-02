import { computeStats, getActiveForm, getBondStrength } from '../engine.js';
import { getHero, getState, saveState } from '../state.js';
import { render } from '../ui/render.js';
import { esc, toast } from '../ui/utils.js';
import { adjFp } from './hero.js';

export function rollDie(sides) {
  return Math.floor(Math.random() * sides) + 1;
}

export function pushLog(html) {
  const { rollLog } = getState();
  rollLog.unshift(html);
  if (rollLog.length > 30) rollLog.pop();
}

export function setRollerField(field, value) {
  getState().roller[field] = value;
  saveState();
}

export function clearRollLog() {
  getState().rollLog = [];
  saveState();
  render();
}

export function performRoll(label, a1, a2, mod, dmgBonus = null, dmgType = 'physical') {
  const hero = getHero();
  const stats = computeStats(hero);
  const s1 = stats.cur[a1.toLowerCase()];
  const s2 = stats.cur[a2.toLowerCase()];
  const d1 = rollDie(s1);
  const d2 = rollDie(s2);

  getState().lastRoll = {
    label,
    a1,
    a2,
    s1,
    s2,
    d1,
    d2,
    mod,
    dmgBonus,
    dmgType,
    bondBonus: 0,
    fumbleClaimed: false,
  };

  const total = d1 + d2 + mod;
  const highRoll = Math.max(d1, d2);
  const modText = mod ? (mod > 0 ? `+${mod}` : `${mod}`) : '';
  const dmgText =
    dmgBonus != null
      ? ` • <span class="text-rose-400">${highRoll + dmgBonus} ${esc(dmgType)}</span>`
      : '';
  const tag =
    d1 === 1 && d2 === 1
      ? ' <span class="text-crimsonFu font-bold">[FUMBLE]</span>'
      : d1 === d2 && d1 >= 6
        ? ' <span class="text-gold font-bold">[CRIT!]</span>'
        : '';

  pushLog(
    `<strong>${esc(hero.name)}</strong> — ${esc(label)}: ${d1}+${d2}${modText} = <strong class="text-gold-light">${total}</strong> (HR ${highRoll})${dmgText}${tag}`
  );
  saveState();
  render();
}

export function rollAttributeCheck() {
  const { a1, a2, mod } = getState().roller;
  performRoll(`Check [${a1}+${a2}]`, a1, a2, mod);
}

export function rollWeaponAttack() {
  const hero = getHero();
  const weapon = getActiveForm(hero.equipment.mainHand);
  if (!weapon) return;
  performRoll(
    `Attack: ${hero.equipment.mainHand.name}`,
    weapon.acc[0],
    weapon.acc[1],
    weapon.accMod || 0,
    weapon.dmg,
    weapon.dmgType
  );
}

export function toggleWeaponForm() {
  const weapon = getHero().equipment.mainHand;
  if (!weapon || !weapon.isTransforming) return;
  weapon.activeForm = weapon.activeForm ? 0 : 1;
  toast(`Switched ${weapon.name} to Form ${weapon.activeForm + 1}!`, 'info');
  saveState();
  render();
}

export function claimFumbleFp() {
  const { lastRoll } = getState();
  if (!lastRoll || lastRoll.fumbleClaimed) return;
  lastRoll.fumbleClaimed = true;
  adjFp(1, 'Fumble');
}

export function rerollCheck(which) {
  const hero = getHero();
  const { lastRoll } = getState();
  if (!lastRoll || hero.fp < 1) {
    return toast('Need 1 Fabula Point to reroll!', 'danger');
  }
  hero.fp -= 1;
  if (which === 'd1' || which === 'both') lastRoll.d1 = rollDie(lastRoll.s1);
  if (which === 'd2' || which === 'both') lastRoll.d2 = rollDie(lastRoll.s2);
  toast(`Invoked Trait (-1 FP) to reroll ${which}!`, 'gold');
  saveState();
  render();
}

export function invokeBondOnRoll(bondId) {
  const hero = getHero();
  const { lastRoll } = getState();
  if (!lastRoll || hero.fp < 1) {
    return toast('Need 1 Fabula Point!', 'danger');
  }
  const bond = hero.bonds.find(b => b.id === bondId);
  if (!bond) return;

  hero.fp -= 1;
  lastRoll.bondBonus = getBondStrength(bond);
  toast(`Invoked Bond with ${bond.target} (+${lastRoll.bondBonus}, -1 FP)!`, 'gold');
  saveState();
  render();
}
