// Basic weapons, armor, shields, weapon categories, and damage elements

export const BASIC_WEAPONS = [
  { id: 'staff', name: 'Staff', cat: 'Arcane', cost: 100, hands: 2, range: 'Melee', acc: ['WLP', 'WLP'], accMod: 0, dmg: 6, dmgType: 'physical', martial: false },
  { id: 'tome', name: 'Tome', cat: 'Arcane', cost: 100, hands: 2, range: 'Melee', acc: ['INS', 'INS'], accMod: 0, dmg: 6, dmgType: 'physical', martial: false },
  { id: 'shortbow', name: 'Shortbow', cat: 'Bow', cost: 200, hands: 2, range: 'Ranged', acc: ['DEX', 'DEX'], accMod: 0, dmg: 8, dmgType: 'physical', martial: false },
  { id: 'iron_knuckle', name: 'Iron Knuckle', cat: 'Brawling', cost: 150, hands: 1, range: 'Melee', acc: ['DEX', 'MIG'], accMod: 0, dmg: 6, dmgType: 'physical', martial: false },
  { id: 'steel_dagger', name: 'Steel Dagger', cat: 'Dagger', cost: 150, hands: 1, range: 'Melee', acc: ['DEX', 'INS'], accMod: 1, dmg: 4, dmgType: 'physical', martial: false },
  { id: 'pistol', name: 'Pistol', cat: 'Firearm', cost: 250, hands: 1, range: 'Ranged', acc: ['DEX', 'INS'], accMod: 0, dmg: 8, dmgType: 'physical', martial: true },
  { id: 'chain_whip', name: 'Chain Whip', cat: 'Flail', cost: 150, hands: 2, range: 'Melee', acc: ['DEX', 'DEX'], accMod: 0, dmg: 8, dmgType: 'physical', martial: false },
  { id: 'waraxe', name: 'Waraxe', cat: 'Heavy', cost: 250, hands: 2, range: 'Melee', acc: ['MIG', 'MIG'], accMod: 0, dmg: 14, dmgType: 'physical', martial: true },
  { id: 'light_spear', name: 'Light Spear', cat: 'Spear', cost: 200, hands: 1, range: 'Melee', acc: ['DEX', 'MIG'], accMod: 0, dmg: 8, dmgType: 'physical', martial: true },
  { id: 'bronze_sword', name: 'Bronze Sword', cat: 'Sword', cost: 200, hands: 1, range: 'Melee', acc: ['DEX', 'MIG'], accMod: 1, dmg: 6, dmgType: 'physical', martial: true },
  { id: 'greatsword', name: 'Greatsword', cat: 'Sword', cost: 200, hands: 2, range: 'Melee', acc: ['DEX', 'MIG'], accMod: 1, dmg: 10, dmgType: 'physical', martial: true },
  { id: 'katana', name: 'Katana', cat: 'Sword', cost: 200, hands: 2, range: 'Melee', acc: ['DEX', 'INS'], accMod: 1, dmg: 10, dmgType: 'physical', martial: true },
  { id: 'shuriken', name: 'Shuriken', cat: 'Thrown', cost: 150, hands: 1, range: 'Ranged', acc: ['DEX', 'INS'], accMod: 0, dmg: 4, dmgType: 'physical', martial: false },
];

export const BASIC_ARMOR = [
  { id: 'no_armor', name: 'No Armor', cost: 0, defType: 'dex', defVal: 0, mdefVal: 0, init: 0, martial: false },
  { id: 'silk_shirt', name: 'Silk Shirt', cost: 100, defType: 'dex', defVal: 0, mdefVal: 2, init: -1, martial: false },
  { id: 'travel_garb', name: 'Travel Garb', cost: 100, defType: 'dex', defVal: 1, mdefVal: 1, init: -1, martial: false },
  { id: 'combat_tunic', name: 'Combat Tunic', cost: 150, defType: 'dex', defVal: 1, mdefVal: 1, init: 0, martial: false },
  { id: 'sage_robe', name: 'Sage Robe', cost: 200, defType: 'dex', defVal: 1, mdefVal: 2, init: -2, martial: false },
  { id: 'brigandine', name: 'Brigandine', cost: 150, defType: 'fixed', defVal: 10, mdefVal: 0, init: -2, martial: true },
  { id: 'bronze_plate', name: 'Bronze Plate', cost: 200, defType: 'fixed', defVal: 11, mdefVal: 0, init: -3, martial: true },
  { id: 'runic_plate', name: 'Runic Plate', cost: 250, defType: 'fixed', defVal: 11, mdefVal: 1, init: -3, martial: true },
  { id: 'steel_plate', name: 'Steel Plate', cost: 300, defType: 'fixed', defVal: 12, mdefVal: 0, init: -4, martial: true },
];

export const BASIC_SHIELDS = [
  { id: 'bronze_shield', name: 'Bronze Shield', cost: 100, def: 2, mdef: 0, init: 0, martial: false },
  { id: 'runic_shield', name: 'Runic Shield', cost: 150, def: 2, mdef: 2, init: 0, martial: true },
];

export const WEAPON_CATEGORIES = ['Arcane', 'Bow', 'Brawling', 'Dagger', 'Firearm', 'Flail', 'Heavy', 'Spear', 'Sword', 'Thrown'];
export const ELEMENTS = ['air', 'bolt', 'dark', 'earth', 'fire', 'ice', 'light', 'poison'];
