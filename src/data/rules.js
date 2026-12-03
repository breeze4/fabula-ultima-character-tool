// Core Fabula Ultima constants, status effects, Zero Powers, and Quirks

export const DIE_STEPS = [6, 8, 10, 12];
export const STORAGE_KEY = 'fu_companion_v2';

export const ATTRIBUTE_LABELS = {
  dex: 'Dexterity (DEX)',
  ins: 'Insight (INS)',
  mig: 'Might (MIG)',
  wlp: 'Willpower (WLP)',
};

export const STATUS_EFFECTS = [
  { id: 'dazed',    name: 'Dazed',    desc: 'Insight (INS) -1 die step',                 affects: { ins: -1 } },
  { id: 'enraged',  name: 'Enraged',  desc: 'Dexterity (DEX) & Insight (INS) -1 step',   affects: { dex: -1, ins: -1 } },
  { id: 'poisoned', name: 'Poisoned', desc: 'Might (MIG) & Willpower (WLP) -1 step',     affects: { mig: -1, wlp: -1 } },
  { id: 'shaken',   name: 'Shaken',   desc: 'Willpower (WLP) -1 die step',               affects: { wlp: -1 } },
  { id: 'slow',     name: 'Slow',     desc: 'Dexterity (DEX) -1 die step',               affects: { dex: -1 } },
  { id: 'weak',     name: 'Weak',     desc: 'Might (MIG) -1 die step',                   affects: { mig: -1 } },
];

export const FORGE_BASE_COST = 300;
export const FORGE_TRANSFORM_COST = 100;
export const FORGE_MAX_SLOTS = 3;

export const ZERO_EFFECTS = [
  { id: 'zero_blitz', name: 'Zero Blitz', desc: 'Unleash a flurry of free attacks against all enemies.' },
  { id: 'zero_chance', name: 'Zero Chance', desc: 'Turn a Check into an automatic Critical Success with Opportunity.' },
  { id: 'zero_cost', name: 'Zero Cost', desc: 'Ignore all MP and IP costs until the end of the scene.' },
  { id: 'zero_elements', name: 'Zero Elements', desc: 'Deal massive elemental damage ignoring Resistances and Immunities.' },
  { id: 'zero_limits', name: 'Zero Limits', desc: 'Temporarily boost all Attributes to d12 for the remainder of the round.' },
  { id: 'zero_magic', name: 'Zero Magic', desc: 'Cast up to two spells for free with maximum potency.' },
  { id: 'zero_objective', name: 'Zero Objective', desc: 'Immediately fill or erase up to 4 sections of a Clock.' },
  { id: 'zero_remedy', name: 'Zero Remedy', desc: 'All allies recover massive HP, MP, and cure all status effects.' },
  { id: 'zero_scourge', name: 'Zero Scourge', desc: 'Inflict multiple status effects on all enemies.' },
  { id: 'zero_shield', name: 'Zero Shield', desc: 'Protect all allies, negating incoming damage until your next turn.' },
  { id: 'zero_triangle', name: 'Zero Triangle', desc: 'Coordinate a devastating combo strike with two allies.' },
];
export const ZERO_NAME_ACTIONS = ['Awakening', 'Requiem', 'Cataclysm', 'Genesis', 'Rhapsody', 'Overdrive', 'Judgment', 'Covenant', 'Sovereign', 'Eclipse', 'Tempest', 'Ascension'];
export const ZERO_NAME_ORIGINS = ['of the Astral Soul', 'of Shattered Fate', 'of Eternal Flame', 'of the Silver Moon', 'of the Wilds', 'of Broken Chains', 'of Radiant Dawn', 'of the Abyss', 'of Forgotten Gods', 'of Crimson Tears'];

export const QUIRKS_DB = [
  { id: 'none', name: 'None', desc: 'No High Fantasy Quirk selected.' },
  { id: 'cursed', name: 'Cursed', desc: 'You bear a supernatural curse. Break it to immediately gain a Heroic Skill of your choice.' },
  { id: 'arboreal', name: 'Arboreal', desc: 'Sentient plant creature; immune to 1 status, vulnerable to 1 element.' },
  { id: 'elemental_soul', name: 'Elemental Soul', desc: 'Deeply infused with an element; gain unique elemental affinity.' },
  { id: 'glorious_fate', name: 'Glorious Fate', desc: '+1 FP in conflicts; invoke Trait to reroll even on a Fumble. Guided by prophecy.' },
  { id: 'heirloom', name: 'Heirloom', desc: 'Possess 1 rare item (<=1200z) or 2 rare items (<=800z each) that cannot be lost.' },
  { id: 'old_transport', name: 'Old Transport', desc: 'Own a trusty vehicle/airship; GM can give 2 FP for breakdowns.' },
  { id: 'revenant', name: 'Revenant', desc: 'Immune to dark, poison, and poisoned; vulnerable to light.' },
  { id: 'rival', name: 'Rival', desc: 'Spend 1 FP instead of HP/MP for specialty; failed Checks vs Rival are Fumbles.' },
  { id: 'ruinbringer', name: 'Ruinbringer', desc: '9-step Ruin threatens the world; at 9 steps, manifests as Supreme Villain & gain Heroic Skill.' },
  { id: 'souls_entwined', name: 'Souls Entwined', desc: 'Share a magical pact allowing you to dwell within another PC.' },
];
