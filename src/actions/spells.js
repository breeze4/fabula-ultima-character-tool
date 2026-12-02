import { SPELLS_DB } from '../data/spells.js';
import { getHero, getState, saveState } from '../state.js';
import { render } from '../ui/render.js';
import { toast } from '../ui/utils.js';
import { performRoll } from './dice.js';

export function learnSpell(spellId) {
  const hero = getHero();
  if (!hero.spells.includes(spellId)) {
    hero.spells.push(spellId);
  }
  saveState();
  render();
}

export function removeSpell(spellId, isCustom) {
  const hero = getHero();
  if (isCustom) {
    hero.customSpells = hero.customSpells.filter(s => s.id !== spellId);
  } else {
    hero.spells = hero.spells.filter(id => id !== spellId);
  }
  saveState();
  render();
}

export function castSpell(spellId, isCustom, forcedTargets) {
  const hero = getHero();
  const spell = isCustom
    ? hero.customSpells.find(s => s.id === spellId)
    : SPELLS_DB.find(s => s.id === spellId);
  if (!spell) return;

  const targetInput = document.getElementById(`sp-t-${spell.id}`);
  const targets = forcedTargets || (spell.perTarget && targetInput ? Number(targetInput.value) : 1);
  const cost = spell.mp * targets;

  if (hero.mp < cost) {
    return toast(`Need ${cost} MP!`, 'danger');
  }

  hero.mp -= cost;
  toast(`Cast ${spell.name} (-${cost} MP)!`, 'gold');

  if (spell.off) {
    performRoll(`Spell: ${spell.name}`, 'INS', 'WLP', 0, spell.dmg, spell.dmgType);
    getState().activeTab = 'overview';
  }
  saveState();
  render();
}
