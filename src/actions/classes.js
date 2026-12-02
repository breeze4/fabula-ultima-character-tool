import { HEROIC_SKILLS_DB } from '../data/classes.js';
import { getHero, saveState } from '../state.js';
import { render } from '../ui/render.js';
import { toast } from '../ui/utils.js';

export function addClass() {
  const select = document.getElementById('add-class-sel');
  if (!select || !select.value) return;
  getHero().classes.push({ id: select.value, skills: {} });
  saveState();
  render();
}

export function removeClass(classId) {
  const hero = getHero();
  hero.classes = hero.classes.filter(c => c.id !== classId);
  saveState();
  render();
}

export function adjSkill(classId, skillId, delta, maxLevel) {
  const hero = getHero();
  const heroClass = hero.classes.find(c => c.id === classId);
  if (!heroClass) return;

  const classLevel = Object.values(heroClass.skills || {}).reduce((sum, v) => sum + v, 0);
  const currentSL = heroClass.skills[skillId] || 0;

  if (delta > 0 && (currentSL >= maxLevel || classLevel >= 10)) {
    return toast('Max Skill or Class Level (10) reached.', 'info');
  }

  heroClass.skills[skillId] = Math.max(0, Math.min(maxLevel, currentSL + delta));
  saveState();
  render();
}

export function addHeroicSkill() {
  const select = document.getElementById('hs-sel');
  const heroicSkill = HEROIC_SKILLS_DB.find(hs => hs.id === select?.value);
  if (!heroicSkill) return;
  getHero().heroicSkills.push({ name: heroicSkill.name, desc: heroicSkill.desc });
  saveState();
  render();
}

export function removeHeroicSkill(index) {
  getHero().heroicSkills.splice(index, 1);
  saveState();
  render();
}

export function singVerse() {
  const hero = getHero();
  const volumeCosts = { low: 10, med: 20, high: 30 };
  const cost = volumeCosts[hero.chanter.volume] ?? 30;
  if (hero.mp < cost) return toast('Not enough MP!', 'danger');

  hero.mp -= cost;
  toast(`Sang ${hero.chanter.key} / ${hero.chanter.tone} Verse (-${cost} MP)!`, 'gold');
  saveState();
  render();
}

export function performDance(name) {
  const hero = getHero();
  const cost = hero.dancer.active && hero.dancer.active !== name ? 5 : 10;
  if (hero.mp < cost) return toast('Not enough MP!', 'danger');

  hero.mp -= cost;
  hero.dancer.active = name;
  toast(`Performed ${name} (-${cost} MP)!`, 'gold');
  saveState();
  render();
}

export function addSymbol(maxSymbols) {
  const hero = getHero();
  const target = document.getElementById('sym-tgt').value.trim() || 'Target';
  const type = document.getElementById('sym-typ').value;

  if (hero.ip < 2) return toast('Need 2 IP!', 'danger');
  if (hero.symbolist.activeSymbols.length >= maxSymbols) {
    return toast(`Max ${maxSymbols} active Symbols!`, 'danger');
  }

  hero.ip -= 2;
  hero.symbolist.activeSymbols.push({ target, type });
  toast(`Inscribed Symbol of ${type} on ${target} (-2 IP)!`, 'info');
  saveState();
  render();
}

export function removeSymbol(index) {
  getHero().symbolist.activeSymbols.splice(index, 1);
  saveState();
  render();
}
