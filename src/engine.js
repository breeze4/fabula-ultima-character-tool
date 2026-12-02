import { CLASSES_DB } from './data/classes.js';
import { BASIC_ARMOR } from './data/equipment.js';
import {
  DIE_STEPS,
  FORGE_BASE_COST,
  FORGE_TRANSFORM_COST,
  STATUS_EFFECTS,
} from './data/rules.js';

/**
 * Step a Fabula Ultima attribute die size up or down within [d6, d8, d10, d12].
 */
export function stepDie(base, delta) {
  let index = DIE_STEPS.indexOf(Number(base));
  if (index < 0) index = 0;
  const clamped = Math.max(0, Math.min(DIE_STEPS.length - 1, index + delta));
  return DIE_STEPS[clamped];
}

/**
 * Return the active weapon form for a transforming weapon, or the weapon itself.
 */
export function getActiveForm(weapon) {
  if (!weapon) return null;
  if (weapon.isTransforming && weapon.forms) {
    return weapon.forms[weapon.activeForm || 0] || weapon.forms[0];
  }
  return weapon;
}

/**
 * Calculate a Bond's strength (0-3) based on its active emotional pairs.
 */
export function getBondStrength(bond) {
  return (
    (bond.adm || bond.inf ? 1 : 0) +
    (bond.loy || bond.mis ? 1 : 0) +
    (bond.aff || bond.hat ? 1 : 0)
  );
}

/**
 * Compute all derived stats, proficiencies, defenses, and Crisis state for a hero.
 */
export function computeStats(hero) {
  let level = 0;
  let classHp = 0;
  let classMp = 0;
  let classIp = 0;
  let skillHp = 0;
  let skillMp = 0;
  let defNoMartial = 0;
  let nonMastered = 0;
  let mastered = 0;

  const prof = {
    martialMelee: false,
    martialRanged: false,
    martialArmor: false,
    martialShield: false,
    ritualism: false,
  };

  for (const heroClass of hero.classes || []) {
    const def = CLASSES_DB.find(c => c.id === heroClass.id);
    if (!def) continue;

    const classLevel = Object.values(heroClass.skills || {}).reduce((sum, v) => sum + v, 0);
    level += classLevel;
    if (classLevel <= 0) continue;

    if (classLevel >= 10) mastered++;
    else nonMastered++;

    const ben = def.ben || {};
    if (ben.hp) classHp += ben.hp;
    if (ben.mp) classMp += ben.mp;
    if (ben.ip) classIp += ben.ip;
    if (ben.choiceHpMp) {
      if (hero.dancerChoice === 'hp') classHp += 5;
      else classMp += 5;
    }
    if (ben.martialMelee) prof.martialMelee = true;
    if (ben.martialRanged) prof.martialRanged = true;
    if (ben.martialArmor) prof.martialArmor = true;
    if (ben.martialShield) prof.martialShield = true;
    if (ben.ritualism) prof.ritualism = true;

    for (const [skillId, skillLevel] of Object.entries(heroClass.skills || {})) {
      if (!skillLevel) continue;
      const skill = def.skills.find(s => s.id === skillId);
      if (!skill) continue;

      if (skill.hpPerSL) skillHp += skill.hpPerSL * skillLevel;
      if (skill.mpPerSL) skillMp += skill.mpPerSL * skillLevel;
      if (skill.defNoMartial) defNoMartial += skill.defNoMartial * skillLevel;
    }
  }

  const statusDelta = { dex: 0, ins: 0, mig: 0, wlp: 0 };
  for (const statusId of hero.statuses || []) {
    const status = STATUS_EFFECTS.find(s => s.id === statusId);
    if (!status) continue;
    for (const [attr, delta] of Object.entries(status.affects)) {
      statusDelta[attr] += delta;
    }
  }

  const cur = {
    dex: stepDie(hero.attributes.dex, statusDelta.dex),
    ins: stepDie(hero.attributes.ins, statusDelta.ins),
    mig: stepDie(hero.attributes.mig, statusDelta.mig),
    wlp: stepDie(hero.attributes.wlp, statusDelta.wlp),
  };

  const misc = hero.misc || { hp: 0, mp: 0, ip: 0, def: 0, mdef: 0, init: 0 };
  const maxHp =
    hero.attributes.mig * 5 +
    level +
    classHp +
    skillHp +
    (hero.higherHp ? 10 : 0) +
    (misc.hp || 0);
  const crisis = Math.floor(maxHp / 2);
  const maxMp = hero.attributes.wlp * 5 + level + classMp + skillMp + (misc.mp || 0);
  const maxIp = 6 + classIp + (misc.ip || 0);

  const armor = hero.equipment.armor || BASIC_ARMOR[0];
  const offHand = hero.equipment.offHand;
  const mainForm = getActiveForm(hero.equipment.mainHand);

  let def =
    (armor.defType === 'fixed' ? armor.defVal : cur.dex + (armor.defVal || 0)) +
    (misc.def || 0);
  let mdef = cur.ins + (armor.mdefVal || 0) + (misc.mdef || 0);
  let init = (armor.init || 0) + (misc.init || 0);

  if (offHand?.def) def += offHand.def;
  if (offHand?.mdef) mdef += offHand.mdef;
  if (offHand?.init) init += offHand.init;
  if (mainForm?.defBonus) def += mainForm.defBonus;
  if (mainForm?.mdefBonus) mdef += mainForm.mdefBonus;

  const hasShield = Boolean(offHand?.def) || Boolean(mainForm?.countsAsShield);
  if (!hasShield && !armor.martial && defNoMartial > 0) {
    def += defNoMartial;
  }

  return {
    level,
    nonMastered,
    mastered,
    cur,
    maxHp,
    crisis,
    inCrisis: hero.hp <= crisis,
    maxMp,
    maxIp,
    def,
    mdef,
    init,
    prof,
  };
}

// =========================================================================
// HIGH FANTASY CUSTOM WEAPON FORGE RULES
// =========================================================================

export function getForgeSlotCount(mods = []) {
  return mods.reduce((sum, mod) => sum + (mod === 'quick' ? 2 : 1), 0);
}

export function getForgeCost(forgeConfig) {
  return FORGE_BASE_COST + (forgeConfig.transforming ? FORGE_TRANSFORM_COST : 0);
}

export function isPowerfulDisabled(category, mods = []) {
  return category === 'Arcane' || category === 'Dagger' || mods.includes('quick');
}

export function buildCustomWeaponForm(cat, range, accStr, mods = [], element = 'fire') {
  const elementalBonus = mods.includes('elemental') ? 2 : 0;
  const powerfulBonus = mods.includes('powerful') ? (cat === 'Heavy' ? 7 : 5) : 0;

  return {
    cat,
    range,
    hands: 2,
    acc: accStr.split('+'),
    accMod: mods.includes('accurate') ? 2 : 0,
    dmg: 5 + elementalBonus + powerfulBonus,
    dmgType: mods.includes('elemental') ? element : 'physical',
    defBonus: mods.includes('def_boost') ? 2 : 0,
    countsAsShield: mods.includes('def_boost'),
    mdefBonus: mods.includes('mdef_boost') ? 2 : 0,
  };
}
