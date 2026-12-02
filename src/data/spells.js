// Core Fabula Ultima spell database

export const SPELLS_DB = [
  // Spiritist
  { id: 'heal', name: 'Heal', cls: 'Spiritist', mp: 10, perTarget: true, maxT: 3, dur: 'Instantaneous', off: false, desc: 'Each target recovers 40 HP (50 at Lv20+, 60 at Lv40+).' },
  { id: 'cleanse', name: 'Cleanse', cls: 'Spiritist', mp: 5, perTarget: true, maxT: 3, dur: 'Instantaneous', off: false, desc: 'Each target recovers from all status effects.' },
  { id: 'lux', name: 'Lux', cls: 'Spiritist', mp: 10, perTarget: true, maxT: 3, dur: 'Instantaneous', off: true, dmg: 15, dmgType: 'light', desc: 'Deals [HR + 15] light damage to each target hit.' },
  { id: 'aura', name: 'Aura', cls: 'Spiritist', mp: 5, perTarget: true, maxT: 3, dur: 'Scene', off: false, desc: 'Target Magic Defense becomes 12 (if lower).' },
  { id: 'barrier', name: 'Barrier', cls: 'Spiritist', mp: 5, perTarget: true, maxT: 3, dur: 'Scene', off: false, desc: 'Target Defense becomes 12 (if lower).' },
  { id: 'awaken', name: 'Awaken', cls: 'Spiritist', mp: 20, perTarget: false, maxT: 1, dur: 'Scene', off: false, desc: 'Target increases one chosen Attribute die size by 1 step.' },
  { id: 'torpor', name: 'Torpor', cls: 'Spiritist', mp: 5, perTarget: true, maxT: 3, dur: 'Instantaneous', off: true, dmg: 0, dmgType: 'none', desc: 'Each target hit suffers Slow or Weak.' },
  // Elementalist
  { id: 'flare', name: 'Flare', cls: 'Elementalist', mp: 20, perTarget: false, maxT: 1, dur: 'Instantaneous', off: true, dmg: 25, dmgType: 'fire', desc: 'Deals [HR + 25] fire damage to one creature.' },
  { id: 'ignis', name: 'Ignis', cls: 'Elementalist', mp: 10, perTarget: true, maxT: 3, dur: 'Instantaneous', off: true, dmg: 15, dmgType: 'fire', desc: 'Deals [HR + 15] fire damage to up to 3 targets.' },
  { id: 'glacies', name: 'Glacies', cls: 'Elementalist', mp: 10, perTarget: true, maxT: 3, dur: 'Instantaneous', off: true, dmg: 15, dmgType: 'ice', desc: 'Deals [HR + 15] ice damage to up to 3 targets.' },
  { id: 'fulgur', name: 'Fulgur', cls: 'Elementalist', mp: 10, perTarget: true, maxT: 3, dur: 'Instantaneous', off: true, dmg: 15, dmgType: 'bolt', desc: 'Deals [HR + 15] bolt damage to up to 3 targets.' },
  { id: 'boulder', name: 'Boulder', cls: 'Elementalist', mp: 20, perTarget: false, maxT: 1, dur: 'Instantaneous', off: true, dmg: 25, dmgType: 'earth', desc: 'Deals [HR + 25] earth damage (ignores Resistances).' },
  { id: 'elemental_shroud', name: 'Elemental Shroud', cls: 'Elementalist', mp: 5, perTarget: true, maxT: 3, dur: 'Scene', off: false, desc: 'Targets gain Resistance to one chosen element.' },
  // Entropist
  { id: 'umbra', name: 'Umbra', cls: 'Entropist', mp: 10, perTarget: true, maxT: 3, dur: 'Instantaneous', off: true, dmg: 15, dmgType: 'dark', desc: 'Deals [HR + 15] dark damage to up to 3 targets.' },
  { id: 'drain_vigor', name: 'Drain Vigor', cls: 'Entropist', mp: 10, perTarget: false, maxT: 1, dur: 'Instantaneous', off: true, dmg: 15, dmgType: 'dark', desc: 'Deals [HR + 15] dark damage; recover HP equal to half dealt.' },
  { id: 'acceleration', name: 'Acceleration', cls: 'Entropist', mp: 20, perTarget: false, maxT: 1, dur: 'Scene', off: false, desc: 'Target may perform an extra attack or <=10 MP spell at end of turn (2x).' },
  { id: 'mirror', name: 'Mirror', cls: 'Entropist', mp: 10, perTarget: false, maxT: 1, dur: 'Scene', off: false, desc: 'Reflects the next offensive spell back at its caster.' },
  // Chimerist sample mimics
  { id: 'foxfire', name: 'Spirit Foxfire', cls: 'Chimerist', mp: 10, perTarget: false, maxT: 1, dur: 'Instantaneous', off: true, dmg: 15, dmgType: 'fire', desc: 'Mimicked spirit flame dealing [HR + 15] fire damage.' },
  { id: 'venom_breath', name: 'Venom Breath', cls: 'Chimerist', mp: 10, perTarget: true, maxT: 2, dur: 'Instantaneous', off: true, dmg: 10, dmgType: 'poison', desc: 'Deals [HR + 10] poison damage and inflicts Poisoned.' },
];
