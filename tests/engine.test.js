import assert from 'node:assert/strict';
import { describe, it } from 'node:test';
import { createCorranVale, createSeraphinaVance } from '../src/data/presets.js';
import {
  buildCustomWeaponForm,
  computeStats,
  getActiveForm,
  getBondStrength,
  getForgeCost,
  getForgeSlotCount,
  isPowerfulDisabled,
  stepDie,
} from '../src/engine.js';

describe('stepDie', () => {
  it('steps dice within [6, 8, 10, 12] and clamps bounds', () => {
    assert.equal(stepDie(8, 1), 10);
    assert.equal(stepDie(8, -1), 6);
    assert.equal(stepDie(6, -2), 6);
    assert.equal(stepDie(12, 2), 12);
    assert.equal(stepDie(10, -2), 6);
  });
});

describe('getBondStrength', () => {
  it('counts one point per active emotional pair', () => {
    assert.equal(getBondStrength({}), 0);
    assert.equal(getBondStrength({ adm: true, loy: false, aff: false }), 1);
    assert.equal(getBondStrength({ adm: true, loy: true, hat: true }), 3);
    assert.equal(getBondStrength({ adm: true, inf: true, mis: true }), 2);
  });
});

describe('getActiveForm', () => {
  it('returns the selected form for transforming weapons and raw weapon otherwise', () => {
    const regularWeapon = createCorranVale().equipment.mainHand;
    assert.equal(getActiveForm(regularWeapon).cat, 'Arcane');

    const transforming = {
      isTransforming: true,
      activeForm: 0,
      forms: [
        buildCustomWeaponForm('Sword', 'Melee', 'DEX+MIG', ['accurate']),
        buildCustomWeaponForm('Bow', 'Ranged', 'DEX+INS', ['elemental'], 'fire'),
      ],
    };
    assert.equal(getActiveForm(transforming).cat, 'Sword');

    transforming.activeForm = 1;
    assert.equal(getActiveForm(transforming).cat, 'Bow');
    assert.equal(getActiveForm(null), null);
  });
});

describe('computeStats', () => {
  it('computes Corran Vale derived stats accurately', () => {
    const corran = createCorranVale();
    const stats = computeStats(corran);

    assert.equal(stats.level, 5);
    assert.equal(stats.nonMastered, 2);
    assert.equal(stats.mastered, 0);
    // MIG 6*5 (30) + Lv 5 = 35 HP
    assert.equal(stats.maxHp, 35);
    assert.equal(stats.crisis, 17);
    assert.equal(stats.inCrisis, false);
    // WLP 10*5 (50) + Lv 5 + Spiritist +5 + Chimerist +5 = 65 MP
    assert.equal(stats.maxMp, 65);
    assert.equal(stats.maxIp, 6);
    // Sage Robe: DEF DEX+1 (9), M.DEF INS+2 (10), Init -2
    assert.equal(stats.def, 9);
    assert.equal(stats.mdef, 10);
    assert.equal(stats.init, -2);
  });

  it('computes Seraphina Vance stats, status penalties, and Crisis detection', () => {
    const seraphina = createSeraphinaVance();
    const baseStats = computeStats(seraphina);

    assert.equal(baseStats.level, 5);
    assert.equal(baseStats.nonMastered, 3);
    // MIG 10*5 (50) + Lv 5 + Commander +5 + Guardian +5 + Weaponmaster +5 = 70 HP
    assert.equal(baseStats.maxHp, 70);
    assert.equal(baseStats.crisis, 35);
    assert.equal(baseStats.maxMp, 45);
    // Runic Plate: fixed DEF 11, M.DEF INS+1 (7), Init -3
    assert.equal(baseStats.def, 11);
    assert.equal(baseStats.mdef, 7);
    assert.equal(baseStats.init, -3);

    seraphina.statuses = ['poisoned', 'slow'];
    seraphina.hp = 35;
    const debuffed = computeStats(seraphina);
    assert.equal(debuffed.cur.mig, 8); // d10 -> d8
    assert.equal(debuffed.cur.wlp, 6); // d8 -> d6
    assert.equal(debuffed.cur.dex, 6); // d8 -> d6
    assert.equal(debuffed.inCrisis, true);
  });
});

describe('Weapon Forge rules', () => {
  it('calculates slot counts, costs, and restrictions', () => {
    assert.equal(getForgeSlotCount(['accurate', 'elemental']), 2);
    assert.equal(getForgeSlotCount(['quick', 'accurate']), 3);
    assert.equal(getForgeCost({ transforming: false }), 300);
    assert.equal(getForgeCost({ transforming: true }), 400);
    assert.equal(isPowerfulDisabled('Arcane', []), true);
    assert.equal(isPowerfulDisabled('Dagger', []), true);
    assert.equal(isPowerfulDisabled('Sword', ['quick']), true);
    assert.equal(isPowerfulDisabled('Heavy', ['accurate']), false);
  });

  it('builds a custom weapon form with modifiers applied', () => {
    const form = buildCustomWeaponForm(
      'Heavy',
      'Melee',
      'DEX+MIG',
      ['accurate', 'powerful', 'elemental'],
      'fire'
    );
    assert.equal(form.accMod, 2);
    assert.equal(form.dmg, 14); // 5 base + 7 Heavy powerful + 2 elemental
    assert.equal(form.dmgType, 'fire');
    assert.deepEqual(form.acc, ['DEX', 'MIG']);
  });
});
