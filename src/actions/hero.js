import { createDefaultState } from '../data/presets.js';
import { computeStats } from '../engine.js';
import { getHero, getState, saveState, setState } from '../state.js';
import { render, switchTab } from '../ui/render.js';
import { closeModal, toast } from '../ui/utils.js';

export function setHeroField(key, value) {
  getHero()[key] = value;
  saveState();
  render();
}

export function setHeroTextLive(key, value) {
  getHero()[key] = value;
  saveState();
}

export function setNested(objKey, key, value) {
  getHero()[objKey][key] = value;
  saveState();
  render();
}

export function setBaseAttr(attr, value) {
  getHero().attributes[attr] = Number(value);
  saveState();
  render();
}

export function adjVital(key, delta) {
  const hero = getHero();
  const stats = computeStats(hero);
  const max = key === 'hp' ? stats.maxHp : key === 'mp' ? stats.maxMp : stats.maxIp;
  hero[key] = Math.max(0, Math.min(max, (hero[key] || 0) + delta));
  saveState();
  render();
}

export function adjFp(delta, reason) {
  const hero = getHero();
  if (delta < 0 && hero.fp <= 0) {
    return toast('No Fabula Points left!', 'danger');
  }
  hero.fp = Math.max(0, hero.fp + delta);
  toast(`${delta > 0 ? '+' : ''}${delta} FP (${reason})`, delta > 0 ? 'gold' : 'info');
  saveState();
  render();
}

export function quickRest() {
  const hero = getHero();
  const stats = computeStats(hero);
  hero.hp = stats.maxHp;
  hero.mp = stats.maxMp;
  hero.statuses = [];
  toast(`${hero.name} rested: HP/MP restored & statuses cleared!`, 'success');
  saveState();
  render();
}

export function toggleStatus(statusId) {
  const hero = getHero();
  if (hero.statuses.includes(statusId)) {
    hero.statuses = hero.statuses.filter(id => id !== statusId);
  } else {
    hero.statuses.push(statusId);
  }
  saveState();
  render();
}

export function addBond() {
  const hero = getHero();
  if (hero.bonds.length >= 6) return;
  hero.bonds.push({
    id: `b-${Date.now()}`,
    target: 'New Bond',
    adm: false,
    inf: false,
    loy: false,
    mis: false,
    aff: false,
    hat: false,
  });
  saveState();
  render();
}

export function updateBondTarget(index, value) {
  getHero().bonds[index].target = value;
  saveState();
}

export function removeBond(index) {
  getHero().bonds.splice(index, 1);
  saveState();
  render();
}

export function toggleBondEmo(index, onKey, offKey) {
  const bond = getHero().bonds[index];
  bond[onKey] = !bond[onKey];
  if (bond[onKey]) bond[offKey] = false;
  saveState();
  render();
}

export function selectHero(heroId) {
  getState().activeHeroId = heroId;
  saveState();
  switchTab('overview');
}

export function resetToDefaults() {
  setState(createDefaultState());
  saveState();
  closeModal();
  render();
  toast('Reset to defaults!', 'info');
}
