// Detailed Fabula Ultima (Core v1.1 + High Fantasy Atlas) rules tooltips

export const RULES_GLOSSARY = {
  hp: {
    title: 'Hit Points (HP)',
    subtitle: 'Health & Endurance',
    formula: 'Max HP = (5 × base Might) + Level + class & skill bonuses',
    bullets: [
      'When your HP reaches half of your Max HP or lower, you enter Crisis.',
      'At 0 HP, you do not automatically die: choose to Surrender (gain 2 FP, suffer a narrative consequence) or Sacrifice (heroic death with lasting world impact).',
      'Resting at an inn or using a Magic Tent (4 IP) restores full HP.',
    ],
  },
  crisis: {
    title: 'Crisis',
    subtitle: 'Threshold: HP ≤ half Max HP (rounded down)',
    formula: 'Crisis = floor(Max HP / 2)',
    bullets: [
      'Signals your hero is pushed to the brink in battle.',
      'Triggers Crisis-specific skills (e.g. Adrenaline, Emergency Arcanum, Heart of Darkness) and many Zero Power clocks.',
      'Leaves Crisis as soon as healing raises your HP above the threshold.',
    ],
  },
  mp: {
    title: 'Mind Points (MP)',
    subtitle: 'Magical & Mental Stamina',
    formula: 'Max MP = (5 × base Willpower) + Level + class & skill bonuses',
    bullets: [
      'Spent to cast Spells, perform Rituals, sing Chanter Verses, activate Dances, and fuel special Skills.',
      'Multi-target spells cost (MP × number of targets).',
      'Recover MP by resting, drinking an Elixir (3 IP = +50 MP), or using class skills.',
    ],
  },
  ip: {
    title: 'Inventory Points (IP)',
    subtitle: 'Abstract Adventuring Supplies',
    formula: 'Max IP = 6 + class & skill bonuses',
    bullets: [
      'Represents potions, tonics, shards, and gear without tedious item counting.',
      'Common uses: Remedy (3 IP: +50 HP), Elixir (3 IP: +50 MP), Tonic (2 IP: cure all statuses), Elemental Shard (2 IP: 10 elemental dmg), Magic Tent (4 IP: wilderness rest).',
      'Refill missing IP at settlements for 10 Zenit per IP.',
    ],
  },
  fp: {
    title: 'Fabula Points (FP)',
    subtitle: 'Heroic Narrative Currency',
    formula: 'Start each hero with 3 FP',
    bullets: [
      'Invoke a Trait (1 FP): After a non-Fumble Check, reroll one or both dice if your Identity, Theme, or Origin applies.',
      'Invoke a Bond (1 FP): After a Check, add a relevant Bond’s Strength (+1 to +3) to the total.',
      'Alter the Story (1 FP): Introduce a helpful narrative detail, coincidence, or clue with GM approval.',
      'Earn +1 FP whenever you roll a Fumble (1+1), when a Villain enters a scene, or upon Surrender (+2 FP).',
    ],
  },
  zenit: {
    title: 'Zenit (z)',
    subtitle: 'Standard World Currency',
    bullets: [
      'Used to purchase weapons, armor, shields, and services.',
      'Recharge Inventory Points in town at 10 Zenit per IP.',
      'High Fantasy Custom Weapon Forge costs 300z base (+100z for a Transforming second form).',
    ],
  },
  xp: {
    title: 'Experience Points (XP)',
    subtitle: 'Character Advancement',
    formula: 'Session XP = 5 + Ultima Points spent + floor(Party FP spent / Party Size)',
    bullets: [
      'Every 10 XP automatically grants +1 Character Level (up to Level 50).',
      'On level up, gain 1 Class Level (and 1 Skill Level in that class), +1 Max HP, and +1 Max MP.',
      'At Levels 20 and 40, permanently increase one Attribute die size by 1 step (max d12).',
    ],
  },
  identity: {
    title: 'Identity',
    subtitle: 'Core Character Trait',
    bullets: [
      'A short phrase summarizing who your hero is right now — their role, calling, and personality.',
      'Spend 1 Fabula Point after a non-Fumble Check to Invoke your Identity and reroll one or both dice.',
      'Your Identity can evolve over the campaign as your character grows.',
    ],
  },
  theme: {
    title: 'Theme',
    subtitle: 'Core Emotional Drive',
    bullets: [
      'A single word capturing your hero’s deepest motivation or inner conflict (e.g. Duty, Mercy, Doubt, Ambition).',
      'Can be Invoked with 1 Fabula Point to reroll Checks whenever that drive is at stake.',
      'Often challenged by Villains and Bonds during major story beats.',
    ],
  },
  origin: {
    title: 'Origin',
    subtitle: 'Homeland & Background',
    bullets: [
      'Where your hero comes from — a kingdom, wilderness, order, or culture.',
      'Can be Invoked with 1 Fabula Point to reroll Checks involving local knowledge, contacts, or upbringing.',
    ],
  },
  dex: {
    title: 'Dexterity (DEX)',
    subtitle: 'Agility, Reflexes & Precision (d6–d12)',
    bullets: [
      'Used for stealth, acrobatics, thievery, and most Bow, Dagger, Firearm, Sword, and Thrown Accuracy Checks.',
      'Sets your base Defense (DEF) when wearing non-fixed armor.',
      'Reduced by 1 die step while Slow or Enraged (minimum d6).',
    ],
  },
  ins: {
    title: 'Insight (INS)',
    subtitle: 'Perception, Intellect & Focus (d6–d12)',
    bullets: [
      'Used for Study actions, investigation, crafting, tactical checks, and Magic Checks ([INS + WLP]).',
      'Always determines your base Magic Defense (M.DEF).',
      'Reduced by 1 die step while Dazed or Enraged (minimum d6).',
    ],
  },
  mig: {
    title: 'Might (MIG)',
    subtitle: 'Strength, Endurance & Toughness (d6–d12)',
    bullets: [
      'Determines base Max HP (5 × base Might).',
      'Used for Heavy, Brawling, Spear, and Sword Accuracy Checks as well as feats of strength.',
      'Reduced by 1 die step while Weak or Poisoned (minimum d6).',
    ],
  },
  wlp: {
    title: 'Willpower (WLP)',
    subtitle: 'Resolve, Charisma & Spirit (d6–d12)',
    bullets: [
      'Determines base Max MP (5 × base Willpower).',
      'Used for persuasion, leadership, resisting fear, and Spell Magic Checks ([INS + WLP]).',
      'Reduced by 1 die step while Shaken or Poisoned (minimum d6).',
    ],
  },
  statuses: {
    title: 'Status Effects',
    subtitle: 'Temporary Attribute Penalties',
    bullets: [
      'Each active status lowers its listed Attribute die size by 1 step (d12 → d10 → d8 → d6, minimum d6).',
      'Penalties immediately affect rolls, Defense (if DEX drops), and Magic Defense (if INS drops), but do NOT lower Max HP or Max MP.',
      'Cleared by a Tonic (2 IP), Cleanse spell, or resting.',
    ],
  },
  def: {
    title: 'Defense (DEF)',
    subtitle: 'Physical Evasion & Armor',
    formula: 'DEF = current DEX + Armor bonus (or Armor fixed value) + Shield & Skill bonuses',
    bullets: [
      'Enemies must roll a total equal to or higher than your DEF on Accuracy Checks to hit you.',
      'If your armor uses DEX, becoming Slow or Enraged also lowers your DEF.',
      'Fixed-DEF martial armor (e.g. Runic Plate) ignores DEX penalties.',
    ],
  },
  mdef: {
    title: 'Magic Defense (M.DEF)',
    subtitle: 'Resistance to Offensive Spells',
    formula: 'M.DEF = current INS + Armor, Shield & Skill bonuses',
    bullets: [
      'Enemies must meet or beat your M.DEF on Magic Checks ([INS + WLP]) to hit you with Offensive Spells (⚡).',
      'Becoming Dazed or Enraged lowers your current INS and therefore lowers M.DEF.',
    ],
  },
  init: {
    title: 'Initiative (INIT)',
    subtitle: 'Conflict Turn Order Modifier',
    formula: 'Group Initiative Check = [DEX + INS] + INIT modifier',
    bullets: [
      'At the start of a Conflict, one hero rolls a Group Check against the enemy leader to decide which side acts first.',
      'Heavy armor and large shields apply negative Initiative penalties.',
    ],
  },
  bonds: {
    title: 'Bonds',
    subtitle: 'Emotional Ties (Max 6 Bonds)',
    formula: 'Bond Strength = number of active emotional pairs (1 to 3)',
    bullets: [
      'Pick at most one feeling from each opposing pair: Admiration/Inferiority, Loyalty/Mistrust, Affection/Hatred.',
      'Spend 1 Fabula Point after a Check to add a relevant Bond’s Strength (+1 to +3) to the Result.',
      'Bonds also fuel Teamwork Checks, Darkblade/Orator skills, and character drama.',
    ],
  },
  roller: {
    title: 'Attribute Checks',
    subtitle: 'Core 2-Die Resolution System',
    formula: 'Result = Die 1 + Die 2 + Modifiers',
    bullets: [
      'Roll two Attribute dice (same or different, e.g. [INS + WLP] or [DEX + DEX]) and add flat modifiers.',
      'Critical Success: Matching numbers of 6 or higher (e.g. 6+6, 8+8) automatically succeed and grant an Opportunity!',
      'Fumble: Rolling 1+1 automatically fails, cannot be rerolled with FP, and awards you +1 Fabula Point.',
    ],
  },
  hr: {
    title: 'High Roll (HR)',
    subtitle: 'Damage & Effect Potency',
    formula: 'HR = higher of the two dice rolled on the Check',
    bullets: [
      'Weapon and Offensive Spell damage equals [HR + bonus] (e.g. HR + 6 physical).',
      'On a hit, resistances halve damage, vulnerabilities double damage, and immunities negate damage.',
    ],
  },
  classes: {
    title: 'Classes & Skill Level (SL)',
    subtitle: 'Multi-Class Hero Building',
    bullets: [
      'Heroes begin at Level 5 split across 2 or 3 classes and can hold at most 3 non-mastered classes at once.',
      'Each class caps at Level 10 (Mastered), which unlocks a Heroic Skill and frees up a non-mastered slot.',
      'Investing in a skill raises its Skill Level (SL), directly scaling effects marked with SL.',
    ],
  },
  zeroPower: {
    title: 'Zero Power',
    subtitle: 'High Fantasy Atlas Limit Break',
    bullets: [
      'A signature heroic maneuver charged via a 6-section Zero Clock.',
      'Whenever your chosen Zero Trigger happens in play, fill sections on the clock.',
      'Once all 6 sections are filled, unleash your Zero Effect for free and reset the clock to 0.',
    ],
  },
  quirk: {
    title: 'Quirk',
    subtitle: 'High Fantasy Atlas Optional Trait',
    bullets: [
      'A unique supernatural origin, curse, relic, or destiny chosen during character creation.',
      'Grants specialized mechanical twists and campaign story hooks alongside your core Traits.',
    ],
  },
  clocks: {
    title: 'Campaign & Scene Clocks',
    subtitle: 'Visual Progress & Danger Trackers',
    bullets: [
      'Clocks have 4, 6, 8, 10, or 12 sections representing long-term Objectives, Rituals, or escalating Threats.',
      'Successful Checks fill sections (often 1–3 based on Result or High Roll); when full, the event resolves.',
    ],
  },
};
