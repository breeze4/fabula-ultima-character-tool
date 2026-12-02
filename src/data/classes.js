// Core v1.1 + High Fantasy Atlas classes, heroic skills, and class trackers

export const CLASSES_DB = [
  // 15 CORE CLASSES
  { id: 'arcanist', name: 'Arcanist', src: 'Core', ben: { mp: 5 }, benText: '+5 Max MP', skills: [
    { id: 'arcane_circle', name: 'Arcane Circle', max: 4, desc: 'After dismissing an Arcanum with an arcane weapon, cast a spell (<= SL*5 MP) for free.' },
    { id: 'arcane_regen', name: 'Arcane Regeneration', max: 2, desc: 'When summoning an Arcanum, recover SL*5 HP.' },
    { id: 'bind_summon', name: 'Bind and Summon', max: 1, desc: 'Bind Arcana and spend 40 MP to summon them.' },
    { id: 'emergency_arcanum', name: 'Emergency Arcanum', max: 6, desc: 'While in Crisis, reduce Arcanum summon MP cost by SL*5.' },
    { id: 'ritual_arcanism', name: 'Ritual Arcanism', max: 1, desc: 'Perform Rituals tied to bound Arcana domains.' },
  ]},
  { id: 'chimerist', name: 'Chimerist', src: 'Core', ben: { mp: 5, ritualism: true }, benText: '+5 Max MP, Ritualism', skills: [
    { id: 'consume', name: 'Consume', max: 5, desc: 'After dealing damage with a Chimerist spell, recover SL*2 MP.' },
    { id: 'feral_speech', name: 'Feral Speech', max: 1, desc: 'Communicate with beasts, monsters, and plants.' },
    { id: 'pathogenesis', name: 'Pathogenesis', max: 1, desc: 'Poisoned enemies suffer +5 damage from your Chimerist spells.' },
    { id: 'ritual_chimerism', name: 'Ritual Chimerism', max: 1, desc: 'Perform Chimerism Rituals (beasts, plants, shapeshifting).' },
    { id: 'spell_mimic', name: 'Spell Mimic', max: 10, desc: 'Learn up to SL+2 spells from beasts, monsters, and plants.' },
  ]},
  { id: 'darkblade', name: 'Darkblade', src: 'Core', ben: { hp: 5, martialMelee: true, martialArmor: true }, benText: '+5 Max HP, Martial Melee & Armor', skills: [
    { id: 'agony', name: 'Agony', max: 5, desc: 'After dealing damage to a creature with a Bond, recover SL*2 HP and SL*2 MP.' },
    { id: 'dark_blood', name: 'Dark Blood', max: 1, desc: 'Resistance to dark and poison damage.' },
    { id: 'heart_of_darkness', name: 'Heart of Darkness', max: 1, desc: 'Once per scene in Crisis, create a Bond of Hatred.' },
    { id: 'painful_lesson', name: 'Painful Lesson', max: 3, desc: 'After suffering damage, immediately Study attacker (+SL).' },
    { id: 'shadow_strike', name: 'Shadow Strike', max: 5, desc: 'Spend up to SL*5 HP to deal dark damage + extra damage equal to HP spent.' },
  ]},
  { id: 'elementalist', name: 'Elementalist', src: 'Core', ben: { mp: 5, ritualism: true }, benText: '+5 Max MP, Ritualism', skills: [
    { id: 'cataclysm', name: 'Cataclysm', max: 3, desc: 'Spend up to SL*10 extra MP on an offensive spell for +extra damage.' },
    { id: 'elemental_magic', name: 'Elemental Magic', max: 10, desc: 'Learn 1 Elementalist spell per SL.' },
    { id: 'magic_artillery', name: 'Magic Artillery', max: 3, desc: 'With an arcane weapon equipped, +SL to Magic Checks.' },
    { id: 'ritual_elementalism', name: 'Ritual Elementalism', max: 1, desc: 'Perform Elementalism Rituals (air, earth, fire, water).' },
    { id: 'spellblade', name: 'Spellblade', max: 4, desc: 'Channel single-target offensive spells through weapon attacks (+SL Acc).' },
  ]},
  { id: 'entropist', name: 'Entropist', src: 'Core', ben: { mp: 5, ritualism: true }, benText: '+5 Max MP, Ritualism', skills: [
    { id: 'absorb_mp', name: 'Absorb MP', max: 5, desc: 'After suffering damage, recover SL*2 MP.' },
    { id: 'entropic_magic', name: 'Entropic Magic', max: 10, desc: 'Learn 1 Entropist spell per SL.' },
    { id: 'lucky_seven', name: 'Lucky Seven', max: 1, desc: 'Once per session, replace a Check result with 7.' },
    { id: 'ritual_entropism', name: 'Ritual Entropism', max: 1, desc: 'Perform Entropism Rituals (time, space, cosmos, dark).' },
    { id: 'stolen_time', name: 'Stolen Time', max: 4, desc: '15 MP: Interfere with time (fill/erase Clock or grant extra turn).' },
  ]},
  { id: 'fury', name: 'Fury', src: 'Core', ben: { hp: 5, martialMelee: true, martialArmor: true }, benText: '+5 Max HP, Martial Melee & Armor', skills: [
    { id: 'adrenaline', name: 'Adrenaline', max: 5, desc: 'While in Crisis, deal +SL*2 extra damage.' },
    { id: 'frenzy', name: 'Frenzy', max: 1, desc: 'Brawling, dagger, flail, and thrown attacks crit on any matching pair (not 1s).' },
    { id: 'indomitable_spirit', name: 'Indomitable Spirit', max: 4, desc: 'When invoking a Trait/Bond, recover SL*5 HP, SL*5 MP, or cure 1 status.' },
    { id: 'provoke', name: 'Provoke', max: 5, desc: '5 MP: Opposed [MIG+WLP] (+SL) to inflict Enraged and draw aggro.' },
    { id: 'withstand', name: 'Withstand', max: 5, desc: 'When Guarding, recover SL*4 HP and boost MIG or WLP +1 die step.' },
  ]},
  { id: 'guardian', name: 'Guardian', src: 'Core', ben: { hp: 5, martialArmor: true, martialShield: true }, benText: '+5 Max HP, Martial Armor & Shield', skills: [
    { id: 'bodyguard', name: 'Bodyguard', max: 1, desc: 'While Guarding, intercept attacks targeting an ally.' },
    { id: 'defensive_mastery', name: 'Defensive Mastery', max: 5, desc: 'With shield or martial armor, reduce all damage taken by SL.' },
    { id: 'dual_shieldbearer', name: 'Dual Shieldbearer', max: 1, desc: 'Equip two shields simultaneously and attack with twin shields.' },
    { id: 'fortress', name: 'Fortress', max: 5, desc: 'Permanently increase Max HP by SL*3.', hpPerSL: 3 },
    { id: 'protect', name: 'Protect', max: 1, desc: 'Take the place of an ally targeted by an attack or spell.' },
  ]},
  { id: 'loremaster', name: 'Loremaster', src: 'Core', ben: { mp: 5 }, benText: '+5 Max MP', skills: [
    { id: 'flash_of_insight', name: 'Flash of Insight', max: 3, desc: 'On a Study Check of 13+, ask GM up to SL questions.' },
    { id: 'focused', name: 'Focused', max: 5, desc: 'Permanently increase Max MP by SL*3 and +SL to Open Checks.', mpPerSL: 3 },
    { id: 'knowledge_is_power', name: 'Knowledge is Power', max: 1, desc: 'Replace one Attribute in Accuracy Checks with INS.' },
    { id: 'quick_assessment', name: 'Quick Assessment', max: 6, desc: 'Start of conflict: spend up to SL*5 MP to reveal Traits/Affinities.' },
    { id: 'trained_memory', name: 'Trained Memory', max: 1, desc: 'Perfectly recall any scene visited in the past week.' },
  ]},
  { id: 'orator', name: 'Orator', src: 'Core', ben: { mp: 5 }, benText: '+5 Max MP', skills: [
    { id: 'condemn', name: 'Condemn', max: 4, desc: '5 MP: Opposed [INS+WLP] (+SL) to drain MP and inflict Dazed/Shaken.' },
    { id: 'encourage', name: 'Encourage', max: 6, desc: '5 MP: Ally recovers SL*10 HP and boosts one Attribute die step.' },
    { id: 'my_trust_in_you', name: 'My Trust in You', max: 2, desc: 'Spend 1 FP to let an ally reroll or add Bond strength (+SL*10 MP).' },
    { id: 'persuasive', name: 'Persuasive', max: 2, desc: 'Spend up to SL*20 MP on social Clock Checks for extra sections.' },
    { id: 'unexpected_ally', name: 'Unexpected Ally', max: 1, desc: '1 FP: Make a non-hostile creature helpful.' },
  ]},
  { id: 'rogue', name: 'Rogue', src: 'Core', ben: { ip: 2 }, benText: '+2 Max IP', skills: [
    { id: 'cheap_shot', name: 'Cheap Shot', max: 5, desc: '+SL*2 extra damage to targets suffering a status effect.' },
    { id: 'dodge', name: 'Dodge', max: 3, desc: 'With no shield & no martial armor, +SL to Defense.', defNoMartial: 1 },
    { id: 'high_speed', name: 'High Speed', max: 3, desc: 'Start of conflict: 10 MP for free Attack/Hinder/Objective (+SL).' },
    { id: 'see_you_later', name: 'See You Later', max: 1, desc: '1 FP: Vanish from a scene and reappear near an ally.' },
    { id: 'soul_steal', name: 'Soul Steal', max: 5, desc: 'Opposed [DEX+WLP] (+SL) to steal a Soul Treasure.' },
  ]},
  { id: 'sharpshooter', name: 'Sharpshooter', src: 'Core', ben: { hp: 5, martialRanged: true, martialShield: true }, benText: '+5 Max HP, Martial Ranged & Shield', skills: [
    { id: 'barrage', name: 'Barrage', max: 1, desc: '10 MP: Ranged attack gains Multi (2).' },
    { id: 'crossfire', name: 'Crossfire', max: 1, desc: '10 MP: Negate an enemy ranged attack.' },
    { id: 'hawkeye', name: 'Hawkeye', max: 5, desc: 'When Guarding, next ranged attack deals +SL*2 extra damage.' },
    { id: 'ranged_mastery', name: 'Ranged Weapon Mastery', max: 4, desc: '+SL to Accuracy Checks with ranged weapons.' },
    { id: 'warning_shot', name: 'Warning Shot', max: 4, desc: 'Deal 0 damage to inflict Shaken/Slow or drain SL*10 MP.' },
  ]},
  { id: 'spiritist', name: 'Spiritist', src: 'Core', ben: { mp: 5, ritualism: true }, benText: '+5 Max MP, Ritualism', skills: [
    { id: 'healing_power', name: 'Healing Power', max: 2, desc: 'Healing spells restore +SL*(number of Bonds) extra HP.' },
    { id: 'ritual_spiritism', name: 'Ritual Spiritism', max: 1, desc: 'Perform Spiritism Rituals (souls, spirits, light, emotions).' },
    { id: 'spiritual_magic', name: 'Spiritual Magic', max: 10, desc: 'Learn 1 Spiritist spell per SL.' },
    { id: 'support_magic', name: 'Support Magic', max: 1, desc: 'Casting on an ally with a Bond grants +Bond Strength to their next Check.' },
    { id: 'vismagus', name: 'Vismagus', max: 1, desc: 'Pay MP costs using HP (2 HP per 1 MP) if needed.' },
  ]},
  { id: 'tinkerer', name: 'Tinkerer', src: 'Core', ben: { ip: 2 }, benText: '+2 Max IP', skills: [
    { id: 'emergency_item', name: 'Emergency Item', max: 1, desc: 'Once per conflict in Crisis, free Inventory action.' },
    { id: 'gadgets', name: 'Gadgets', max: 5, desc: 'Unlock Alchemy, Infusions, or Magitech tiers.' },
    { id: 'potion_rain', name: 'Potion Rain', max: 2, desc: 'Split a Remedy or Elixir across up to SL+1 allies.' },
    { id: 'secret_formula', name: 'Secret Formula', max: 5, desc: 'Inventory items heal/deal +SL*5 extra.' },
    { id: 'visionary', name: 'Visionary', max: 5, desc: 'Reduce Project costs by SL*100z and +SL daily progress.' },
  ]},
  { id: 'wayfarer', name: 'Wayfarer', src: 'Core', ben: { ip: 2 }, benText: '+2 Max IP', skills: [
    { id: 'faithful_companion', name: 'Faithful Companion', max: 5, desc: 'Gain a loyal NPC companion.' },
    { id: 'resourceful', name: 'Resourceful', max: 4, desc: 'Regain SL IP after each travel roll.' },
    { id: 'tavern_talk', name: 'Tavern Talk', max: 3, desc: 'When resting in an inn, ask GM up to SL questions.' },
    { id: 'treasure_hunter', name: 'Treasure Hunter', max: 2, desc: 'Make travel discoveries on SL+1 or lower.' },
    { id: 'well_traveled', name: 'Well-Traveled', max: 1, desc: 'Reduce travel roll die size by one step.' },
  ]},
  { id: 'weaponmaster', name: 'Weaponmaster', src: 'Core', ben: { hp: 5, martialMelee: true, martialShield: true }, benText: '+5 Max HP, Martial Melee & Shield', skills: [
    { id: 'bladestorm', name: 'Bladestorm', max: 1, desc: '10 MP: Melee attack gains Multi (2).' },
    { id: 'bone_crusher', name: 'Bone Crusher', max: 4, desc: 'Deal 0 damage to inflict Dazed/Weak or drain SL*10 MP.' },
    { id: 'breach', name: 'Breach', max: 1, desc: '5 MP: Destroy target Resistance or Barrier.' },
    { id: 'counterattack', name: 'Counterattack', max: 1, desc: 'When missed by a melee attack (even roll), strike back for free.' },
    { id: 'melee_mastery', name: 'Melee Weapon Mastery', max: 4, desc: '+SL to Accuracy Checks with melee weapons.' },
  ]},
  // 4 HIGH FANTASY ATLAS CLASSES
  { id: 'chanter', name: 'Chanter', src: 'High Fantasy', ben: { mp: 5 }, benText: '+5 Max MP', skills: [
    { id: 'magichant', name: 'Magichant', max: 10, desc: 'Learn Keys & Tones to weave Verses (Low 10 / Med 20 / High 30 MP).' },
    { id: 'resonance', name: 'Resonance', max: 3, desc: 'When singing a Verse, recover SL*2 HP or MP.' },
    { id: 'sirens_song', name: "Siren's Song", max: 1, desc: 'Use [WLP+WLP] for Verses and captivate crowds.' },
    { id: 'sound_barrier', name: 'Sound Barrier', max: 5, desc: 'While singing, reduce elemental damage taken by SL*2.' },
    { id: 'vibrato', name: 'Vibrato', max: 1, desc: '5 MP: Extend a Verse to the next round.' },
  ]},
  { id: 'commander', name: 'Commander', src: 'High Fantasy', ben: { hp: 5, martialMelee: true, martialRanged: true }, benText: '+5 Max HP, Martial Melee & Ranged', skills: [
    { id: 'bishops_edict', name: "Bishop's Edict", max: 3, desc: '10 MP: Grant allies +SL to Magic Checks or resistance.' },
    { id: 'charging_cavalry', name: 'Charging Cavalry', max: 3, desc: '10 MP: After you attack, up to SL allies perform a free attack.' },
    { id: 'crushing_chariot', name: 'Crushing Chariot', max: 3, desc: '10 MP: Allies deal +SL*2 extra damage to a marked target.' },
    { id: 'kings_castle', name: "King's Castle", max: 3, desc: '10 MP: Swap positions/targets and grant +SL DEF to an ally.' },
    { id: 'queens_gambit', name: "Queen's Gambit", max: 5, desc: 'After attacking, fill/erase a Clock or let an ally act immediately.' },
  ]},
  { id: 'dancer', name: 'Dancer', src: 'High Fantasy', ben: { choiceHpMp: true }, benText: '+5 Max HP OR +5 Max MP', skills: [
    { id: 'dance', name: 'Dance', max: 10, desc: 'Learn Dances (10 MP, or 5 MP when chaining).' },
    { id: 'follow_my_lead', name: 'Follow My Lead', max: 1, desc: '10 MP: Share Dance benefits with a bonded ally.' },
    { id: 'frenetic_footwork', name: 'Frenetic Footwork', max: 2, desc: '+SL*2 to Opposed Checks for acrobatics/speed while dancing.' },
    { id: 'quick_change', name: 'Quick-Change', max: 1, desc: 'After performing a dance, free Equipment action.' },
    { id: 'wardancer', name: 'Wardancer', max: 5, desc: 'While dancing, +SL extra damage with attacks or arcane spells.' },
  ]},
  { id: 'symbolist', name: 'Symbolist', src: 'High Fantasy', ben: { ip: 2 }, benText: '+2 Max IP', skills: [
    { id: 'magic_flash', name: 'Magic Flash', max: 1, desc: '2 IP: Apply a Symbol as a free action when hitting with an attack.' },
    { id: 'mirage', name: 'Mirage', max: 1, desc: 'Create illusory duplicates or hide Symbols on objects.' },
    { id: 'personal_touch', name: 'Personal Touch', max: 5, desc: 'Max active Symbols becomes SL+1 and enhances Symbol effects.' },
    { id: 'symbolism', name: 'Symbolism', max: 5, desc: 'Learn 2 Symbols per SL. Spend 2 IP to inscribe a Symbol.' },
    { id: 'symbolic_connection', name: 'Symbolic Connection', max: 1, desc: 'Sense location and status of any creature bearing your Symbol.' },
  ]},
];

export const HEROIC_SKILLS_DB = [
  { id: 'hope', name: 'Hope', src: 'Core', req: 'Spiritist', desc: '40 MP: Revive a Surrendered PC on the scene with HP equal to their Crisis.' },
  { id: 'volcano', name: 'Volcano', src: 'Core', req: 'Elementalist', desc: '40 MP: Deal 50 fire dmg to 1 foe or 30 to all foes (ignores Resistances/Immunities).' },
  { id: 'monkey_grip', name: 'Monkey Grip', src: 'Core', req: 'Fury', desc: 'Equip 2H flail/heavy/spear/sword in 1 hand; +5 dmg ignoring Resistances.' },
  { id: 'unbreakable', name: 'Unbreakable', src: 'Core', req: 'Guardian', desc: 'Once per scene when reduced to 0 HP, drop to 1 HP instead.' },
  { id: 'bimagus', name: 'Bimagus', src: 'High Fantasy', req: '2 Caster Classes', desc: 'Cast two spells back-to-back in one action.' },
  { id: 'grand_summoning', name: 'Grand Summoning', src: 'High Fantasy', req: 'Arcanist Lv 30+', desc: 'Summon an Arcanum as an independent creature on the battlefield.' },
  { id: 'power_chord', name: 'Power Chord', src: 'High Fantasy', req: 'Chanter', desc: 'Double MP or 1 FP on Med/High Verse: allies crit on any matching pair.' },
  { id: 'paso_doble', name: 'Paso Doble', src: 'High Fantasy', req: 'Dancer', desc: 'While in Crisis, ignore MP cost of Follow My Lead.' },
  { id: 'ritual_seals', name: 'Ritual Seals', src: 'High Fantasy', req: 'Symbolist', desc: 'Store a Ritual (<=60 MP) inside a triggerable Ritual Seal.' },
];

export const CHANTER_KEYS = [
  { id: 'flame', name: 'Flame', type: 'fire', status: 'shaken', attr: 'MIG', rec: 'HP' },
  { id: 'frost', name: 'Frost', type: 'ice', status: 'weak', attr: 'WLP', rec: 'MP' },
  { id: 'iron', name: 'Iron', type: 'physical', status: 'slow', attr: 'WLP', rec: 'MP' },
  { id: 'radiance', name: 'Radiance', type: 'light', status: 'dazed', attr: 'INS', rec: 'HP' },
  { id: 'shadow', name: 'Shadow', type: 'dark', status: 'weak', attr: 'DEX', rec: 'MP' },
  { id: 'stone', name: 'Stone', type: 'earth', status: 'dazed', attr: 'MIG', rec: 'HP' },
  { id: 'thunder', name: 'Thunder', type: 'bolt', status: 'shaken', attr: 'DEX', rec: 'HP' },
  { id: 'wind', name: 'Wind', type: 'air', status: 'slow', attr: 'INS', rec: 'MP' },
];
export const CHANTER_TONES = [
  { id: 'calm', name: 'Calm', desc: 'Recover 10 + 2×WLP die of Key Recovery.' },
  { id: 'energetic', name: 'Energetic', desc: '+1 section on Clocks using Key Attribute.' },
  { id: 'frantic', name: 'Frantic', desc: 'Deal 2×WLP die of Key Damage.' },
  { id: 'haunting', name: 'Haunting', desc: 'Inflict Key Status & strip Key Resistance.' },
  { id: 'lively', name: 'Lively', desc: 'Boost Key Attribute +1 die step.' },
  { id: 'menacing', name: 'Menacing', desc: 'Next damage target suffers becomes Key Type.' },
  { id: 'solemn', name: 'Solemn', desc: 'Cure Key Status & grant Key Resistance.' },
];
export const DANCER_DANCES = ['Angel Dance', 'Maenad Dance', 'Myrmidon Dance', 'Nightmare Dance', 'Ouroboros Dance', 'Peacock Dance', 'Phoenix Dance', 'Yeti Dance'];
export const SYMBOL_TYPES = ['Binding', 'Creation', 'Despair', 'Destiny', 'Elements', 'Growth', 'Metamorphosis', 'Prosperity', 'Protection', 'Rebellion', 'Truth'];
