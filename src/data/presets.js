import { BASIC_ARMOR, BASIC_SHIELDS, BASIC_WEAPONS } from './equipment.js';

export function createCorranVale() {
  return {
    id: 'hero-corran',
    name: 'Corran Vale',
    pronouns: 'he/him',
    identity: 'Cursed Shapeshifter & Soul-Mender',
    theme: 'Mercy',
    origin: 'The Wilds',
    attributes: { dex: 8, ins: 8, mig: 6, wlp: 10 },
    statuses: [],
    higherHp: false,
    dancerChoice: 'mp',
    misc: { hp: 0, mp: 0, ip: 0, def: 0, mdef: 0, init: 0 },
    hp: 35,
    mp: 65,
    ip: 6,
    fp: 3,
    zenit: 270,
    xp: 0,
    classes: [
      { id: 'spiritist', skills: { spiritual_magic: 3 } },
      { id: 'chimerist', skills: { spell_mimic: 1, consume: 1 } },
    ],
    heroicSkills: [],
    spells: ['heal', 'cleanse', 'lux', 'foxfire'],
    customSpells: [],
    chanter: { volume: 'low', key: 'wind', tone: 'calm' },
    dancer: { dances: ['Peacock Dance', 'Phoenix Dance'], active: '' },
    symbolist: { activeSymbols: [] },
    equipment: {
      mainHand: { ...BASIC_WEAPONS.find(w => w.id === 'staff'), uid: 'w-staff-1' },
      offHand: null,
      armor: { ...BASIC_ARMOR.find(a => a.id === 'sage_robe'), uid: 'a-robe-1' },
      accessory: null,
    },
    backpack: [],
    bonds: [
      { id: 'b-1', target: 'Seraphina Vance', adm: false, inf: false, loy: true, mis: false, aff: false, hat: false },
    ],
    quirk: { id: 'cursed', notes: 'Cursed by a forgotten god of the Wilds; shifting forms strains the soul.' },
    zeroPower: { name: 'Awakening of the Wilds', trigger: 'When I enter Crisis or an ally falls to 0 HP', effectId: 'zero_remedy', clock: 0 }
  };
}

export function createSeraphinaVance() {
  return {
    id: 'hero-seraphina',
    name: 'Seraphina Vance',
    pronouns: 'she/her',
    identity: 'Vanguard Knight-Captain',
    theme: 'Duty',
    origin: 'Silver Citadel',
    attributes: { dex: 8, ins: 6, mig: 10, wlp: 8 },
    statuses: [],
    higherHp: false,
    dancerChoice: 'hp',
    misc: { hp: 0, mp: 0, ip: 0, def: 0, mdef: 0, init: 0 },
    hp: 70,
    mp: 45,
    ip: 6,
    fp: 3,
    zenit: 120,
    xp: 0,
    classes: [
      { id: 'commander', skills: { charging_cavalry: 1, kings_castle: 1 } },
      { id: 'guardian', skills: { protect: 1 } },
      { id: 'weaponmaster', skills: { melee_mastery: 1, counterattack: 1 } },
    ],
    heroicSkills: [],
    spells: [],
    customSpells: [],
    chanter: { volume: 'low', key: 'iron', tone: 'solemn' },
    dancer: { dances: [], active: '' },
    symbolist: { activeSymbols: [] },
    equipment: {
      mainHand: { ...BASIC_WEAPONS.find(w => w.id === 'greatsword'), uid: 'w-gs-1' },
      offHand: null,
      armor: { ...BASIC_ARMOR.find(a => a.id === 'runic_plate'), uid: 'a-rp-1' },
      accessory: null,
    },
    backpack: [],
    bonds: [
      { id: 'b-2', target: 'Corran Vale', adm: true, inf: false, loy: true, mis: false, aff: false, hat: false },
    ],
    quirk: { id: 'glorious_fate', notes: 'Sworn to shield the realm from the coming eclipse.' },
    zeroPower: { name: 'Sovereign of Radiant Dawn', trigger: 'When I protect an ally from a lethal blow', effectId: 'zero_shield', clock: 0 }
  };
}

export function createDefaultState() {
  return {
    activeTab: 'overview',
    activeHeroId: 'hero-corran',
    heroes: [createCorranVale(), createSeraphinaVance()],
    clocks: [
      { id: 'clk-1', name: 'Purify the Corrupted Shrine', sections: 6, filled: 2, category: 'Ritual' },
      { id: 'clk-2', name: 'Eclipse Vanguard Closes In', sections: 4, filled: 1, category: 'Threat' },
    ],
    roller: { a1: 'INS', a2: 'WLP', mod: 0, bondId: '' },
    lastRoll: null,
    rollLog: [],
    forge: {
      name: 'Astral Twinblade',
      range: 'Melee',
      cat: 'Sword',
      acc: 'DEX+INS',
      mods: ['accurate'],
      element: 'light',
      transforming: false,
      form2Name: 'Arcane Staff Form',
      form2Range: 'Ranged',
      form2Cat: 'Arcane',
      form2Acc: 'DEX+INS',
      form2Mods: ['elemental'],
      form2Element: 'fire',
    }
  };
}
