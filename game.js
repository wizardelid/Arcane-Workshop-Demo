// =========================================================================
// ARCANE WORKSHOP — 3-DAY WEB DEMO CONFIG (edit these two lines anytime)
// Playtest / feedback link used by the End-of-Demo modal CTA button:
const DEMO_CTA_URL = 'https://wizard-elid.itch.io/arcane-workshop-demo';
// Demo mode flag (locks Act II–III behind Full Version teasers):
const DEMO_MODE = true;
// =========================================================================
const SAVE_KEY = 'arcane_workshop_demo_v1';
const DEMO_PLAYABLE_CONTRACT_TIERS = ['early', 'mid'];
const OFFLINE_EFFICIENCY_BASE = 0.40;
const LOG_ZERO = -1e9;
const LOG_STAR_GOAL = 308.0;
const BASE_MAX_ORBS_PER_RUN = 2;
const MW_MPS_THRESHOLD = 5e12;
const MW_RATE_BASE = 0.065;

// Staff & Arcane Research constants
const BASE_MAX_STAFF = 15;
const CHARTER_BONUS_STAFF = 5;
const STAFF_BASE_COST = 120;
const STAFF_COST_MULT = 2.6;
const FABRICATOR_BASE_MPS = 2;

// Prestige thresholds & exponents
const TOME_UNLOCK = 1200000;
const TOME_EXPONENT = 0.40;
const AE_UNLOCK = 3e13;
const AE_EXPONENT = 0.62;

// Wizard Power: each point adds +2.5% Arcane Materials production (v0.7 buff from +1.5%)
const POWER_PER_POINT = 0.025;
// Wizard Power: each point adds +0.6% Arcane Research speed (v0.7 buff from +0.4%)
const POWER_RESEARCH_PER_POINT = 0.006;

// Spell slots: 1 at start, +1 from Research (Second Focus Slot), +1 from Aether (Third Focus Slot)
const BASE_SPELL_SLOTS = 1;
const MAX_SPELL_SLOTS = 3;
const MAX_SPELL_RANK = 5;

// Buy modes for Workshop stations
const BUY_MODES = ['1', '10', '25', 'max'];
const STEWARD_MODES = ['balanced', 'artisan', 'scholar'];

// Milestones strictly at 25, 50, 100, 200, 300, 400, 500 (each grants 1.5x)
const STATION_MILESTONES = [25, 50, 100, 200, 300, 400, 500];

// 8 crafted stations: 4 Tailoring (cloth) + 4 Woodcraft (wood). Stations 7 & 8 unlock via Research.
const STATIONS_DATA = [
  { id: 'hat', name: 'Spellwoven Hat', craft: 'cloth', discoveryId: 'relic_cap', baseCost: 10, growth: 1.290, baseProd: 0.153846, desc: 'A pointed hat stitched with faintly glowing thread.' },
  { id: 'chest', name: 'Runed Chest', craft: 'wood', discoveryId: 'orb_gilded', baseCost: 120, growth: 1.312, baseProd: 1.84615, desc: 'A sturdy chest carved with storage runes.' },
  { id: 'cloak', name: 'Enchanted Cloak', craft: 'cloth', discoveryId: 'relic_cloak', baseCost: 1500, growth: 1.334, baseProd: 21.5385, desc: 'A travelling cloak woven with minor wards.' },
  { id: 'staff', name: 'Leyline Staff', craft: 'wood', discoveryId: 'relic_staff', baseCost: 20000, growth: 1.356, baseProd: 253.846, desc: 'A staff core-bored to channel leyline flow.' },
  { id: 'tapestry', name: 'Arcane Tapestry', craft: 'cloth', discoveryId: 'orb_looms', baseCost: 280000, growth: 1.378, baseProd: 3000, desc: 'A wall hanging whose patterns hum with mana.' },
  { id: 'lectern', name: 'Gilded Lectern', craft: 'wood', discoveryId: 'orb_ink', baseCost: 4200000, growth: 1.400, baseProd: 36923.1, desc: 'A gold-leafed lectern for reading grimoires.' },
  { id: 'vestments', name: 'Astral Vestments', craft: 'cloth', discoveryId: 'orb_regent', baseCost: 68000000, growth: 1.422, baseProd: 476922, requiresTech: 'tech_astral_tailoring', desc: 'Ceremonial robes threaded with starlight. Unlocked via Astral Tailoring research.' },
  { id: 'wardrobe', name: 'Celestial Wardrobe', craft: 'wood', discoveryId: 'relic_wardrobe', baseCost: 1200000000, growth: 1.444, baseProd: 6.46154e+06, requiresTech: 'tech_celestial_joinery', desc: 'A wardrobe that opens onto the celestial sky. Unlocked via Celestial Joinery research.' }
];

// Arcane Tome upgrades (2 Archive unlocks + 6 core Workshop/Tome upgrades)
const TOME_UPGRADES_DATA = [
  {
    id: 'tome_archives_1',
    section: 'archive',
    name: 'Arcane Archives I',
    maxRank: 1,
    baseCost: 15,
    costMult: 1,
    desc: 'Unlocks Tier 2 Arcane Research (4 new breakthroughs, including Spell Slot #2 and Astral Vestments).',
    effectText: (r) => (r > 0 || (state.aeUpgrades && state.aeUpgrades.ae_eternal > 0)) ? 'Unlocked: Tier 2 Research available' : 'Unlocks 4 Tier 2 Researches'
  },
  {
    id: 'tome_archives_2',
    section: 'archive',
    name: 'Arcane Archives II',
    maxRank: 1,
    baseCost: 50,
    costMult: 1,
    requires: 'tome_archives_1',
    desc: 'Unlocks Tier 3 Arcane Research (4 final breakthroughs, including Celestial Wardrobe and Aetheric Thesis).',
    effectText: (r) => (r > 0 || (state.aeUpgrades && state.aeUpgrades.ae_eternal > 0)) ? 'Unlocked: Tier 3 Research available' : 'Requires Arcane Archives I'
  },
  {
    id: 'tome_1',
    section: 'upgrade',
    num: 1,
    name: 'Etched Calipers',
    maxRank: 20,
    baseCost: 1,
    costMult: 1.45,
    desc: 'Adds +10% Arcane Materials gain per rank (up to +200% at rank 20).',
    effectText: (r) => 'Current: +' + (r * 10) + '% (' + (1 + r * 0.1).toFixed(2) + 'x)'
  },
  {
    id: 'tome_2',
    section: 'upgrade',
    num: 2,
    name: 'Folio Indexing',
    maxRank: 5,
    baseCost: 2,
    costMult: 2.5,
    desc: 'Unspent Tomes boost Arcane Materials with diminishing returns: +15% x (unspent Tomes)^0.35 per rank.',
    effectText: (r) => 'Current: +' + ((getUnspentTomeBonusMultiplier() - 1) * 100).toFixed(1) + '% from ' + formatNum(state.tomes) + ' unspent Tomes (+' + (r * 15) + '% x Tomes^0.35)'
  },
  {
    id: 'tome_3',
    section: 'upgrade',
    num: 3,
    name: 'Glyph Lattice',
    maxRank: 50,
    baseCost: 3,
    costMult: 1.32,
    desc: 'Adds +10% Arcane Materials gain per rank (up to +500% at rank 50).',
    effectText: (r) => 'Current: +' + (r * 10) + '% (' + (1 + r * 0.1).toFixed(2) + 'x)'
  },
  {
    id: 'tome_4',
    section: 'upgrade',
    num: 4,
    name: 'Master Apprenticeship',
    maxRank: 15,
    baseCost: 4,
    costMult: 1.75,
    desc: 'Boosts all Staff output (Fabricator Materials, station bonus & Researcher speed) by +10% per rank.',
    effectText: (r) => 'Current: +' + (r * 10) + '% Staff output'
  },
  {
    id: 'tome_5',
    section: 'upgrade',
    num: 5,
    name: 'Scriptorium Press',
    maxRank: 10,
    baseCost: 8,
    costMult: 2.2,
    desc: 'Increases Arcane Tomes gained on prestige by +15% per rank.',
    effectText: (r) => 'Current: +' + (r * 15) + '% Tome gain'
  },
  {
    id: 'tome_6',
    section: 'upgrade',
    num: 6,
    name: 'Master Schematic',
    maxRank: 10,
    baseCost: 120,
    costMult: 2.4,
    desc: 'Multiplies all Workshop Station output by 1.25x per rank.',
    effectText: (r) => 'Current: ' + Math.pow(1.25, r).toFixed(2) + 'x'
  }
];

// Spells: unlocked with Tomes at Rank 1, upgradeable up to Rank 5 via Aether's Spell Empowerment.
const SPELLS_DATA = [
  { id: 'spell_loom', num: 1, name: 'Loom Surge', cost: 2, cloth: 0.20, desc: '+20% Tailoring (Cloth) station output at Rank 1 (+50% base effect per extra rank).' },
  { id: 'spell_timber', num: 2, name: "Timberwright's Focus", cost: 4, wood: 0.20, desc: '+20% Woodcraft (Wood) station output at Rank 1 (+50% base effect per extra rank).' },
  { id: 'spell_merchant', num: 3, name: "Merchant's Glamour", cost: 8, gold: 0.25, desc: '+25% Arcane Gold gain at Rank 1 (+50% base effect per extra rank).' },
  { id: 'spell_scribe', num: 4, name: "Scribe's Insight", cost: 16, tomes: 0.15, desc: '+15% Arcane Tome gain at Rank 1 (+50% base effect per extra rank).' },
  { id: 'spell_rhythm', num: 5, name: 'Workshop Rhythm', cost: 32, all: 0.12, staff: 0.15, desc: '+12% all Arcane Materials and +15% Staff output at Rank 1 (+50% base effect per extra rank).' },
  { id: 'spell_aether', num: 6, name: 'Aetheric Resonance', cost: 64, ae: 0.15, all: 0.10, desc: '+15% Aether Essence gain and +10% all Arcane Materials at Rank 1 (+50% base effect per extra rank).' }
];

// Aether Essence upgrades: Automation, Spell Slot #3, Spell Empowerment, and Eternal Archives permanence.
const AE_UPGRADES_DATA = [
  {
    id: 'ae_1',
    name: 'Aether Infusion',
    maxRank: 1,
    baseCost: 1,
    costMult: 1,
    desc: 'Doubles (2x) all Arcane Materials gain and triples (3x) Arcane Research speed.',
    effectText: (r) => (r > 0 ? 'Active (2.00x)' : 'Inactive (1.00x)')
  },
  {
    id: 'ae_auto_1',
    name: 'Apprentice Loom & Bench',
    maxRank: 1,
    baseCost: 1,
    costMult: 1,
    automation: ['hat', 'chest'],
    desc: 'Automation: buys 1 Spellwoven Hat (Cloth) and 1 Runed Chest (Wood) every second.',
    effectText: (r) => (r > 0 ? (isAutoEnabled('ae_auto_1') ? 'Automation ON' : 'Automation OFF') : 'Locked')
  },
  {
    id: 'ae_auto_staff',
    name: 'Staff Steward',
    maxRank: 1,
    baseCost: 2,
    costMult: 1,
    automation: 'staff',
    desc: 'Automation: automatically hires Staff from the Shop when affordable and assigns them by your chosen mode (Balanced / Artisan / Scholar).',
    effectText: (r) => (r > 0 ? (isAutoEnabled('ae_auto_staff') ? 'Automation ON (' + formatStewardMode(state.stewardMode) + ')' : 'Automation OFF') : 'Locked')
  },
  {
    id: 'ae_2',
    name: 'Essence Resonance',
    maxRank: 10,
    baseCost: 2,
    costMult: 1.8,
    desc: 'Strengthens the unspent Aether Essence synergy bonus by +15% per rank.',
    effectText: (r) => 'Synergy Boost: +' + (r * 15) + '%'
  },
  {
    id: 'ae_auto_2',
    name: 'Journeyman Tailory & Mill',
    maxRank: 1,
    baseCost: 2,
    costMult: 1,
    automation: ['cloak', 'staff'],
    desc: 'Automation: buys 1 Enchanted Cloak (Cloth) and 1 Leyline Staff (Wood) every second.',
    effectText: (r) => (r > 0 ? (isAutoEnabled('ae_auto_2') ? 'Automation ON' : 'Automation OFF') : 'Locked')
  },
  {
    id: 'ae_3',
    name: 'Tome Preservation',
    maxRank: 5,
    baseCost: 3,
    costMult: 2.2,
    desc: 'Start every Aether Ascension with 10 Arcane Tomes per rank.',
    effectText: (r) => 'Starting Tomes: ' + (r * 10)
  },
  {
    id: 'ae_slot3',
    name: 'Third Focus Slot',
    maxRank: 1,
    baseCost: 4,
    costMult: 1,
    desc: 'Permanently unlocks Spell Slot #3 (stacks with Second Focus Slot from Research for 3 total slots).',
    effectText: (r) => 'Current Spell Slots: ' + getMaxSpellSlots() + ' / ' + MAX_SPELL_SLOTS
  },
  {
    id: 'ae_auto_3',
    name: 'Master Weaver & Joiner',
    maxRank: 1,
    baseCost: 4,
    costMult: 1,
    automation: ['tapestry', 'lectern'],
    desc: 'Automation: buys 1 Arcane Tapestry (Cloth) and 1 Gilded Lectern (Wood) every second.',
    effectText: (r) => (r > 0 ? (isAutoEnabled('ae_auto_3') ? 'Automation ON' : 'Automation OFF') : 'Locked')
  },
  {
    id: 'ae_spell_amp',
    name: 'Spell Empowerment',
    maxRank: 4,
    baseCost: 5,
    costMult: 2.5,
    desc: 'Raises max Spell rank by +1 per rank (up to Rank 5), allowing Spells to be upgraded with Tomes for +50% base effect per extra rank.',
    effectText: (r) => 'Max Spell Rank: ' + (1 + r) + ' / ' + MAX_SPELL_RANK
  },
  {
    id: 'ae_4',
    name: 'Aether Siphon',
    maxRank: 10,
    baseCost: 6,
    costMult: 2.0,
    desc: 'Increases Arcane Tome gain by +25% per rank.',
    effectText: (r) => 'Current: +' + (r * 25) + '% Tome gain'
  },
  {
    id: 'ae_6',
    name: 'Passive Tomes',
    maxRank: 5,
    baseCost: 6,
    costMult: 2.4,
    desc: 'Generates 1% of your pending Arcane Tomes per second passively per rank (max 5%/sec).',
    effectText: (r) => 'Current: ' + r + '% pending Tomes/sec'
  },
  {
    id: 'ae_auto_4',
    name: 'Astral Fabricator',
    maxRank: 1,
    baseCost: 6,
    costMult: 1,
    automation: ['vestments', 'wardrobe'],
    desc: 'Automation: buys 1 Astral Vestments (Cloth) and 1 Celestial Wardrobe (Wood) every second once researched.',
    effectText: (r) => (r > 0 ? (isAutoEnabled('ae_auto_4') ? 'Automation ON' : 'Automation OFF') : 'Locked')
  },
  {
    id: 'ae_7',
    name: 'Arcane Mastery',
    maxRank: 5,
    baseCost: 10,
    costMult: 2.6,
    desc: 'Multiplies all Workshop Station output by 1.5x per rank.',
    effectText: (r) => 'Current: ' + Math.pow(1.5, r).toFixed(2) + 'x'
  },
  {
    id: 'ae_eternal',
    name: 'Eternal Archives',
    maxRank: 1,
    baseCost: 12,
    costMult: 1,
    eternal: true,
    desc: 'Permanently keeps Arcane Archives I & II and all 12 Research breakthroughs (including Spell Slot #2 and Stations 7 & 8) unlocked across every Aether Ascension.',
    effectText: (r) => (r > 0 ? 'Permanent: All Archives & 12 Researches kept' : 'Unlocks permanent Archives & Researches')
  },
  {
    id: 'ae_8',
    name: 'Astral Catalyst',
    maxRank: 10,
    baseCost: 15,
    costMult: 2.3,
    desc: 'Increases Aether Essence gain on ascension by +20% per rank.',
    effectText: (r) => 'Current: +' + (r * 20) + '% AE gain'
  },
  {
    id: 'ae_no_reset',
    name: 'Aetheric Mastery',
    maxRank: 1,
    baseCost: 150,
    costMult: 1,
    mastery: true,
    desc: 'Tomes Prestiges and Aether Ascensions no longer reset anything—claim additional Tomes and AE in place while keeping your entire workshop, Research, Spells, and Discoveries intact. Persists across Masterwork Resets.',
    effectText: (r) => (r > 0 ? 'Active: Tomes & AE claim in place (no reset)' : 'Eliminates Tomes & Aether resets')
  }
];

const AUTOMATION_IDS = AE_UPGRADES_DATA.filter(u => u.automation).map(u => u.id);

// Arcane Shop: bought with Arcane Gold. Reset on Aether ascension only.
const SHOP_DATA = [
  { id: 'shop_tea', name: "Enchanted Tea Set", maxRank: 12, baseCost: 90, costMult: 1.55, power: 1, gold: 0.05, desc: '+1 Wizard Power and +5% Arcane Gold per rank.' },
  { id: 'shop_owl', name: 'Owl Familiar', maxRank: 12, baseCost: 240, costMult: 1.65, power: 1, all: 0.04, desc: '+1 Wizard Power and +4% all Arcane Materials per rank.' },
  { id: 'shop_mannequin', name: "Tailor's Mannequin", maxRank: 10, baseCost: 720, costMult: 1.8, power: 2, cloth: 0.08, desc: '+2 Wizard Power and +8% Tailoring (Cloth) output per rank.' },
  { id: 'shop_workbench', name: "Carver's Workbench", maxRank: 10, baseCost: 720, costMult: 1.8, power: 2, wood: 0.08, desc: '+2 Wizard Power and +8% Woodcraft (Wood) output per rank.' },
  { id: 'shop_library', name: 'Arcane Library', maxRank: 10, baseCost: 2400, costMult: 2.0, power: 3, all: 0.05, desc: '+3 Wizard Power and +5% all Arcane Materials per rank.' },
  { id: 'shop_study', name: 'Floating Study', maxRank: 8, baseCost: 9000, costMult: 2.3, power: 5, gold: 0.10, desc: '+5 Wizard Power and +10% Arcane Gold per rank.' },
  { id: 'shop_spire', name: "Master's Spire", maxRank: 6, baseCost: 36000, costMult: 2.8, power: 8, all: 0.08, desc: '+8 Wizard Power and +8% all Arcane Materials per rank.' }
];

// 12 Arcane Research Breakthroughs in 3 Tiers of 4
const RESEARCH_TECHS_DATA = [
  // Tier 1 (unlocked automatically on 1st Tomes Prestige)
  {
    id: 'tech_fabrication',
    tier: 1,
    name: 'Focused Fabrication',
    cost: 1500,
    desc: 'Doubles Staff base Fabrication output (2x base Materials/sec per Fabricator).',
    effectText: (owned) => owned ? 'Active: 2x Staff base Fabrication output' : 'Unlock: 2x Staff base Fabrication output'
  },
  {
    id: 'tech_scriptorium',
    tier: 1,
    name: 'Quiet Scriptorium',
    cost: 4000,
    desc: 'Dedicated study halls double Arcane Research generated by Researchers (2x).',
    effectText: (owned) => owned ? 'Active: 2x Researcher speed' : 'Unlock: 2x Researcher speed'
  },
  {
    id: 'tech_tools',
    tier: 1,
    name: 'Guild Tools',
    cost: 12000,
    desc: 'Equips Fabricators with masterwork tools (+15% station output per Fabricator instead of +8%).',
    effectText: (owned) => owned ? 'Active: +15% station output per Fabricator' : 'Unlock: Fabricators grant +15% instead of +8%'
  },
  {
    id: 'tech_charter',
    tier: 1,
    name: 'Noble Charter',
    cost: 30000,
    desc: 'Expands Staff capacity by +5 (to 20) and lowers Staff hire Gold cost by 25%.',
    effectText: (owned) => owned ? 'Active: +5 max Staff & -25% hire Gold cost' : 'Unlock: +5 max Staff & -25% hire Gold cost'
  },
  // Tier 2 (unlocked via Tome upgrade Arcane Archives I)
  {
    id: 'tech_slot2',
    tier: 2,
    name: 'Second Focus Slot',
    cost: 180000,
    desc: 'Unlocks Spell Slot #2, allowing two Arcane Spells to be equipped at once.',
    effectText: (owned) => owned ? 'Active: Spell Slot #2 unlocked' : 'Unlock: +1 Spell Slot (Slot #2)'
  },
  {
    id: 'tech_astral_tailoring',
    tier: 2,
    name: 'Astral Tailoring',
    cost: 200000,
    desc: 'Unlocks Workshop Station 7: Astral Vestments (Cloth).',
    effectText: (owned) => owned ? 'Active: Astral Vestments unlocked' : 'Unlock: Station 7 — Astral Vestments'
  },
  {
    id: 'tech_looms',
    tier: 2,
    name: 'Bulk Timber & Looms',
    cost: 400000,
    desc: 'Streamlined supply chains boost all Cloth and Wood Workshop stations by +35%.',
    effectText: (owned) => owned ? 'Active: +35% all Cloth & Wood station output' : 'Unlock: +35% all Cloth & Wood station output'
  },
  {
    id: 'tech_ledger',
    tier: 2,
    name: 'Arcane Ledger',
    cost: 650000,
    desc: 'Refined merchant contracts boost Arcane Gold/sec by +40%.',
    effectText: (owned) => owned ? 'Active: +40% Arcane Gold/sec' : 'Unlock: +40% Arcane Gold/sec'
  },
  // Tier 3 (unlocked via Tome upgrade Arcane Archives II)
  {
    id: 'tech_celestial_joinery',
    tier: 3,
    name: 'Celestial Joinery',
    cost: 1800000,
    desc: 'Unlocks Workshop Station 8: Celestial Wardrobe (Wood).',
    effectText: (owned) => owned ? 'Active: Celestial Wardrobe unlocked' : 'Unlock: Station 8 — Celestial Wardrobe'
  },
  {
    id: 'tech_conduit',
    tier: 3,
    name: 'Arcane Conduit',
    cost: 2400000,
    desc: 'Channels leyline harmonics to boost all equipped Spell effects by +25%.',
    effectText: (owned) => owned ? 'Active: +25% equipped Spell effectiveness' : 'Unlock: +25% equipped Spell effectiveness'
  },
  {
    id: 'tech_tome_synthesis',
    tier: 3,
    name: 'Tome Synthesis',
    cost: 3500000,
    desc: 'Cross-referenced research notes increase Arcane Tomes gained on prestige by +35%.',
    effectText: (owned) => owned ? 'Active: +35% Arcane Tome gain' : 'Unlock: +35% Arcane Tome gain'
  },
  {
    id: 'tech_thesis',
    tier: 3,
    name: 'Aetheric Thesis',
    cost: 5000000,
    desc: 'Breakthrough planar theory increases Aether Essences gained on ascension by +30%.',
    effectText: (owned) => owned ? 'Active: +30% Aether Essence gain' : 'Unlock: +30% Aether Essence gain'
  }
];


// Discovery Events & Items (4 Absorbable Arcane Orbs + 4 Enchanted Garments & Relics)
const DISCOVERIES_DATA = [
  // Absorbable Arcane Orbs (choose up to 2 per Aether run)
  {
    id: 'orb_gilded',
    type: 'orb',
    gildsStationId: 'chest',
    name: 'Orb of Gilded Thread',
    reqSummary: '50 Runed Chests + Guild Tools research',
    flavor: 'A fabricator accidentally weaves molten gold into a bobbin, forming a humming golden sphere.',
    effectDesc: '+100% Arcane Gold/sec and Arcane Shop items & Staff hires cost 20% less.',
    check: () => (state.stations.chest || 0) >= 50 && hasTech('tech_tools'),
    progress: () => 'Runed Chests: ' + (state.stations.chest || 0) + '/50 · Guild Tools: ' + (hasTech('tech_tools') ? '✓' : '✗')
  },
  {
    id: 'orb_ink',
    type: 'orb',
    gildsStationId: 'lectern',
    name: 'Orb of Endless Ink',
    reqSummary: '10+ Researchers assigned + Quiet Scriptorium research',
    flavor: 'Your researchers distill midnight condensation into a floating ink-black pearl.',
    effectDesc: '+75% Research speed and +25% Arcane Tomes gained on every Tomes prestige.',
    check: () => ((state.institution && state.institution.scholars) || 0) >= 10 && hasTech('tech_scriptorium'),
    progress: () => 'Researchers: ' + ((state.institution && state.institution.scholars) || 0) + '/10 · Quiet Scriptorium: ' + (hasTech('tech_scriptorium') ? '✓' : '✗')
  },
  {
    id: 'orb_looms',
    type: 'orb',
    gildsStationId: 'tapestry',
    name: 'Orb of Overclocked Looms',
    reqSummary: '25 Arcane Tapestries + Second Focus Slot research',
    flavor: 'Two spell-threads cross over a loom, trapping a crackling violet orb of pure kinetic magic.',
    effectDesc: 'All Cloth & Wood stations produce 1.5x faster and equipped Spells are +30% stronger.',
    check: () => (state.stations.tapestry || 0) >= 25 && hasTech('tech_slot2'),
    progress: () => 'Arcane Tapestries: ' + (state.stations.tapestry || 0) + '/25 · Second Focus Slot: ' + (hasTech('tech_slot2') ? '✓' : '✗')
  },
  {
    id: 'orb_regent',
    type: 'orb',
    gildsStationId: 'vestments',
    name: 'Orb of the Young Regent',
    reqSummary: 'Hybrid split: 5+ Fabricators & 5+ Researchers assigned simultaneously',
    flavor: 'Your balanced academy harmonizes craft and theory into a radiant prismatic core.',
    effectDesc: 'Each Fabricator boosts Research speed by +5%, and each Researcher boosts Materials output by +5%.',
    check: () => ((state.institution && state.institution.artisans) || 0) >= 5 && ((state.institution && state.institution.scholars) || 0) >= 5,
    progress: () => 'Fabricators: ' + ((state.institution && state.institution.artisans) || 0) + '/5 · Researchers: ' + ((state.institution && state.institution.scholars) || 0) + '/5'
  },
  // Enchanted Garments & Relics (active immediately on discovery; no slot cap)
  {
    id: 'relic_cap',
    type: 'relic',
    gildsStationId: 'hat',
    name: "Archmage's Thinking Cap",
    reqSummary: '100 Spellwoven Hats + any Tier 1 Research',
    flavor: 'A junior tailor stitches leyline thread into a pointed hat that sharpens any mind wearing it.',
    effectDesc: 'Every 10 Spellwoven Hats adds +10% Research speed for the rest of the Aether run.',
    check: () => (state.stations.hat || 0) >= 100 && hasAnyTier1Tech(),
    progress: () => 'Spellwoven Hats: ' + (state.stations.hat || 0) + '/100 · Any Tier 1 Research: ' + (hasAnyTier1Tech() ? '✓' : '✗')
  },
  {
    id: 'relic_cloak',
    type: 'relic',
    gildsStationId: 'cloak',
    name: 'Cloak of Flowing Currency',
    reqSummary: '60 Enchanted Cloaks + 5,000 Arcane Gold',
    flavor: 'Merchants in town pay triple for cloaks that repel rain and bad luck.',
    effectDesc: 'Wizard Power scales +0.5% stronger per point (+3.0% instead of +2.5% per Power).',
    check: () => (state.stations.cloak || 0) >= 60 && (state.gold || 0) >= 5000,
    progress: () => 'Enchanted Cloaks: ' + (state.stations.cloak || 0) + '/60 · Arcane Gold: ' + formatNum(state.gold || 0) + '/5.00K'
  },
  {
    id: 'relic_staff',
    type: 'relic',
    gildsStationId: 'staff',
    name: 'Leyline Conduit Staff',
    reqSummary: '40 Leyline Staffs + 3 Unlocked Spells',
    flavor: 'A blacksmith mounts a crystal prism onto a staff, letting ambient magic charge spells automatically.',
    effectDesc: 'Equipped Spells are +25% stronger for the rest of the Aether run.',
    check: () => (state.stations.staff || 0) >= 40 && getUnlockedSpellsCount() >= 3,
    progress: () => 'Leyline Staffs: ' + (state.stations.staff || 0) + '/40 · Unlocked Spells: ' + getUnlockedSpellsCount() + '/3'
  },
  {
    id: 'relic_wardrobe',
    type: 'relic',
    gildsStationId: 'wardrobe',
    name: 'Wardrobe of Endless Pockets',
    reqSummary: 'Celestial Joinery (Station 8) unlocked + 25 Arcane Tomes',
    flavor: 'Inside your newly built Celestial Wardrobe, a carpenter finds a pocket dimension.',
    effectDesc: 'Doubles Staff headcount cap (2x) and grants +50% Aether Essences on Ascension.',
    check: () => hasTech('tech_celestial_joinery') && (state.tomes || 0) >= 25,
    progress: () => 'Celestial Joinery: ' + (hasTech('tech_celestial_joinery') ? '✓' : '✗') + ' · Arcane Tomes: ' + formatNum(state.tomes || 0) + '/25'
  }
];

// 15 Permanent Secret Discoveries (optional challenge-style side-missions; persist across ALL resets)
const SECRET_DISCOVERIES_DATA = [
  {
    id: 'sec_silent',
    name: 'The Silent Academy',
    riddle: 'Power speaks loudest when no incantation is uttered.',
    conditionLabel: 'Prestige Tomes (or claim Tome delta) with 0 Spells equipped.',
    perkDesc: '+9% Arcane Tomes gained (permanent)',
    dispatch: 'Your scribes bound an entire volume of theory without a single spoken glyph echoing through the hall. Word spread to the capital that your academy commands magic so disciplined it needs no voice.',
    eventTrigger: 'tome',
    check: () => getEquippedSpells().length === 0
  },
  {
    id: 'sec_oneman',
    name: 'One-Man Army',
    riddle: 'A single pair of hands, stubborn enough to rival a guild.',
    conditionLabel: 'Prestige Tomes (or claim Tome delta) with only 1 total Staff hired.',
    perkDesc: '+10% Staff output — Fabrication & Research (permanent)',
    dispatch: 'With only one loyal apprentice beside you at the bench, you still drove the workshop past the royal ledger threshold. Visiting guildmasters left muttering that a single pair of your hands outworked whole chapters.',
    eventTrigger: 'tome',
    check: () => ((state.institution && state.institution.totalStaff) || 0) === 1
  },
  {
    id: 'sec_ivory',
    name: 'Ivory Tower',
    riddle: 'Silence the looms; let only ink and parchment breathe.',
    conditionLabel: 'Keep 100% of Staff on Research (0 Fabricators, >=1 Scholar) for 15 continuous minutes.',
    perkDesc: '+10% Arcane Research speed (permanent)',
    dispatch: 'For fifteen unbroken minutes every saw and spindle fell still while your scholars filled slate after slate with pure theory. Even the townsfolk outside the courtyard lowered their voices in quiet respect.',
    eventTrigger: null,
    check: () => (state.ivoryTowerSeconds || 0) >= 900
  },
  {
    id: 'sec_miser',
    name: "Miser's Hoard",
    riddle: 'Ascend with libraries untouched, clutching pages to your chest.',
    conditionLabel: 'Ascend to Aether (or claim AE delta) with 1,000+ unspent Arcane Tomes.',
    perkDesc: '+10% Aether Essence gain (permanent)',
    dispatch: 'As the Aether gate tore open, you stepped through carrying a thousand pristine, unbroken tomes in your arms. The raw ley-currents drank in that unspent ink and crystallized into richer essence.',
    eventTrigger: 'aether',
    check: () => (state.tomes || 0) >= 1000
  },
  {
    id: 'sec_minimalist',
    name: 'Minimalist Regent',
    riddle: 'Greatness forged from humble tools alone.',
    conditionLabel: 'Reach 500B Arcane Materials owning only Stations 1-4 (0 of Stations 5-8).',
    perkDesc: '+10% all Workshop Station output (permanent)',
    dispatch: 'Without a single tapestry, lectern, or celestial wardrobe on the floor, your four humble benches poured forth half a trillion measures of arcane stock. The Quartermaster framed your invoice as proof that mastery beats spectacle.',
    eventTrigger: null,
    check: () => (state.materials || 0) >= 5e11 &&
      (state.stations.tapestry || 0) === 0 &&
      (state.stations.lectern || 0) === 0 &&
      (state.stations.vestments || 0) === 0 &&
      (state.stations.wardrobe || 0) === 0
  },
  {
    id: 'sec_clothier',
    name: 'Pure Clothier',
    riddle: 'Not a splinter of timber, only thread and enchantment.',
    conditionLabel: 'Reach 100M Arcane Materials with 0 Wood stations owned.',
    perkDesc: '+10% Cloth (Tailoring) station output (permanent)',
    dispatch: 'Not a single plank entered the yard, yet bolts of spellwoven fabric stacked to the rafters and funded the whole estate. The Tailors Guild sent a silver thimble stamped with your crest.',
    eventTrigger: null,
    check: () => (state.materials || 0) >= 1e8 &&
      (state.stations.chest || 0) === 0 &&
      (state.stations.staff || 0) === 0 &&
      (state.stations.lectern || 0) === 0 &&
      (state.stations.wardrobe || 0) === 0
  },
  {
    id: 'sec_carpenter',
    name: 'Master Carpenter',
    riddle: 'Looms gather dust while chisels sing.',
    conditionLabel: 'Reach 100M Arcane Materials with 0 Cloth stations owned.',
    perkDesc: '+10% Wood (Woodcraft) station output (permanent)',
    dispatch: 'Your looms sat shrouded under linen while fragrant runesaw shavings piled knee-deep across the workshop floor. The Royal Foresters granted your house first pick of every ley-touched oak.',
    eventTrigger: null,
    check: () => (state.materials || 0) >= 1e8 &&
      (state.stations.hat || 0) === 0 &&
      (state.stations.cloak || 0) === 0 &&
      (state.stations.tapestry || 0) === 0 &&
      (state.stations.vestments || 0) === 0
  },
  {
    id: 'sec_ascetic',
    name: 'Ascetic Noble',
    riddle: "Refuse the merchants' luxuries and let raw craft prevail.",
    conditionLabel: 'Prestige Tomes (or claim Tome delta) with 0 Arcane Shop items bought (Staff hires allowed).',
    perkDesc: '+10% Arcane Gold/sec (permanent)',
    dispatch: 'You turned away every velvet merchant and jewel broker, proving your house could rise on plain benches and sheer resolve. Humiliated by your discipline, the market syndicates offered better coin for every crate you sell.',
    eventTrigger: 'tome',
    check: () => getTotalShopRanks() === 0
  },
  {
    id: 'sec_humble',
    name: 'Humble Beginnings',
    riddle: 'Two hundred hats stitched before a single grand tapestry hangs.',
    conditionLabel: 'Own 200+ Spellwoven Hats while owning 0 of Stations 5-8.',
    perkDesc: '+8% all Arcane Materials gain (permanent)',
    dispatch: 'Two hundred pointed hats lined the shelves in gleaming rows before a single grand loom was ever erected. Your apprentices joked that every mage in the province now wears your stitchwork.',
    eventTrigger: null,
    check: () => (state.stations.hat || 0) >= 200 &&
      (state.stations.tapestry || 0) === 0 &&
      (state.stations.lectern || 0) === 0 &&
      (state.stations.vestments || 0) === 0 &&
      (state.stations.wardrobe || 0) === 0
  },
  {
    id: 'sec_unbound',
    name: 'Unbound Archmage',
    riddle: "Reject the spheres' whispers and break the trillion mark alone.",
    conditionLabel: 'Reach 1T Arcane Materials in a run with 0 Orbs absorbed.',
    perkDesc: '+10% equipped Spell strength (permanent)',
    dispatch: 'Though crystalline orbs hovered within arm\'s reach, you refused their borrowed power and crossed a trillion materials on mortal skill alone. Your focus sharpened until every spell you cast burned cleaner and brighter.',
    eventTrigger: null,
    check: () => (state.materials || 0) >= 1e12 && getAbsorbedOrbsCount() === 0
  },
  {
    id: 'sec_scales',
    name: 'Equal Scales',
    riddle: 'Neither craft nor theory shall outweigh the other.',
    conditionLabel: 'Reach 10B Arcane Materials with an exact 50/50 split (>=6 Fabricators & >=6 Scholars).',
    perkDesc: '+8% Arcane Materials & +8% Research speed (permanent)',
    dispatch: 'Six hammers fell in rhythm with six scratching quills, binding practice and theory into a single unbroken pulse. The academy\'s twin wings finally spoke the same language.',
    eventTrigger: null,
    check: () => {
      const a = (state.institution && state.institution.artisans) || 0;
      const s = (state.institution && state.institution.scholars) || 0;
      return (state.materials || 0) >= 1e10 && a >= 6 && s >= 6 && a === s;
    }
  },
  {
    id: 'sec_vault',
    name: 'Golden Vault',
    riddle: 'A mountain of coin untouched by merchant hands.',
    conditionLabel: 'Hold 1,000,000+ unspent Arcane Gold with 0 Arcane Shop items bought.',
    perkDesc: '-4% Arcane Shop item Gold costs (permanent)',
    dispatch: 'A million gleaming crowns sat stacked in your cellar while merchant couriers paced impatiently outside the gate. Desperate for your patronage, every supplier in the district permanently trimmed their prices.',
    eventTrigger: null,
    check: () => (state.gold || 0) >= 1e6 && getTotalShopRanks() === 0
  },
  {
    id: 'sec_librarian',
    name: 'Grand Librarian',
    riddle: 'Overflow the scriptorium with knowledge beyond mortal need.',
    conditionLabel: 'Accumulate 10,000,000+ unspent Arcane Research in a single run.',
    perkDesc: '+10% Arcane Research speed (permanent)',
    dispatch: 'Ten million notes, diagrams, and ley-charts spilled out of the scriptorium and into the rafters above. With such a living index at hand, every new breakthrough falls into place faster than before.',
    eventTrigger: null,
    check: () => ((state.institution && state.institution.research) || 0) >= 1e7
  },
  {
    id: 'sec_polymath',
    name: "Polymath's Sprint",
    riddle: 'Master all six incantations while casting none.',
    conditionLabel: 'Unlock all 6 Spells in a run while having 0 Spells equipped.',
    perkDesc: '+8% Arcane Tomes & +8% Aether Essences (permanent)',
    dispatch: 'You transcribed all six great incantations into your grimoire and left every focus slot bare. Understanding magic without leaning on its crutch deepened your grasp of both Tomes and Aether.',
    eventTrigger: null,
    check: () => getUnlockedSpellsCount() >= SPELLS_DATA.length && getEquippedSpells().length === 0
  },
  {
    id: 'sec_starlight',
    name: 'Reforged in Starlight',
    riddle: 'Shape divine steel without borrowing power from any orb.',
    conditionLabel: 'Accumulate 50,000+ Masterwork Materials in a single run with 0 Orbs absorbed.',
    perkDesc: '+15% Masterwork Materials gain (permanent)',
    dispatch: 'Without a single orb humming above the anvil, your forge still drew fifty thousand measures of starlit metal from pure craft. The Demigods watching from afar leaned closer as the sparks rose.',
    eventTrigger: null,
    check: () => ((state.masterwork && state.masterwork.materials) || 0) >= 50000 && getAbsorbedOrbsCount() === 0
  }
];

// 6 Pure-Narrative Act I Story Journal entries (zero stat/balance overhead; persist across all resets)
const STORY_JOURNAL_DATA = [
  {
    id: 'story_1',
    chapter: 'Entry I',
    title: "The Auditor's Sneer",
    triggerLabel: 'Hire your 2nd Workshop Staff member',
    check: () => ((state.institution && state.institution.totalStaff) || 1) >= 2,
    body: "A royal auditor arrived before noon with a wax-sealed ledger and a half-smile. Seeing two soot-stained apprentices bent over a single workbench, he scratched 'insolvent curiosity' across the margin and gave your noble house until winter to prove its worth."
  },
  {
    id: 'story_2',
    chapter: 'Entry II',
    title: 'The Winter Supply Contract',
    triggerLabel: 'Complete your 1st Arcane Tomes Prestige',
    check: () => ((state.stats && state.stats.tomePrestiges) || 0) >= 1,
    body: "When the first frost hit the garrison, your enchanted cloaks and warded staves arrived ahead of every guild caravan. The quartermaster paid in full without haggling, and the tavern skeptics quietly stopped betting on your workshop's closure."
  },
  {
    id: 'story_3',
    chapter: 'Entry III',
    title: 'Whispers in the Scriptorium',
    triggerLabel: 'Complete 6 Arcane Research breakthroughs',
    check: () => getCompletedResearchCount() >= 6,
    body: "Late at night, your scholars began finding equations that finished themselves in the ink margins. The weave patterns humming through your looms no longer resembled guild craft—they echoed architectures older than the kingdom's founding."
  },
  {
    id: 'story_4',
    chapter: 'Entry IV',
    title: "The High Council's Invitation",
    triggerLabel: 'Complete your 1st Aether Ascension',
    check: () => ((state.stats && state.stats.aeAscensions) || 0) >= 1,
    body: "The summons came not by courier, but by silver owl bearing the Archchancellor's personal sigil. You were not called to answer for debt or impropriety—the High Council asked for a seat beside your looms to study the Aether you had distilled."
  },
  {
    id: 'story_5',
    chapter: 'Entry V',
    title: 'The Cracked Anvil',
    triggerLabel: 'Absorb 2 Arcane Orbs in a single run after Aether Ascension',
    check: () => ((state.stats && state.stats.aeAscensions) || 0) >= 1 && getAbsorbedOrbsCount() >= 2,
    body: "When two unstable Arcane Orbs resonated inside the workshop at once, the iron anvil split down its spine like dry glass. Your artisans stared at the glowing seam in silence: mortal steel and mortar could no longer contain what your institution was becoming."
  },
  {
    id: 'story_6',
    chapter: 'Entry VI',
    title: 'The Blueprint of Divinity',
    triggerLabel: 'Own Eternal Archives and reach 200 lifetime Aether Essences',
    unlocksMasterwork: true,
    check: () => ((state.aeUpgrades && state.aeUpgrades.ae_eternal) || 0) > 0 && ((state.stats && state.stats.lifetimeAE) || 0) >= 200,
    body: "Hidden beneath the deepest folio of the Eternal Archives lay a luminous diagram no mortal hand could have inked: six interlocking pieces of divine Regalia. Forging them all will strip away mortal craft forever—and announce your institution to the Demigods."
  },
  {
    id: 'story_7',
    chapter: 'Entry VII',
    title: 'The Threshold of Gold',
    triggerLabel: 'Enter the Divine Plane after forging all 6 Masterwork Regalia',
    check: () => !!(state.divine && state.divine.unlocked),
    body: "As you stepped across the golden threshold, the Pantheon laughed at your mortal robes. 'A tailor who stitches wool thinks they can birth a sun?' mocked the Elder God of Flame. 'Mortal craft cannot kindle a single ember—strip away your looms and harvest raw divinity, if you dare.'"
  },
  {
    id: 'story_8',
    chapter: 'Entry VIII',
    title: 'First Grimoire Burn',
    triggerLabel: 'Perform your 1st Grimoire Reset',
    check: () => !!(state.divine && state.divine.resets >= 1),
    body: "Your newly built conduits collapsed into pages of white-hot script, condensing into Grimoire Power. The Elder God of Flame watched the ashes drift across the void: 'Tearing your own workshop apart to distill power is only the first price of creation. Let us see how many times you can endure the fire.'"
  },
  {
    id: 'story_9',
    chapter: 'Entry IX',
    title: 'The Hollow Test',
    triggerLabel: 'Complete Celestial Trial I (Trial of the Hollow Vessel)',
    check: () => !!(state.divine && state.divine.trialsCompleted && state.divine.trialsCompleted.trial_1),
    body: "When you crossed 1.00e28 Divine Energy stripped of every mortal crutch, the laughter in the upper court died away. 'Raw will without relics is rare,' murmured the Weaver of Constellations. 'Tighten the trials—we shall see whether this upstart breaks when their stations are chained.'"
  },
  {
    id: 'story_10',
    chapter: 'Entry X',
    title: 'Cracks in the Firmament',
    triggerLabel: 'Complete both Celestial Trial II and Trial III',
    check: () => !!(state.divine && state.divine.trialsCompleted && state.divine.trialsCompleted.trial_2 && state.divine.trialsCompleted.trial_3),
    body: "Shockwaves of harvested energy fractured the outer stars, and for the first time in eons, the Pantheon argued among themselves. Some demanded your conduits be shattered; others leaned forward over the celestial rail, whispering that no mortal had ever bent fractured reality back into order."
  },
  {
    id: 'story_11',
    chapter: 'Entry XI',
    title: 'The Unwritten Star',
    triggerLabel: 'Complete Celestial Trial IV (Trial of the Unwritten Star)',
    check: () => !!(state.divine && state.divine.trialsCompleted && state.divine.trialsCompleted.trial_4),
    body: "Silence fell as the High Architect descended to your anvil. 'No mortal has stood at the edge of the Star-Forge,' the Architect said, handing you the unlit Catalyst. 'You claim you need no god's permission to shape a world—then gather 1.00e308 Divine Energy and ignite your own sky.'"
  },
  {
    id: 'story_12',
    chapter: 'Entry XII',
    title: 'Fiat Lux — The First Star',
    triggerLabel: 'Reach 1.00e308 Divine Energy and Ignite the First Star',
    check: () => !!(state.divine && state.divine.starIgnited),
    body: "At 1.00e308 Divine Energy, your workshop folded inward and erupted into a blinding newborn sun. Around its golden furnace, worlds cooled and ley lines took root as you wrote the Laws of Magic for a brand-new realm—from a broke apprentice facing the Royal Auditor to the Patron Architect of a star."
  }
];

// 6 Permanent Masterwork Regalia pieces (forging any piece triggers a Masterwork Reset keeping full Aether potency)
const MASTERWORK_REGALIA_DATA = [
  {
    id: 'mw_boots',
    name: 'Masterwork Boots',
    cost: 35000,
    effectDesc: 'Permanent: +100% Arcane Gold/sec (2x) and Arcane Shop items scale 10% slower.',
    prereqs: [
      { label: 'Absorb Orb of Gilded Thread', met: () => isOrbAbsorbed('orb_gilded') },
      { label: 'Active Cloak of Flowing Currency', met: () => isRelicActive('relic_cloak') },
      { label: 'Own 160 Enchanted Cloaks', met: () => (state.stations.cloak || 0) >= 160, progress: () => (state.stations.cloak || 0) + ' / 160' }
    ],
    check: () => isOrbAbsorbed('orb_gilded') && isRelicActive('relic_cloak') && (state.stations.cloak || 0) >= 160
  },
  {
    id: 'mw_gloves',
    name: 'Masterwork Gloves',
    cost: 75000,
    effectDesc: 'Permanent: 2x all Cloth & Wood Workshop Station output.',
    prereqs: [
      { label: 'Absorb Orb of Overclocked Looms', met: () => isOrbAbsorbed('orb_looms') },
      { label: "Active Archmage's Thinking Cap", met: () => isRelicActive('relic_cap') },
      { label: 'Own 200 Spellwoven Hats', met: () => (state.stations.hat || 0) >= 200, progress: () => (state.stations.hat || 0) + ' / 200' }
    ],
    check: () => isOrbAbsorbed('orb_looms') && isRelicActive('relic_cap') && (state.stations.hat || 0) >= 200
  },
  {
    id: 'mw_robe_bottom',
    name: 'Masterwork Robe Bottom',
    cost: 135000,
    effectDesc: 'Permanent: 2x Arcane Research speed and +50% Arcane Tomes gained.',
    prereqs: [
      { label: 'Absorb Orb of Endless Ink', met: () => isOrbAbsorbed('orb_ink') },
      { label: 'Complete all 12 Arcane Researches', met: () => getCompletedResearchCount() >= 12, progress: () => getCompletedResearchCount() + ' / 12' },
      { label: 'Assign 15+ Researchers (Scholars)', met: () => ((state.institution && state.institution.scholars) || 0) >= 15, progress: () => ((state.institution && state.institution.scholars) || 0) + ' / 15' }
    ],
    check: () => isOrbAbsorbed('orb_ink') && getCompletedResearchCount() >= 12 && ((state.institution && state.institution.scholars) || 0) >= 15
  },
  {
    id: 'mw_robe_top',
    name: 'Masterwork Robe Top',
    cost: 220000,
    effectDesc: 'Permanent: +50% Staff output (Fabrication & Research) and +5 base Staff cap.',
    prereqs: [
      { label: 'Absorb Orb of the Young Regent', met: () => isOrbAbsorbed('orb_regent') },
      { label: 'Active Wardrobe of Endless Pockets', met: () => isRelicActive('relic_wardrobe') },
      { label: 'Assign 10+ Artisans & 10+ Scholars', met: () => ((state.institution && state.institution.artisans) || 0) >= 10 && ((state.institution && state.institution.scholars) || 0) >= 10, progress: () => ((state.institution && state.institution.artisans) || 0) + 'A / ' + ((state.institution && state.institution.scholars) || 0) + 'S' }
    ],
    check: () => isOrbAbsorbed('orb_regent') && isRelicActive('relic_wardrobe') && ((state.institution && state.institution.artisans) || 0) >= 10 && ((state.institution && state.institution.scholars) || 0) >= 10
  },
  {
    id: 'mw_hat',
    name: 'Masterwork Hat',
    cost: 340000,
    effectDesc: 'Permanent: +50% equipped Spell effectiveness and +1 Orb absorption cap (2 -> 3 Orbs per run).',
    prereqs: [
      { label: 'Active Leyline Conduit Staff', met: () => isRelicActive('relic_staff') },
      { label: 'Absorb Orb of Overclocked Looms', met: () => isOrbAbsorbed('orb_looms') },
      { label: 'Upgrade 3 Spells to Rank 5', met: () => getMaxedSpellsCount() >= 3, progress: () => getMaxedSpellsCount() + ' / 3' }
    ],
    check: () => isRelicActive('relic_staff') && isOrbAbsorbed('orb_looms') && getMaxedSpellsCount() >= 3
  },
  {
    id: 'mw_wand',
    name: 'Masterwork Wand',
    cost: 500000,
    effectDesc: 'Permanent: 2x Aether Essence gain and 2x Masterwork Materials gain.',
    prereqs: [
      { label: 'Active Wardrobe of Endless Pockets', met: () => isRelicActive('relic_wardrobe') },
      { label: 'Absorb 3 Arcane Orbs in one run (requires Masterwork Hat)', met: () => getAbsorbedOrbsCount() >= 3, progress: () => getAbsorbedOrbsCount() + ' / 3' }
    ],
    check: () => isRelicActive('relic_wardrobe') && getAbsorbedOrbsCount() >= 3
  }
];

let activeBannerDiscoveryId = null;
let activeBannerKind = 'discovery';
let activeCodexSubView = 'discoveries';

let lastSavedAt = 0;
function formatSavedTime(ts) {
  try { return new Date(ts).toLocaleTimeString(); } catch (e) { return 'just now'; }
}

function formatStewardMode(mode) {
  if (mode === 'artisan') return 'Artisan';
  if (mode === 'scholar') return 'Scholar';
  return 'Balanced';
}

const DIVINE_STATIONS_DATA = [
  { id: 'spark_conduit',   name: 'Spark Conduit',   baseLogCost: 0.0,   costStep: 0.65, baseLogProd: -0.6, unlockLog: -1e8, reqTrial: null,      desc: 'Channels raw astral sparks directly from the cosmic substrate.' },
  { id: 'leyline_siphon',  name: 'Leyline Siphon',  baseLogCost: 5.5,   costStep: 0.72, baseLogProd: 2.2,  unlockLog: 4.0,  reqTrial: null,      desc: 'Draws planetary ley currents out of the upper firmament.' },
  { id: 'astral_prism',    name: 'Astral Prism',    baseLogCost: 13.5,  costStep: 0.80, baseLogProd: 8.5,  unlockLog: 11.5, reqTrial: null,      desc: 'Refracts starlight into dense streams of Divine Energy.' },
  { id: 'nebula_loom',     name: 'Nebula Loom',     baseLogCost: 23.0,  costStep: 0.88, baseLogProd: 16.5, unlockLog: 20.5, reqTrial: null,      desc: 'Weaves interstellar dust clouds into self-sustaining mana filaments.' },
  { id: 'chrono_crucible', name: 'Chrono Crucible', baseLogCost: 34.0,  costStep: 0.96, baseLogProd: 26.0, unlockLog: 30.0, reqTrial: 'trial_1', desc: 'Compresses centuries of radiant decay into every second (unlocks after Trial I).' },
  { id: 'solar_forge',     name: 'Solar Forge',     baseLogCost: 58.0,  costStep: 1.06, baseLogProd: 46.0, unlockLog: 52.0, reqTrial: 'trial_2', desc: 'An orbital hearth modeled on proto-stellar fusion (unlocks after Trial II).' },
  { id: 'void_siphon',     name: 'Void Siphon',     baseLogCost: 96.0,  costStep: 1.16, baseLogProd: 78.0, unlockLog: 88.0, reqTrial: 'trial_3', desc: 'Extracts zero-point divinity from the spaces between galaxies (unlocks after Trial III).' },
  { id: 'primordial_core', name: 'Primordial Core', baseLogCost: 155.0, costStep: 1.28, baseLogProd: 128.0,unlockLog: 145.0,reqTrial: 'trial_4', desc: 'A miniature engine of creation humming at the edge of 1.00e308 (unlocks after Trial IV).' }
];

const GRIMOIRE_UPGRADES_DATA = [
  { id: 'gp_cosmic',        name: 'Cosmic Multiplier',              baseCost: 4,    costMult: 1.85, maxRank: 60, reqTrial: null,     desc: 'Exponentially multiplies Divine Energy/s (+0.95 log10 per rank).' },
  { id: 'gp_echoes',        name: 'Echoes of the Mortal Realm',     baseCost: 6,    costMult: 1.40, maxRank: 60, reqTrial: null,     desc: 'Amplifies all unlocked Mortal & Divine Secret Discoveries (+15% per rank; cap 5x, raised to 10x after Trial III).' },
  { id: 'gp_conduit',       name: 'Divine Conduit Mastery',         baseCost: 10,   costMult: 1.95, maxRank: 15, reqTrial: null,     desc: '+1 Wizard Power per 10-rank Conduit milestone & -2.5% Conduit cost scaling per rank.' },
  { id: 'gp_auto_stations', name: 'Astral Automation: Conduits',    baseCost: 20,   costMult: 1.0,  maxRank: 1,  reqTrial: null,     desc: 'Automatically purchases affordable Divine Conduits every second (respects Divine Pause).' },
  { id: 'gp_auto_gp',       name: 'Astral Automation: GP Siphon',   baseCost: 2500, costMult: 1.0,  maxRank: 1,  reqTrial: 'trial_3', desc: 'Passively claims pending Grimoire Power delta in place without resetting (requires Trial III).' },
  { id: 'gp_tier2_nexus',   name: 'Celestial Nexus',                baseCost: 120,  costMult: 1.90, maxRank: 25, reqTrial: 'trial_1', desc: '+0.014 Divine Energy exponent & +16% Grimoire Power gain per rank (requires Trial I).' },
  { id: 'gp_star_seed',     name: 'Star-Seed Catalyst',             baseCost: 1500, costMult: 1.75, maxRank: 30, reqTrial: 'trial_4', desc: 'Converts GP x WP into the final cosmic surge carrying Divine Energy from ~1e170 to 1.00e308 (requires Trial IV).' }
];

const CELESTIAL_TRIALS_DATA = [
  {
    id: 'trial_1',
    name: 'Trial I: Trial of the Hollow Vessel',
    goalLog: 28,
    reqTrial: null,
    constraintText: 'Passive Aether, Masterwork & Mortal Secret carryover disabled; only Conduits, GP & WP apply.',
    rewardText: '+0.08 Divine Energy exponent (E^1.08) + unlocks Tier 2 Grimoire upgrades.'
  },
  {
    id: 'trial_2',
    name: 'Trial II: Trial of the Solitary Flame',
    goalLog: 58,
    reqTrial: 'trial_1',
    constraintText: 'Every Divine Conduit is hard-capped at 25 ranks.',
    rewardText: 'Wizard Power applies quadratically (x(1 + WP)^2) to Divine Energy.'
  },
  {
    id: 'trial_3',
    name: 'Trial III: Trial of Fractured Reality',
    goalLog: 95,
    reqTrial: 'trial_2',
    constraintText: 'Conduit cost scaling is 1.4x steeper and Divine Energy output is rooted (^0.70).',
    rewardText: 'Raises Echoes of the Mortal Realm Secret amp cap (5x -> 10x) + permanent x1e15 Divine Energy surge.'
  },
  {
    id: 'trial_4',
    name: 'Trial IV: Trial of the Unwritten Star',
    goalLog: 155,
    reqTrial: 'trial_3',
    constraintText: 'Combined gauntlet: ^0.75 output, 50-rank Conduit cap, and Wizard Power halved inside Trial.',
    rewardText: 'Unlocks the Star-Forge (Star-Seed Catalyst) and enables Ignite the First Star at 1.00e308.'
  }
];

const DIVINE_SECRETS_DATA = [
  { id: 'dsec_first_spark',        name: 'First Spark',         riddle: 'Burn your first Grimoire without ever constructing a Primordial Core.',           perk: '+12% Grimoire Power gain',                 lore: 'The Pantheon expected you to hoard every conduit before burning the book. Instead, you distilled pure intent from humble sparks.' },
  { id: 'dsec_singularity',        name: 'Singularity',         riddle: 'Reach 1.00e15 Divine Energy owning only Spark Conduits.',                         perk: '+15% Conduit & Siphon output',             lore: 'A single kind of wire stretched across the firmament hummed louder than a choir of prisms.' },
  { id: 'dsec_no_shortcuts',       name: 'No Shortcuts',        riddle: 'Complete Trial I without buying any Cosmic Multiplier rank during that run.',      perk: '+10% all Divine Energy',                   lore: 'You walked the Hollow Vessel with bare hands and never once reached for the easy multiplier.' },
  { id: 'dsec_twin_suns',          name: 'Twin Suns',           riddle: 'Own the exact same rank of Solar Forge and Void Siphon (at least 25 each).',       perk: '+12% late-conduit output',                 lore: 'Light and void balanced to the exact decimal, orbiting one another in silent equilibrium.' },
  { id: 'dsec_echoes_wool',        name: 'Echoes of Wool',      riddle: 'Enter the Divine Plane with at least 12 of 15 Act I Mortal Secrets unlocked.',     perk: '+20% Secret Discovery amplification',      lore: 'Even in the astral court, the lessons learned over cracked benches and wool looms refused to fade.' },
  { id: 'dsec_royal_benefactor',   name: 'Royal Benefactor',    riddle: 'Enter the Divine Plane with all 18 Royal Contracts completed.',                    perk: '+15% Wizard Power effectiveness',          lore: 'Every promise made to watchmen, scholars, and kings echoed upward as unshakable authority.' },
  { id: 'dsec_empty_grimoire',     name: 'Empty Grimoire',      riddle: 'Reach 1.00e20 Divine Energy while holding 0 unspent Grimoire Power.',              perk: '+10% all Divine Energy',                   lore: 'Not a single drop of ink sat idle; every ounce of Grimoire Power was already spent in the furnace.' },
  { id: 'dsec_hoarder_ink',        name: 'Hoarder of Ink',      riddle: 'Hold 1,000 or more unspent Grimoire Power at once.',                               perk: '+12% Grimoire Power gain',                 lore: 'Pages thick with condensed divinity waited patiently for the next great leap.' },
  { id: 'dsec_ascetic_demigod',    name: 'Ascetic Demigod',     riddle: 'Complete Trial II with 15 or fewer ranks on every Divine Conduit.',                perk: '+15% Wizard Power scaling',                lore: 'The gods set a ceiling of twenty-five; you answered them with fifteen and still cleared the bar.' },
  { id: 'dsec_even_constellation', name: 'Even Constellation',  riddle: 'Own at least 10 ranks of all 8 Divine Conduits at the exact same count.',          perk: '+10% all Divine Energy',                   lore: 'Eight equal points of light formed a symmetrical crown across the void.' },
  { id: 'dsec_speed_of_light',     name: 'Speed of Light',      riddle: 'Reach 1.00e40 Divine Energy within 5 minutes of a Grimoire Reset.',                perk: '+12% early-run Divine Energy',             lore: 'Before the smoke of the last Grimoire had cleared, your conduits were already blinding the sky.' },
  { id: 'dsec_quiet_cosmos',       name: 'Quiet Cosmos',        riddle: 'Leave Divine Automation paused for 10 continuous minutes while earning energy.',   perk: '+10% offline production efficiency',       lore: 'In the stillness between automated pulses, you listened to the slow breath of the cosmos.' },
  { id: 'dsec_fractured_survivor', name: 'Fractured Survivor',  riddle: 'Complete Trial III while owning at least 50 Chrono Crucibles.',                    perk: '-12% Divine Conduit cost scaling',         lore: 'Even under fractured gravity, fifty time-forges bent the broken equations back into place.' },
  { id: 'dsec_void_walker',        name: 'Void Walker',         riddle: 'Own 100 Void Siphons before buying a single Primordial Core in a run.',            perk: '+15% Void Siphon & Core output',           lore: 'You drank deeply from the emptiness between stars long before touching the core of creation.' },
  { id: 'dsec_centurion_power',    name: 'Centurion of Power',  riddle: 'Reach 500 or more total Wizard Power in the Divine Plane.',                        perk: '+15% Divine Energy per 100 WP',            lore: 'Mortal discipline compounded into divine authority, measured in hundreds of Wizard Power.' },
  { id: 'dsec_grimoire_overlord',  name: 'Grimoire Overlord',   riddle: 'Perform 15 or more Grimoire Resets.',                                              perk: '+10% Grimoire Power formula exponent',     lore: 'Fifteen volumes burned and rewritten, each edition sharper and hotter than the last.' },
  { id: 'dsec_trialmaster',        name: 'Trialmaster',         riddle: 'Complete all 4 Celestial Trials with fewer than 3 Trial abandons.',                perk: '+15% Star-Forge Catalyst power',           lore: 'The Pantheon threw four gauntlets at your workshop; you answered with relentless precision.' },
  { id: 'dsec_edge_infinity',      name: 'Edge of Infinity',    riddle: 'Reach 1.00e250 Divine Energy.',                                                    perk: '+15% final surge toward 1.00e308',         lore: 'At the edge of representable reality, the first tremors of stellar ignition shook the void.' },
  { id: 'dsec_full_pantheon',      name: 'Full Pantheon',       riddle: 'Unlock at least 15 of 20 Divine Secret Discoveries.',                              perk: '+25% all Secret Discovery perks',          lore: 'Every hidden law of the upper plane bowed to the apprentice who refused to miss a clue.' },
  { id: 'dsec_architect_laws',     name: 'Architect of Laws',   riddle: 'Reach 1.00e308 Divine Energy and Ignite the First Star.',                          perk: 'Victory Badge + Endless Starforge',        lore: 'Fiat Lux. A new sun blazes where your workbench stood, and a new world wakes beneath its light.' }
];


function defaultState() {
  const stations = {};
  STATIONS_DATA.forEach(s => (stations[s.id] = 0));

  const tomeUpgrades = {};
  TOME_UPGRADES_DATA.forEach(u => (tomeUpgrades[u.id] = 0));

  const aeUpgrades = {};
  AE_UPGRADES_DATA.forEach(u => (aeUpgrades[u.id] = 0));

  const shop = {};
  SHOP_DATA.forEach(s => (shop[s.id] = 0));

  const spells = {};
  const spellLevels = {};
  SPELLS_DATA.forEach(sp => {
    spells[sp.id] = false;
    spellLevels[sp.id] = 0;
  });

  const autoEnabled = {};
  AUTOMATION_IDS.forEach(id => (autoEnabled[id] = true));

  const techs = {};
  RESEARCH_TECHS_DATA.forEach(t => (techs[t.id] = false));

  return {
    materials: 0,
    gold: 0,
    tomes: 0,
    aether: 0,
    stations,
    tomeUpgrades,
    aeUpgrades,
    shop,
    spells,
    spellLevels,
    equippedSpells: [],
    autoEnabled,
    automationsPaused: false,
    stewardMode: 'balanced',
    institution: {
      totalStaff: 1,
      artisans: 1,
      scholars: 0,
      research: 0,
      totalResearch: 0,
      techs
    },
    discoveries: {
      discovered: {},
      absorbedOrbs: [],
      everFound: {}
    },
    secrets: {},
    secretsUnread: {},
    contracts: { completed: [], offered: [], activeId: null, totalWp: 0 },
    ivoryTowerSeconds: 0,
    journal: {
      unlocked: {},
      unread: {}
    },
    masterwork: {
      materials: 0,
      regalia: {},
      demigodAscended: false
    },
    divine: createDefaultDivineState(),
    stats: {
      tomePrestiges: 0,
      aeAscensions: 0,
      lifetimeAE: 0,
      mwResets: 0,
      claimedTomeGain: 0,
      claimedAEGain: 0,
      totalPlaySec: 0
    },
    unlocked: {
      shop: false,
      institution: false,
      codex: false,
      tomes: false,
      ae: false,
      masterwork: false,
      stations: {},
      shopItems: {},
      techs: {}
    },
    buyMode: '1',
    lastTick: Date.now(),
    demo: { endSeen: false, peakMps: 0 }
  };
}

let state = defaultState();

function cleanRevealMap(saved, list) {
  const out = {};
  if (!saved || typeof saved !== 'object') return out;
  list.forEach(item => { if (saved[item.id] === true) out[item.id] = true; });
  return out;
}

function normalizeState(parsed) {
  const out = defaultState();
  if (!parsed || typeof parsed !== 'object') return out;
  const num = (v, fb = 0) => (typeof v === 'number' && isFinite(v) && v >= 0 ? v : fb);

  out.materials = num(parsed.materials, 0);
  out.gold = num(parsed.gold, 0);
  out.tomes = num(parsed.tomes !== undefined ? parsed.tomes : parsed.blueprints, 0);
  out.aether = num(parsed.aether, 0);
  out.lastTick = typeof parsed.lastTick === 'number' && isFinite(parsed.lastTick) ? parsed.lastTick : Date.now();

  if (parsed.stations && typeof parsed.stations === 'object') {
    STATIONS_DATA.forEach(s => (out.stations[s.id] = Math.floor(num(parsed.stations[s.id], 0))));
  }
  const savedTomes = parsed.tomeUpgrades && typeof parsed.tomeUpgrades === 'object' ? parsed.tomeUpgrades : {};
  TOME_UPGRADES_DATA.forEach(u => {
    out.tomeUpgrades[u.id] = Math.min(u.maxRank, Math.floor(num(savedTomes[u.id], 0)));
  });
  if (parsed.aeUpgrades && typeof parsed.aeUpgrades === 'object') {
    AE_UPGRADES_DATA.forEach(u => {
      out.aeUpgrades[u.id] = Math.min(u.maxRank, Math.floor(num(parsed.aeUpgrades[u.id], 0)));
    });
  }
  if (parsed.shop && typeof parsed.shop === 'object') {
    SHOP_DATA.forEach(s => {
      out.shop[s.id] = Math.min(s.maxRank, Math.floor(num(parsed.shop[s.id], 0)));
    });
  }
  if (parsed.spells && typeof parsed.spells === 'object') {
    SPELLS_DATA.forEach(sp => {
      out.spells[sp.id] = parsed.spells[sp.id] === true;
    });
  }
  const maxSpellRank = 1 + (out.aeUpgrades.ae_spell_amp || 0);
  const savedSpellLevels = parsed.spellLevels && typeof parsed.spellLevels === 'object' ? parsed.spellLevels : {};
  SPELLS_DATA.forEach(sp => {
    if (out.spells[sp.id]) {
      const lvl = Math.floor(num(savedSpellLevels[sp.id], 1));
      out.spellLevels[sp.id] = Math.max(1, Math.min(maxSpellRank, lvl));
    } else {
      out.spellLevels[sp.id] = 0;
    }
  });
  if (parsed.autoEnabled && typeof parsed.autoEnabled === 'object') {
    AUTOMATION_IDS.forEach(id => {
      out.autoEnabled[id] = parsed.autoEnabled[id] !== false;
    });
  }
  out.automationsPaused = parsed.automationsPaused === true;
  out.stewardMode = STEWARD_MODES.includes(parsed.stewardMode) ? parsed.stewardMode : 'balanced';

  const savedInst = parsed.institution && typeof parsed.institution === 'object' ? parsed.institution : {};
  const savedTechs = savedInst.techs && typeof savedInst.techs === 'object' ? savedInst.techs : {};
  const instTechs = {};
  RESEARCH_TECHS_DATA.forEach(t => {
    instTechs[t.id] = savedTechs[t.id] === true || out.aeUpgrades.ae_eternal > 0;
  });
  if (out.aeUpgrades.ae_eternal > 0) {
    out.tomeUpgrades.tome_archives_1 = 1;
    out.tomeUpgrades.tome_archives_2 = 1;
  }
  const savedDisc = parsed.discoveries && typeof parsed.discoveries === 'object' ? parsed.discoveries : {};
  const discMap = {};
  const everMap = {};
  const savedDiscovered = savedDisc.discovered && typeof savedDisc.discovered === 'object' ? savedDisc.discovered : {};
  const savedEver = savedDisc.everFound && typeof savedDisc.everFound === 'object' ? savedDisc.everFound : {};
  DISCOVERIES_DATA.forEach(d => {
    if (savedDiscovered[d.id] === true) discMap[d.id] = true;
    const cnt = Math.floor(num(savedEver[d.id], 0));
    if (cnt > 0 || discMap[d.id]) everMap[d.id] = Math.max(cnt, discMap[d.id] ? 1 : 0);
  });
  const savedSecrets = parsed.secrets && typeof parsed.secrets === 'object' ? parsed.secrets : {};
  const savedSecretsUnread = parsed.secretsUnread && typeof parsed.secretsUnread === 'object' ? parsed.secretsUnread : {};
  const secMap = {};
  const secUnreadMap = {};
  SECRET_DISCOVERIES_DATA.forEach(sec => {
    if (savedSecrets[sec.id] === true) {
      secMap[sec.id] = true;
      if (savedSecretsUnread[sec.id] === true) secUnreadMap[sec.id] = true;
    }
  });
  out.secrets = secMap;
  out.secretsUnread = secUnreadMap;

  // v0.7 Royal Contracts (permanent across all resets). Missing on pre-v0.7 saves -> fresh board.
  const savedContracts = parsed.contracts && typeof parsed.contracts === 'object' ? parsed.contracts : {};
  const validContractIds = CONTRACTS_DATA.map(c => c.id);
  const cCompleted = Array.isArray(savedContracts.completed)
    ? savedContracts.completed.filter((id, i, arr) => validContractIds.includes(id) && arr.indexOf(id) === i)
    : [];
  const cOffered = Array.isArray(savedContracts.offered)
    ? savedContracts.offered.filter((id, i, arr) => validContractIds.includes(id) && !cCompleted.includes(id) && arr.indexOf(id) === i).slice(0, CONTRACT_OFFER_COUNT)
    : [];
  let cActive = typeof savedContracts.activeId === 'string' && validContractIds.includes(savedContracts.activeId) && !cCompleted.includes(savedContracts.activeId)
    ? savedContracts.activeId : null;
  if (cActive && !cOffered.includes(cActive)) {
    if (cOffered.length >= CONTRACT_OFFER_COUNT) cOffered.pop();
    cOffered.unshift(cActive);
  }
  out.contracts = {
    completed: cCompleted,
    offered: cOffered,
    activeId: cActive,
    totalWp: CONTRACTS_DATA.reduce((sum, c) => sum + (cCompleted.includes(c.id) ? c.wp : 0), 0)
  };
  out.ivoryTowerSeconds = num(parsed.ivoryTowerSeconds, 0);

  const savedJournal = parsed.journal && typeof parsed.journal === 'object' ? parsed.journal : {};
  const jUnlocked = {};
  const jUnread = {};
  STORY_JOURNAL_DATA.forEach(entry => {
    if (savedJournal.unlocked && savedJournal.unlocked[entry.id] === true) {
      jUnlocked[entry.id] = true;
      if (savedJournal.unread && savedJournal.unread[entry.id] === true) {
        jUnread[entry.id] = true;
      }
    }
  });
  out.journal = { unlocked: jUnlocked, unread: jUnread };

  const savedMW = parsed.masterwork && typeof parsed.masterwork === 'object' ? parsed.masterwork : {};
  const regaliaMap = {};
  MASTERWORK_REGALIA_DATA.forEach(r => {
    if (savedMW.regalia && savedMW.regalia[r.id] === true) regaliaMap[r.id] = true;
  });
  const allRegaliaForged = MASTERWORK_REGALIA_DATA.every(r => regaliaMap[r.id] === true);
  out.masterwork = {
    materials: num(savedMW.materials, 0),
    regalia: regaliaMap,
    demigodAscended: savedMW.demigodAscended === true || allRegaliaForged
  };

  const savedStats = parsed.stats && typeof parsed.stats === 'object' ? parsed.stats : {};
  out.stats = {
    tomePrestiges: Math.floor(num(savedStats.tomePrestiges, 0)),
    aeAscensions: Math.floor(num(savedStats.aeAscensions, 0)),
    lifetimeAE: Math.max(out.aether, num(savedStats.lifetimeAE, out.aether)),
    mwResets: Math.floor(num(savedStats.mwResets, 0)),
    claimedTomeGain: num(savedStats.claimedTomeGain, 0),
    claimedAEGain: num(savedStats.claimedAEGain, 0),
    totalPlaySec: num(savedStats.totalPlaySec, 0)
  };
  out.divine = normalizeDivineState(parsed.divine);

  const maxOrbsCap = BASE_MAX_ORBS_PER_RUN + (regaliaMap.mw_hat ? 1 : 0);
  const absorbedOrbs = Array.isArray(savedDisc.absorbedOrbs)
    ? savedDisc.absorbedOrbs
        .filter((id, i, arr) => {
          const d = DISCOVERIES_DATA.find(x => x.id === id && x.type === 'orb');
          return !!d && discMap[id] === true && arr.indexOf(id) === i;
        })
        .slice(0, maxOrbsCap)
    : [];
  out.discoveries = { discovered: discMap, absorbedOrbs, everFound: everMap };

  const wardrobeMult = discMap.relic_wardrobe ? 2 : 1;
  const regaliaStaffBonus = regaliaMap.mw_robe_top ? 5 : 0;
  const maxCap = (BASE_MAX_STAFF + (instTechs.tech_charter ? CHARTER_BONUS_STAFF : 0) + regaliaStaffBonus) * wardrobeMult;
  const totalStaff = Math.max(1, Math.min(maxCap, Math.floor(num(savedInst.totalStaff, 1))));
  let artisans = Math.min(totalStaff, Math.floor(num(savedInst.artisans, 1)));
  let scholars = Math.min(totalStaff - artisans, Math.floor(num(savedInst.scholars, 0)));
  if (savedInst.totalStaff === undefined && savedInst.artisans === undefined) {
    artisans = 1;
    scholars = 0;
  }
  const research = num(savedInst.research, 0);
  const totalResearch = Math.max(research, num(savedInst.totalResearch, 0));
  out.institution = { totalStaff, artisans, scholars, research, totalResearch, techs: instTechs };

  const savedUnlocked = parsed.unlocked && typeof parsed.unlocked === 'object' ? parsed.unlocked : {};
  out.unlocked = {
    shop: savedUnlocked.shop === true,
    institution: savedUnlocked.institution === true || out.aeUpgrades.ae_eternal > 0,
    codex: savedUnlocked.codex === true || savedUnlocked.institution === true || out.aeUpgrades.ae_eternal > 0 || Object.keys(out.discoveries.discovered).length > 0 || Object.keys(out.discoveries.everFound).length > 0,
    tomes: savedUnlocked.tomes === true || savedUnlocked.bp === true,
    ae: savedUnlocked.ae === true,
    masterwork: savedUnlocked.masterwork === true || jUnlocked.story_6 === true || Object.keys(regaliaMap).length > 0,
    stations: cleanRevealMap(savedUnlocked.stations, STATIONS_DATA),
    shopItems: cleanRevealMap(savedUnlocked.shopItems, SHOP_DATA),
    techs: cleanRevealMap(savedUnlocked.techs, RESEARCH_TECHS_DATA)
  };
  if (out.aeUpgrades.ae_eternal > 0) {
    RESEARCH_TECHS_DATA.forEach(t => (out.unlocked.techs[t.id] = true));
  }
  out.buyMode = BUY_MODES.includes(String(parsed.buyMode)) ? String(parsed.buyMode) : '1';
  const savedDemo = parsed.demo && typeof parsed.demo === 'object' ? parsed.demo : {};
  out.demo = { endSeen: savedDemo.endSeen === true, peakMps: num(savedDemo.peakMps, 0) };
  out.equippedSpells = Array.isArray(parsed.equippedSpells)
    ? parsed.equippedSpells.filter((id, i, arr) => out.spells[id] === true && arr.indexOf(id) === i)
    : [];
  return out;
}

function formatNum(num) {
  if (typeof num !== 'number' || isNaN(num)) return '0';
  if (!isFinite(num)) return 'Infinity';
  if (num < 1000) return num % 1 === 0 ? num.toString() : num.toFixed(2);
  const suffixes = ['', 'K', 'M', 'B', 'T', 'Qa', 'Qi', 'Sx', 'Sp', 'Oc', 'No', 'Dc'];
  const tier = Math.floor(Math.log10(num) / 3);
  if (tier < suffixes.length) {
    const scaled = num / Math.pow(10, tier * 3);
    return scaled.toFixed(2) + suffixes[tier];
  }
  return num.toExponential(2).replace('+', '');
}

// ---------- Stations ----------
function isStationUnlocked(station) {
  if (!station) return false;
  if (!station.requiresTech) return true;
  return hasTech(station.requiresTech);
}

function getStationCost(station) {
  const owned = state.stations[station.id] || 0;
  return Math.floor(station.baseCost * Math.pow(station.growth, owned));
}

function getBulkCost(station, n) {
  const owned = state.stations[station.id] || 0;
  let total = 0;
  for (let i = 0; i < n; i++) {
    total += Math.floor(station.baseCost * Math.pow(station.growth, owned + i));
  }
  return total;
}

function getMaxBuy(station) {
  const owned = state.stations[station.id] || 0;
  let count = 0;
  let cost = 0;
  while (count < 100000) {
    const next = Math.floor(station.baseCost * Math.pow(station.growth, owned + count));
    if (!(cost + next <= state.materials)) break;
    cost += next;
    count++;
  }
  return { count, cost };
}

function getMilestoneMultiplier(owned) {
  let count = 0;
  for (const m of STATION_MILESTONES) {
    if (owned >= m) count++;
  }
  return Math.pow(1.5, count);
}

function getMilestoneProgress(owned) {
  let prev = 0;
  for (const m of STATION_MILESTONES) {
    if (owned < m) {
      const pct = Math.max(0, Math.min(100, ((owned - prev) / (m - prev)) * 100));
      return { prev, next: m, pct, done: false };
    }
    prev = m;
  }
  return { prev, next: 'MAX', pct: 100, done: true };
}


// ===================== v0.7 Royal Contracts =====================
// 18 timer-free Royal Contracts. The player is offered up to 3 randomized contracts and accepts 1 at a time.
// Contract progress, completed contracts, and Contract Wizard Power persist permanently across
// Tomes Prestiges, Aether Ascensions, and Masterwork Resets (only Hard Reset clears them).
const CONTRACT_OFFER_COUNT = 3;
const CONTRACT_TIERS = ['early', 'mid', 'late'];
const CONTRACT_TIER_LABELS = { early: 'Early', mid: 'Mid', late: 'Late' };

function cOwn(station, count, label) { return { kind: 'own', station, count, label: 'Own ' + formatNum(count) + ' ' + label }; }
function cSpend(currency, amount) {
  const names = { gold: 'Arcane Gold', research: 'Arcane Research', tomes: 'Tomes' };
  return { kind: 'spend', currency, amount, label: 'Spend ' + formatNum(amount) + ' ' + names[currency] };
}
function cCheck(fn, label, prog) { return { kind: 'check', fn, label, prog }; }

const CONTRACTS_DATA = [
  // ---- Early Tier (+9 WP) ----
  { id: 'militia_winter_cloak', tier: 'early', name: 'Militia Winter Cloak Order', client: 'Town Watch',
    quote: 'Frost hits the outer wall next week; the watchmen need basic enchanted wool.',
    reqText: 'Own 25 Spellwoven Hats + 15 Enchanted Cloaks + spend 500 Gold', wp: 1,
    reqs: [cOwn('hat', 25, 'Spellwoven Hats'), cOwn('cloak', 15, 'Enchanted Cloaks'), cSpend('gold', 500)] },
  { id: 'auditor_solvency_bond', tier: 'early', name: "Auditor's Solvency Bond", client: 'Royal Tax Office',
    quote: "Prove your late father's estate can pay its quarterly levy on time.",
    reqText: 'Reach 2,500 Arcane Gold + 4 Staff hired', wp: 1,
    reqs: [
      cCheck(() => (state.gold || 0) >= 2500, 'Reach 2,500 Arcane Gold', () => formatNum(state.gold || 0) + ' / 2,500'),
      cCheck(() => ((state.institution && state.institution.totalStaff) || 0) >= 4, '4 Staff hired', () => ((state.institution && state.institution.totalStaff) || 0) + ' / 4')
    ] },
  { id: 'harbor_guild_crates', tier: 'early', name: 'Harbor Guild Crates', client: 'Merchant Marine',
    quote: 'Salt air rots normal timber; seal our winter cargo holds with basic runes.',
    reqText: 'Own 40 Runed Chests + 20 Spellwoven Hats + spend 5,000 Gold', wp: 1,
    reqs: [cOwn('chest', 40, 'Runed Chests'), cOwn('hat', 20, 'Spellwoven Hats'), cSpend('gold', 5000)] },
  { id: 'border_garrison_staves', tier: 'early', name: 'Border Garrison Staves', client: 'Northern Army',
    quote: "Scouts need lightweight runed staves that won't snap in blizzards.",
    reqText: 'Own 30 Leyline Staffs + 25 Runed Chests + spend 15K Gold', wp: 2,
    reqs: [cOwn('staff', 30, 'Leyline Staffs'), cOwn('chest', 25, 'Runed Chests'), cSpend('gold', 15000)] },
  { id: 'town_hall_ward_tapestry', tier: 'early', name: 'Town Hall Ward Tapestry', client: "Mayor's Council",
    quote: 'Hang a protective weave in the council chamber before the autumn treaty.',
    reqText: 'Own 20 Arcane Tapestries + complete 1st Tomes Prestige', wp: 2,
    reqs: [cOwn('tapestry', 20, 'Arcane Tapestries'),
      cCheck(() => hasCompletedFirstTomesPrestige(), 'Complete 1st Tomes Prestige', () => hasCompletedFirstTomesPrestige() ? '✓' : '✗')] },
  { id: 'academy_primer_donation', tier: 'early', name: 'Academy Primer Donation', client: 'Village Schoolhouse',
    quote: 'Your scholars transcribe beginner rune primers for local children.',
    reqText: 'Spend 500 Arcane Research + 5 Tomes', wp: 2,
    reqs: [cSpend('research', 500), cSpend('tomes', 5)] },
  // ---- Mid Tier (+20 WP) ----
  { id: 'vanguard_supply_convoy', tier: 'mid', name: 'Vanguard Supply Convoy', client: 'Royal Quartermaster',
    quote: 'Full winter outfitters for an entire border battalion.',
    reqText: 'Own 75 Enchanted Cloaks + 50 Leyline Staffs + spend 100K Gold', wp: 3,
    reqs: [cOwn('cloak', 75, 'Enchanted Cloaks'), cOwn('staff', 50, 'Leyline Staffs'), cSpend('gold', 100000)] },
  { id: 'royal_scriptorium_inkwell', tier: 'mid', name: 'Royal Scriptorium Inkwell', client: 'Imperial Archivists',
    quote: "Your scholars' methods doubled our copying speed; fund a full wing of desks.",
    reqText: 'Own 12 Staff + spend 8K Arcane Research + 10 Tomes', wp: 3,
    reqs: [cCheck(() => ((state.institution && state.institution.totalStaff) || 0) >= 12, 'Own 12 Staff', () => ((state.institution && state.institution.totalStaff) || 0) + ' / 12'),
      cSpend('research', 8000), cSpend('tomes', 10)] },
  { id: 'archmage_lectern_commission', tier: 'mid', name: "Archmage's Lectern Commission", client: 'High Council',
    quote: "Craft a gilded reading lectern worthy of the capital's grand library.",
    reqText: 'Own 40 Gilded Lecterns + unlock Archives I (Tier 2 Research)', wp: 3,
    reqs: [cOwn('lectern', 40, 'Gilded Lecterns'),
      cCheck(() => isArchivesOneUnlocked(), 'Unlock Archives I (Tier 2 Research)', () => isArchivesOneUnlocked() ? '✓' : '✗')] },
  { id: 'solstice_parade_banners', tier: 'mid', name: 'Solstice Parade Banners', client: "Capital Herald's Guild",
    quote: 'Every noble house flies new tapestries for the Solstice; make ours impossible to ignore.',
    reqText: 'Own 60 Arcane Tapestries + 50 Gilded Lecterns + spend 600K Gold', wp: 3,
    reqs: [cOwn('tapestry', 60, 'Arcane Tapestries'), cOwn('lectern', 50, 'Gilded Lecterns'), cSpend('gold', 600000)] },
  { id: 'astral_envoy_vestments', tier: 'mid', name: 'Astral Envoy Vestments', client: 'Royal Court',
    quote: "Tailor star-threaded robes for the king's diplomatic delegation.",
    reqText: 'Own 30 Astral Vestments + spend 2M Gold', wp: 4,
    reqs: [cOwn('vestments', 30, 'Astral Vestments'), cSpend('gold', 2000000)] },
  { id: 'cathedral_ward_relic', tier: 'mid', name: 'Cathedral Ward Relic', client: 'Grand Abbey',
    quote: 'Furnish a complete celestial reliquary to shield the capital from astral storms.',
    reqText: 'Own 25 Celestial Wardrobes + unlock all 12 Researches', wp: 4,
    reqs: [cOwn('wardrobe', 25, 'Celestial Wardrobes'),
      cCheck(() => getCompletedResearchCount() >= RESEARCH_TECHS_DATA.length, 'Unlock all 12 Researches', () => getCompletedResearchCount() + ' / ' + RESEARCH_TECHS_DATA.length)] },
  // ---- Late Tier (+28 WP) ----
  { id: 'sovereign_coronation_regalia', tier: 'late', name: "Sovereign's Coronation Regalia", client: 'The Crown',
    quote: 'The realm formally recognizes your institution as its premier magical authority.',
    reqText: 'Complete 1st Aether Ascension + spend 15M Gold + 80 Tomes', wp: 5,
    reqs: [cCheck(() => hasCompletedFirstAetherAscension(), 'Complete 1st Aether Ascension', () => hasCompletedFirstAetherAscension() ? '✓' : '✗'),
      cSpend('gold', 15000000), cSpend('tomes', 80)] },
  { id: 'citadel_orb_attunement', tier: 'late', name: 'Citadel Orb Attunement', client: 'Order of the Inner Circle',
    quote: 'Prove your workshop can contain living Aether without cracking the walls.',
    reqText: 'Absorb 2 Arcane Orbs in one run + spend 50M Gold', wp: 4,
    reqs: [cCheck(() => getAbsorbedOrbsCount() >= 2, 'Absorb 2 Arcane Orbs in one run', () => getAbsorbedOrbsCount() + ' / 2'),
      cSpend('gold', 50000000)] },
  { id: 'archduke_astral_fleet', tier: 'late', name: "Archduke's Astral Fleet", client: 'Skyship Admiralty',
    quote: 'Our high-altitude crews freeze above the clouds; outfit every officer in starlight.',
    reqText: 'Own 55 Astral Vestments + 40 Celestial Wardrobes + spend 120M Gold', wp: 4,
    reqs: [cOwn('vestments', 55, 'Astral Vestments'), cOwn('wardrobe', 40, 'Celestial Wardrobes'), cSpend('gold', 120000000)] },
  { id: 'grand_library_endowment', tier: 'late', name: 'Grand Library Endowment', client: 'Chancellor of the Realm',
    quote: "Establish a permanent chair of Aether studies in your family's name.",
    reqText: 'Unlock Eternal Archives + spend 80K Arcane Research + 300 Tomes', wp: 5,
    reqs: [cCheck(() => !!(state.aeUpgrades && state.aeUpgrades.ae_eternal > 0), 'Unlock Eternal Archives', () => (state.aeUpgrades && state.aeUpgrades.ae_eternal > 0) ? '✓' : '✗'),
      cSpend('research', 80000), cSpend('tomes', 300)] },
  { id: 'demigod_tribute_offering', tier: 'late', name: 'Demigod Tribute Offering', client: 'Heralds of the Upper Plane',
    quote: 'The higher realms have noticed your anvil. Present a piece worthy of their gaze.',
    reqText: 'Forge 1 Masterwork Regalia piece + spend 300M Gold', wp: 5,
    reqs: [cCheck(() => getForgedRegaliaCount() >= 1, 'Forge 1 Masterwork Regalia piece', () => getForgedRegaliaCount() + ' / 1'),
      cSpend('gold', 300000000)] },
  { id: 'sovereign_masterwork_charter', tier: 'late', name: 'Sovereign Masterwork Charter', client: 'The High Pantheon',
    quote: 'Three divine relics from a mortal workshop—grant your academy eternal royal immunity.',
    reqText: 'Forge 3 Masterwork Regalia pieces + spend 1,200 Tomes', wp: 5,
    reqs: [cCheck(() => getForgedRegaliaCount() >= 3, 'Forge 3 Masterwork Regalia pieces', () => getForgedRegaliaCount() + ' / 3'),
      cSpend('tomes', 1200)] }
];

let activeShopSubView = 'shop';

function getContractById(id) {
  return CONTRACTS_DATA.find(c => c.id === id) || null;
}

function ensureContractsState() {
  if (!state.contracts || typeof state.contracts !== 'object') {
    state.contracts = { completed: [], offered: [], activeId: null, totalWp: 0 };
  }
  const c = state.contracts;
  if (!Array.isArray(c.completed)) c.completed = [];
  if (!Array.isArray(c.offered)) c.offered = [];
  if (typeof c.activeId !== 'string') c.activeId = null;
  return c;
}

function isContractCompleted(id) {
  const c = ensureContractsState();
  return c.completed.includes(id);
}

function getContractsCompletedCount() {
  return ensureContractsState().completed.length;
}

function getContractWizardPower() {
  const c = ensureContractsState();
  return CONTRACTS_DATA.reduce((sum, cd) => sum + (c.completed.includes(cd.id) ? cd.wp : 0), 0);
}

function hasCompletedFirstTomesPrestige() {
  return ((state.stats && state.stats.tomePrestiges) || 0) >= 1 || !!(state.unlocked && state.unlocked.institution);
}

function hasCompletedFirstAetherAscension() {
  return ((state.stats && state.stats.aeAscensions) || 0) >= 1 || ((state.stats && state.stats.lifetimeAE) || 0) > 0;
}

function isArchivesOneUnlocked() {
  return !!((state.tomeUpgrades && state.tomeUpgrades.tome_archives_1 > 0) || (state.aeUpgrades && state.aeUpgrades.ae_eternal > 0));
}

function getCompletedContractsInTier(tier) {
  const c = ensureContractsState();
  return CONTRACTS_DATA.filter(cd => cd.tier === tier && c.completed.includes(cd.id)).length;
}

function isContractTierUnlocked(tier) {
  if (tier === 'early') return true;
  if (tier === 'mid') {
    return hasCompletedFirstTomesPrestige() || (state.tomes || 0) > 0 || getCompletedContractsInTier('early') >= 4;
  }
  if (tier === 'late') {
    if (typeof DEMO_MODE !== 'undefined' && DEMO_MODE) return false;
    return hasCompletedFirstAetherAscension() || getCompletedResearchCount() >= RESEARCH_TECHS_DATA.length;
  }
  return false;
}

function getContractTierUnlockHint(tier) {
  if (tier === 'mid') return 'Unlocks after your 1st Tomes Prestige (or after completing 4 Early contracts).';
  if (tier === 'late') return 'Unlocks after your 1st Aether Ascension (or after unlocking all 12 Researches).';
  return '';
}

// Stage-aware dealing: fill the 3 slots starting from the lowest unlocked tier that still has
// uncompleted contracts, then spill upward. This keeps early/doable options on the board.
function dealContractOffers() {
  const c = ensureContractsState();
  const offers = [];
  for (const tier of CONTRACT_TIERS) {
    if (offers.length >= CONTRACT_OFFER_COUNT) break;
    if (!isContractTierUnlocked(tier)) continue;
    const pool = CONTRACTS_DATA.filter(cd => cd.tier === tier && !c.completed.includes(cd.id)).map(cd => cd.id);
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
    }
    while (pool.length > 0 && offers.length < CONTRACT_OFFER_COUNT) offers.push(pool.pop());
  }
  c.offered = offers;
  return offers;
}

// Keep offers valid: drop completed/locked/duplicate/unknown ids, keep the active contract on the board,
// and top up empty slots (e.g. when a new tier unlocks and fewer than 3 were available before).
function refreshContractOffers() {
  const c = ensureContractsState();
  const valid = (id) => {
    const cd = getContractById(id);
    return !!cd && !c.completed.includes(id) && isContractTierUnlocked(cd.tier);
  };
  if (c.activeId && !valid(c.activeId)) c.activeId = null;
  let offers = c.offered.filter((id, i, arr) => valid(id) && arr.indexOf(id) === i);
  if (c.activeId && !offers.includes(c.activeId)) offers.unshift(c.activeId);
  offers = offers.slice(0, CONTRACT_OFFER_COUNT);
  if (offers.length < CONTRACT_OFFER_COUNT) {
    const fresh = [];
    for (const tier of CONTRACT_TIERS) {
      if (!isContractTierUnlocked(tier)) continue;
      const pool = CONTRACTS_DATA.filter(cd => cd.tier === tier && !c.completed.includes(cd.id) && !offers.includes(cd.id)).map(cd => cd.id);
      for (let i = pool.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        const tmp = pool[i]; pool[i] = pool[j]; pool[j] = tmp;
      }
      while (pool.length > 0 && offers.length + fresh.length < CONTRACT_OFFER_COUNT) fresh.push(pool.pop());
      if (offers.length + fresh.length >= CONTRACT_OFFER_COUNT) break;
    }
    offers = offers.concat(fresh);
  }
  c.offered = offers;
  return offers;
}

function getContractCurrency(currency) {
  if (currency === 'gold') return state.gold || 0;
  if (currency === 'research') return (state.institution && state.institution.research) || 0;
  if (currency === 'tomes') return state.tomes || 0;
  return 0;
}

function spendContractCurrency(currency, amount) {
  if (currency === 'gold') state.gold = Math.max(0, (state.gold || 0) - amount);
  else if (currency === 'research') state.institution.research = Math.max(0, (state.institution.research || 0) - amount);
  else if (currency === 'tomes') state.tomes = Math.max(0, (state.tomes || 0) - amount);
}

function isContractReqMet(req) {
  if (req.kind === 'own') return (state.stations[req.station] || 0) >= req.count;
  if (req.kind === 'spend') return getContractCurrency(req.currency) >= req.amount;
  if (req.kind === 'check') return !!req.fn();
  return false;
}

function getContractReqProgress(req) {
  if (req.kind === 'own') return Math.min(state.stations[req.station] || 0, req.count) + ' / ' + req.count;
  if (req.kind === 'spend') return formatNum(getContractCurrency(req.currency)) + ' / ' + formatNum(req.amount);
  if (req.kind === 'check') return req.prog ? req.prog() : (req.fn() ? '✓' : '✗');
  return '';
}

function isContractReady(id) {
  const cd = getContractById(id);
  if (!cd || isContractCompleted(id)) return false;
  return cd.reqs.every(isContractReqMet);
}

function isActiveContractReady() {
  const c = ensureContractsState();
  return !!c.activeId && isContractReady(c.activeId);
}

function acceptContract(id) {
  if (isMortalLocked()) return false;
  if (DEMO_MODE) { const dcd = getContractById(id); if (dcd && dcd.tier === 'late') return false; }
  const c = ensureContractsState();
  refreshContractOffers();
  if (!c.offered.includes(id) || c.completed.includes(id)) return false;
  if (c.activeId === id) return false;
  const switched = !!c.activeId;
  c.activeId = id;
  const cd = getContractById(id);
  showToast((switched ? 'Switched to contract: ' : 'Accepted contract: ') + cd.name);
  updateUI();
  return true;
}

function abandonContract() {
  const c = ensureContractsState();
  if (!c.activeId) return false;
  const cd = getContractById(c.activeId);
  c.activeId = null;
  showToast('Abandoned ' + (cd ? cd.name : 'contract') + ' — no penalty. Pick any offered contract.');
  updateUI();
  return true;
}

function completeContract(id) {
  if (isMortalLocked()) return false;
  const c = ensureContractsState();
  const target = id || c.activeId;
  if (!target || c.activeId !== target) return false;
  const cd = getContractById(target);
  if (!cd || c.completed.includes(target)) return false;
  if (!cd.reqs.every(isContractReqMet)) return false;
  cd.reqs.forEach(req => { if (req.kind === 'spend') spendContractCurrency(req.currency, req.amount); });
  c.completed.push(target);
  c.totalWp = getContractWizardPower();
  c.activeId = null;
  c.offered = [];
  dealContractOffers();
  refreshContractOffers();
  const done = DEMO_MODE ? c.completed.filter(id => { const x = getContractById(id); return x && x.tier !== 'late'; }).length >= 12 : c.completed.length >= CONTRACTS_DATA.length;
  showToast('Contract fulfilled: ' + cd.name + ' (+' + cd.wp + ' Wizard Power)!' + (done ? (DEMO_MODE ? ' All 12 Demo Royal Contracts complete!' : ' All 18 Royal Contracts complete!') : ' 3 fresh offers posted.'));
  updateUI();
  return true;
}
// ===================== end v0.7 Royal Contracts =====================

// ---------- Shop & Wizard Power ----------
// ---------- Discoveries & Codex ----------
function isDiscoveryFound(id) {
  return !!(state.discoveries && state.discoveries.discovered && state.discoveries.discovered[id]);
}

function isOrbAbsorbed(id) {
  return !!(state.discoveries && Array.isArray(state.discoveries.absorbedOrbs) && state.discoveries.absorbedOrbs.includes(id));
}

function isRelicActive(id) {
  const d = DISCOVERIES_DATA.find(x => x.id === id && x.type === 'relic');
  return !!(d && isDiscoveryFound(id));
}

function getAbsorbedOrbsCount() {
  return (state.discoveries && Array.isArray(state.discoveries.absorbedOrbs)) ? state.discoveries.absorbedOrbs.length : 0;
}

function getActiveRelicsCount() {
  return DISCOVERIES_DATA.filter(d => d.type === 'relic' && isDiscoveryFound(d.id)).length;
}

function getRunDiscoveriesCount() {
  return DISCOVERIES_DATA.filter(d => isDiscoveryFound(d.id)).length;
}

function getLifetimeDiscoveriesCount() {
  if (!state.discoveries || !state.discoveries.everFound) return 0;
  return DISCOVERIES_DATA.filter(d => (state.discoveries.everFound[d.id] || 0) > 0).length;
}

function hasRegalia(id) {
  return !!(state.masterwork && state.masterwork.regalia && state.masterwork.regalia[id]);
}

function getForgedRegaliaCount() {
  return MASTERWORK_REGALIA_DATA.filter(r => hasRegalia(r.id)).length;
}

function getMaxOrbsPerRun() {
  return BASE_MAX_ORBS_PER_RUN + (hasRegalia('mw_hat') ? 1 : 0);
}

function getCompletedResearchCount() {
  return RESEARCH_TECHS_DATA.filter(t => hasTech(t.id)).length;
}

function getMaxedSpellsCount() {
  return SPELLS_DATA.filter(sp => getSpellRank(sp.id) >= MAX_SPELL_RANK).length;
}

function hasAethericMastery() {
  return !!(state.aeUpgrades && state.aeUpgrades.ae_no_reset > 0);
}

function isJournalUnlocked(id) {
  return !!(state.journal && state.journal.unlocked && state.journal.unlocked[id]);
}

function getJournalUnlockedCount() {
  return STORY_JOURNAL_DATA.filter(e => isJournalUnlocked(e.id)).length;
}

function hasUnreadJournalEntry() {
  if (!state.journal || !state.journal.unread) return false;
  return STORY_JOURNAL_DATA.some(e => state.journal.unread[e.id] === true);
}

function markAllJournalRead() {
  if (!state.journal) return;
  state.journal.unread = {};
}

function hasReadyRegaliaToForge() {
  if (!state.unlocked || !state.unlocked.masterwork) return false;
  return MASTERWORK_REGALIA_DATA.some(r => !hasRegalia(r.id) && r.check() && ((state.masterwork && state.masterwork.materials) || 0) >= r.cost);
}

function hasPendingUnabsorbedOrb() {
  if (getAbsorbedOrbsCount() >= getMaxOrbsPerRun()) return false;
  return DISCOVERIES_DATA.some(d => d.type === 'orb' && isDiscoveryFound(d.id) && !isOrbAbsorbed(d.id));
}

function hasAnyTier1Tech() {
  return RESEARCH_TECHS_DATA.some(t => t.tier === 1 && hasTech(t.id));
}

function getUnlockedSpellsCount() {
  return SPELLS_DATA.filter(sp => isSpellUnlocked(sp.id)).length;
}

function hasSecret(id) {
  return !!(state.secrets && state.secrets[id] === true);
}

function getSecretsUnlockedCount() {
  return SECRET_DISCOVERIES_DATA.filter(s => hasSecret(s.id)).length;
}

function hasUnreadSecret() {
  if (!state.secretsUnread) return false;
  return SECRET_DISCOVERIES_DATA.some(s => state.secretsUnread[s.id] === true);
}

function markAllSecretsRead() {
  state.secretsUnread = {};
}

function getTotalShopRanks() {
  return SHOP_DATA.reduce((sum, item) => sum + ((state.shop && state.shop[item.id]) || 0), 0);
}

function formatDurationMMSS(sec) {
  const s = Math.max(0, Math.floor(sec || 0));
  const m = Math.floor(s / 60);
  const rem = s % 60;
  return m + ':' + (rem < 10 ? '0' : '') + rem;
}

function advanceIvoryTower(dt) {
  if (!(dt > 0)) return;
  const inst = state.institution;
  const scholars = (inst && inst.scholars) || 0;
  const artisans = (inst && inst.artisans) || 0;
  if (scholars >= 1 && artisans === 0) {
    state.ivoryTowerSeconds = (state.ivoryTowerSeconds || 0) + dt;
  } else {
    state.ivoryTowerSeconds = 0;
  }
}

function showSecretBanner(sec) {
  activeBannerDiscoveryId = sec.id;
  activeBannerKind = 'secret';
  const banner = document.getElementById('discovery-banner');
  if (!banner) return;
  banner.classList.add('banner-secret');
  setText('disp-banner-title', 'Secret Discovery: ' + sec.name);
  setText('disp-banner-sub', sec.perkDesc + ' — Open Codex -> Secrets to read the dispatch.');
  setText('btn-banner-codex', 'Secrets');
  setHidden(banner, false);
}

function unlockSecret(id, announce) {
  const sec = SECRET_DISCOVERIES_DATA.find(s => s.id === id);
  if (!sec || hasSecret(id)) return false;
  if (!state.secrets) state.secrets = {};
  if (!state.secretsUnread) state.secretsUnread = {};
  state.secrets[id] = true;
  state.secretsUnread[id] = true;
  if (state.unlocked) state.unlocked.codex = true;
  if (announce) {
    showToast('Secret Discovery! ' + sec.name + ' (' + sec.perkDesc + ')');
    showSecretBanner(sec);
  }
  return true;
}

function checkSecrets(announce) {
  let newlyUnlocked = null;
  SECRET_DISCOVERIES_DATA.forEach(sec => {
    if (sec.eventTrigger) return;
    if (!hasSecret(sec.id) && sec.check()) {
      if (unlockSecret(sec.id, false)) {
        newlyUnlocked = sec;
        if (announce) showToast('Secret Discovery! ' + sec.name + ' (' + sec.perkDesc + ')');
      }
    }
  });
  if (newlyUnlocked && announce) {
    showSecretBanner(newlyUnlocked);
  }
  return !!newlyUnlocked;
}

function checkEventSecrets(triggerKind, announce) {
  let newlyUnlocked = null;
  SECRET_DISCOVERIES_DATA.forEach(sec => {
    if (sec.eventTrigger !== triggerKind) return;
    if (!hasSecret(sec.id) && sec.check()) {
      if (unlockSecret(sec.id, false)) {
        newlyUnlocked = sec;
        if (announce) showToast('Secret Discovery! ' + sec.name + ' (' + sec.perkDesc + ')');
      }
    }
  });
  if (newlyUnlocked && announce) {
    showSecretBanner(newlyUnlocked);
  }
  return !!newlyUnlocked;
}

function hasAnyAutomationOwned() {
  return AE_UPGRADES_DATA.some(u => !!u.automation && ((state.aeUpgrades && state.aeUpgrades[u.id]) || 0) > 0);
}

function togglePauseAllAutomations() {
  state.automationsPaused = !state.automationsPaused;
  showToast(state.automationsPaused
    ? 'All Automations paused — safe to hunt build-specific Secrets!'
    : 'All Automations resumed!');
  updateUI();
}

function showDiscoveryBanner(d) {
  activeBannerDiscoveryId = d.id;
  activeBannerKind = 'discovery';
  const banner = document.getElementById('discovery-banner');
  if (!banner) return;
  banner.classList.remove('banner-secret');
  if (d.type === 'orb') {
    setText('disp-banner-title', 'Discovered Orb: ' + d.name);
    setText('disp-banner-sub', 'Open Codex to inspect and absorb (' + getAbsorbedOrbsCount() + '/' + getMaxOrbsPerRun() + ' slots used).');
  } else {
    setText('disp-banner-title', 'Discovered & Active: ' + d.name);
    setText('disp-banner-sub', d.effectDesc);
  }
  setText('btn-banner-codex', 'Codex');
  setHidden(banner, false);
}

function showJournalBanner(entry) {
  activeBannerDiscoveryId = entry.id;
  activeBannerKind = entry.unlocksMasterwork ? 'masterwork' : 'journal';
  const banner = document.getElementById('discovery-banner');
  if (!banner) return;
  banner.classList.remove('banner-secret');
  setText('disp-banner-title', 'Act I Journal: ' + entry.title);
  setText('disp-banner-sub', entry.unlocksMasterwork ? 'Masterwork Forge unlocked! Open the Masterwork tab or read in Journal.' : 'New chronicle entry unlocked in Codex -> Act I Journal.');
  setText('btn-banner-codex', entry.unlocksMasterwork ? 'Masterwork' : 'Journal');
  setHidden(banner, false);
}

function dismissDiscoveryBanner() {
  activeBannerDiscoveryId = null;
  const banner = document.getElementById('discovery-banner');
  if (banner) setHidden(banner, true);
}

function checkJournal(announce) {
  if (!state.journal) state.journal = { unlocked: {}, unread: {} };
  if (!state.journal.unlocked) state.journal.unlocked = {};
  if (!state.journal.unread) state.journal.unread = {};
  let newlyUnlocked = null;
  STORY_JOURNAL_DATA.forEach(entry => {
    if (state.journal.unlocked[entry.id]) return;
    if (entry.check()) {
      state.journal.unlocked[entry.id] = true;
      state.journal.unread[entry.id] = true;
      if (state.unlocked) state.unlocked.codex = true;
      if (entry.unlocksMasterwork && state.unlocked) {
        state.unlocked.masterwork = true;
      }
      newlyUnlocked = entry;
      if (announce) {
        if (entry.unlocksMasterwork) {
          showToast('Chronicle Unlocked: ' + entry.title + ' — Masterwork Forge unlocked!');
        } else {
          showToast('Act I Journal: ' + entry.title + ' unlocked.');
        }
      }
    }
  });
  if (newlyUnlocked && announce) {
    showJournalBanner(newlyUnlocked);
  }
  return !!newlyUnlocked;
}

function checkDiscoveries(announce) {
  if (!state.discoveries) state.discoveries = { discovered: {}, absorbedOrbs: [], everFound: {} };
  if (!state.discoveries.discovered) state.discoveries.discovered = {};
  if (!state.discoveries.everFound) state.discoveries.everFound = {};
  let newlyFound = null;
  DISCOVERIES_DATA.forEach(d => {
    if (state.discoveries.discovered[d.id]) return;
    if (d.check()) {
      state.discoveries.discovered[d.id] = true;
      state.discoveries.everFound[d.id] = (state.discoveries.everFound[d.id] || 0) + 1;
      if (state.unlocked) state.unlocked.codex = true;
      newlyFound = d;
      if (announce) {
        if (d.type === 'orb') {
          showToast('Discovery! ' + d.name + ' uncovered — open Codex to absorb!');
        } else {
          showToast('Discovery! ' + d.name + ' crafted & active for this Aether run!');
        }
      }
    }
  });
  if (newlyFound && announce) {
    showDiscoveryBanner(newlyFound);
  }
  return !!newlyFound;
}

function absorbOrb(id) {
  const d = DISCOVERIES_DATA.find(x => x.id === id && x.type === 'orb');
  if (!d) return false;
  if (!isDiscoveryFound(id)) return false;
  if (isOrbAbsorbed(id)) return false;
  if (getAbsorbedOrbsCount() >= getMaxOrbsPerRun()) return false;
  state.discoveries.absorbedOrbs.push(id);
  if (activeBannerDiscoveryId === id) dismissDiscoveryBanner();
  showToast('Absorbed ' + d.name + '! Active until your next Aether Ascension.');
  updateUI();
  return true;
}

function getShopRank(id) {
  return state.shop[id] || 0;
}

function getShopCost(item) {
  const orbDiscount = isOrbAbsorbed('orb_gilded') ? 0.8 : 1;
  const vaultDiscount = hasSecret('sec_vault') ? 0.96 : 1;
  const effMult = hasRegalia('mw_boots') ? (1 + (item.costMult - 1) * 0.90) : item.costMult;
  return Math.floor(item.baseCost * Math.pow(effMult, getShopRank(item.id)) * orbDiscount * vaultDiscount);
}

function getShopWizardPower() {
  return SHOP_DATA.reduce((sum, item) => sum + item.power * getShopRank(item.id), 0);
}

// Total Wizard Power = Shop Wizard Power (resets on Aether) + permanent Contract Wizard Power (never resets)
function getWizardPower() {
  return getShopWizardPower() + getContractWizardPower();
}

function getWizardPowerMultiplier() {
  const perPoint = POWER_PER_POINT + (isRelicActive('relic_cloak') ? 0.005 : 0);
  return 1 + getWizardPower() * perPoint;
}

// ---------- Spells & Spell Empowerment ----------
function isSpellUnlocked(spell) {
  const id = typeof spell === 'string' ? spell : spell.id;
  return !!(state.spells && state.spells[id]);
}

function getMaxSpellRank() {
  return Math.min(MAX_SPELL_RANK, 1 + ((state.aeUpgrades && state.aeUpgrades.ae_spell_amp) || 0));
}

function getSpellRank(id) {
  if (!isSpellUnlocked(id)) return 0;
  return Math.max(1, (state.spellLevels && state.spellLevels[id]) || 1);
}

function getSpellUpgradeCost(sp) {
  const rank = getSpellRank(sp.id);
  return Math.floor(sp.cost * Math.pow(3, rank));
}

function getSpellStrengthMultiplier() {
  const conduitMult = hasTech('tech_conduit') ? 1.25 : 1;
  const loomsMult = isOrbAbsorbed('orb_looms') ? 1.30 : 1;
  const staffRelicMult = isRelicActive('relic_staff') ? 1.25 : 1;
  const hatMult = hasRegalia('mw_hat') ? 1.50 : 1;
  const unboundMult = hasSecret('sec_unbound') ? 1.10 : 1;
  return conduitMult * loomsMult * staffRelicMult * hatMult * unboundMult;
}

function getSpellEffectScale(id) {
  const rank = getSpellRank(id);
  if (rank <= 0) return 0;
  const rankScale = 1 + (rank - 1) * 0.5;
  return rankScale * getSpellStrengthMultiplier();
}

function getMaxSpellSlots() {
  const slot2 = hasTech('tech_slot2') ? 1 : 0;
  const slot3 = (state.aeUpgrades && state.aeUpgrades.ae_slot3 > 0) ? 1 : 0;
  return Math.min(MAX_SPELL_SLOTS, BASE_SPELL_SLOTS + slot2 + slot3);
}

function getEquippedSpells() {
  const slots = getMaxSpellSlots();
  return (state.equippedSpells || [])
    .filter((id, i, arr) => isSpellUnlocked(id) && arr.indexOf(id) === i)
    .slice(0, slots)
    .map(id => SPELLS_DATA.find(s => s.id === id))
    .filter(Boolean);
}

function isSpellEquipped(id) {
  return getEquippedSpells().some(s => s.id === id);
}

function getSpellBonusSum(key) {
  return getEquippedSpells().reduce((sum, sp) => {
    if (!sp[key]) return sum;
    return sum + sp[key] * getSpellEffectScale(sp.id);
  }, 0);
}

function getBonusSum(key) {
  let sum = 0;
  SHOP_DATA.forEach(item => { if (item[key]) sum += item[key] * getShopRank(item.id); });
  sum += getSpellBonusSum(key);
  return sum;
}

function formatSpellEffectSummary(sp) {
  const scale = isSpellUnlocked(sp.id) ? getSpellEffectScale(sp.id) : getSpellStrengthMultiplier();
  const parts = [];
  if (sp.cloth) parts.push('+' + Math.round(sp.cloth * scale * 100) + '% Cloth');
  if (sp.wood) parts.push('+' + Math.round(sp.wood * scale * 100) + '% Wood');
  if (sp.gold) parts.push('+' + Math.round(sp.gold * scale * 100) + '% Gold');
  if (sp.tomes) parts.push('+' + Math.round(sp.tomes * scale * 100) + '% Tomes');
  if (sp.all) parts.push('+' + Math.round(sp.all * scale * 100) + '% Materials');
  if (sp.staff) parts.push('+' + Math.round(sp.staff * scale * 100) + '% Staff');
  if (sp.ae) parts.push('+' + Math.round(sp.ae * scale * 100) + '% Aether');
  return parts.join(', ');
}

// ---------- Staff & Arcane Research ----------
function hasTech(id) {
  return !!(state.institution && state.institution.techs && state.institution.techs[id]);
}

function isResearchTierUnlocked(tier) {
  if (!state.unlocked || !state.unlocked.institution) return false;
  if (tier <= 1) return true;
  if (state.aeUpgrades && state.aeUpgrades.ae_eternal > 0) return true;
  if (tier === 2) return (state.tomeUpgrades && state.tomeUpgrades.tome_archives_1 > 0);
  if (tier === 3) return (state.tomeUpgrades && state.tomeUpgrades.tome_archives_2 > 0);
  return false;
}

function getMaxStaff() {
  const baseCap = BASE_MAX_STAFF + (hasTech('tech_charter') ? CHARTER_BONUS_STAFF : 0) + (hasRegalia('mw_robe_top') ? 5 : 0);
  return baseCap * (isRelicActive('relic_wardrobe') ? 2 : 1);
}

function getRecruitStaffCost() {
  const recruited = Math.max(0, (state.institution.totalStaff || 1) - 1);
  const charterDiscount = hasTech('tech_charter') ? 0.75 : 1;
  const orbDiscount = isOrbAbsorbed('orb_gilded') ? 0.8 : 1;
  return Math.floor(STAFF_BASE_COST * Math.pow(STAFF_COST_MULT, recruited) * charterDiscount * orbDiscount);
}

function getUnassignedStaff() {
  const inst = state.institution;
  return Math.max(0, (inst.totalStaff || 0) - (inst.artisans || 0) - (inst.scholars || 0));
}

function getStaffOutputMultiplier() {
  const appRank = (state.tomeUpgrades && state.tomeUpgrades.tome_4) || 0;
  const robeTopMult = hasRegalia('mw_robe_top') ? 1.50 : 1;
  const oneManMult = hasSecret('sec_oneman') ? 1.10 : 1;
  return (1 + appRank * 0.10) * (1 + getSpellBonusSum('staff')) * robeTopMult * oneManMult;
}

function getArtisanPerStaffBonus() {
  return hasTech('tech_tools') ? 0.15 : 0.08;
}

function getArtisanMultiplier() {
  const artisans = (state.institution && state.institution.artisans) || 0;
  return 1 + artisans * getArtisanPerStaffBonus() * getStaffOutputMultiplier();
}

function getFabricatorBaseMPS() {
  const artisans = (state.institution && state.institution.artisans) || 0;
  if (artisans <= 0) return 0;
  const focusMult = hasTech('tech_fabrication') ? 2 : 1;
  return artisans * FABRICATOR_BASE_MPS * focusMult * getStaffOutputMultiplier() * getGlobalMaterialsMultiplier();
}

function getResearchPerSec() {
  if (!state.unlocked || !state.unlocked.institution) return 0;
  const scholars = (state.institution && state.institution.scholars) || 0;
  if (scholars <= 0) return 0;
  const artisans = (state.institution && state.institution.artisans) || 0;
  const scriptoriumMult = hasTech('tech_scriptorium') ? 2 : 1;
  const powerBoost = 1 + getWizardPower() * POWER_RESEARCH_PER_POINT;
  const inkMult = isOrbAbsorbed('orb_ink') ? 1.75 : 1;
  const regentMult = isOrbAbsorbed('orb_regent') ? (1 + 0.05 * artisans) : 1;
  const capMult = isRelicActive('relic_cap') ? (1 + Math.floor((state.stations.hat || 0) / 10) * 0.10) : 1;
  const robeBottomMult = hasRegalia('mw_robe_bottom') ? 2 : 1;
  const ivoryMult = hasSecret('sec_ivory') ? 1.10 : 1;
  const scalesMult = hasSecret('sec_scales') ? 1.08 : 1;
  const librarianMult = hasSecret('sec_librarian') ? 1.10 : 1;
  return scholars * 0.38 * scriptoriumMult * getStaffOutputMultiplier() * powerBoost * getUnspentAESynergyMultiplier() * (state.aeUpgrades.ae_1 > 0 ? 3 : 1) * inkMult * regentMult * capMult * robeBottomMult * ivoryMult * scalesMult * librarianMult;
}

function getInstitutionLean() {
  const artisans = (state.institution && state.institution.artisans) || 0;
  const scholars = (state.institution && state.institution.scholars) || 0;
  const assigned = artisans + scholars;
  if (assigned === 0) {
    return { key: 'hybrid', label: 'Hybrid Balance', detail: 'No staff assigned yet' };
  }
  const artPct = Math.round((artisans / assigned) * 100);
  const schPct = 100 - artPct;
  const splitText = artPct + '% Artisan / ' + schPct + '% Scholar';
  if (artisans / assigned > 0.6) {
    return { key: 'artisan', label: 'Artisan Lean', detail: splitText };
  }
  if (scholars / assigned > 0.6) {
    return { key: 'scholar', label: 'Scholar Lean', detail: splitText };
  }
  return { key: 'hybrid', label: 'Hybrid Balance', detail: splitText };
}

function getCraftMultiplier(craft) {
  const loomMult = hasTech('tech_looms') ? 1.35 : 1;
  const orbLoomsMult = isOrbAbsorbed('orb_looms') ? 1.5 : 1;
  const glovesMult = hasRegalia('mw_gloves') ? 2 : 1;
  const secretCraftMult = (craft === 'cloth' && hasSecret('sec_clothier'))
    ? 1.10
    : ((craft === 'wood' && hasSecret('sec_carpenter')) ? 1.10 : 1);
  return (1 + getBonusSum(craft)) * (1 + getBonusSum('all')) * loomMult * orbLoomsMult * glovesMult * secretCraftMult;
}

function getGoldMultiplier() {
  const ledgerMult = hasTech('tech_ledger') ? 1.4 : 1;
  const orbGildedMult = isOrbAbsorbed('orb_gilded') ? 2 : 1;
  const bootsMult = hasRegalia('mw_boots') ? 2 : 1;
  const asceticMult = hasSecret('sec_ascetic') ? 1.10 : 1;
  return (1 + getBonusSum('gold')) * ledgerMult * orbGildedMult * bootsMult * asceticMult;
}

// ---------- Automation ----------
function isAutoEnabled(id) {
  return !state.autoEnabled || state.autoEnabled[id] !== false;
}

// ---------- Prestige bonuses ----------
function getUnspentTomeBonusMultiplier() {
  const folioRank = state.tomeUpgrades.tome_2 || 0;
  if (folioRank === 0 || state.tomes <= 0) return 1;
  return 1 + Math.pow(state.tomes, 0.35) * (folioRank * 0.15);
}

function getUnspentAESynergyMultiplier() {
  if (state.aether <= 0) return 1;
  const resBoost = 1 + (state.aeUpgrades.ae_2 || 0) * 0.15;
  return 1 + Math.pow(state.aether, 0.40) * 0.25 * resBoost;
}

function getGlobalMaterialsMultiplier() {
  let mult = 1;
  mult *= 1 + (state.tomeUpgrades.tome_1 || 0) * 0.10;
  mult *= getUnspentTomeBonusMultiplier();
  mult *= 1 + (state.tomeUpgrades.tome_3 || 0) * 0.10;
  mult *= Math.pow(1.25, state.tomeUpgrades.tome_6 || 0);
  if (state.aeUpgrades.ae_1 > 0) mult *= 2;
  mult *= getUnspentAESynergyMultiplier();
  mult *= Math.pow(1.5, state.aeUpgrades.ae_7 || 0);
  mult *= getWizardPowerMultiplier();
  mult *= getArtisanMultiplier();
  if (isOrbAbsorbed('orb_regent')) {
    mult *= 1 + 0.05 * ((state.institution && state.institution.scholars) || 0);
  }
  if (hasSecret('sec_humble')) mult *= 1.08;
  if (hasSecret('sec_scales')) mult *= 1.08;
  return mult;
}

function getStationMPS(station) {
  const owned = state.stations[station.id] || 0;
  if (owned === 0) return 0;
  const minimalistMult = hasSecret('sec_minimalist') ? 1.10 : 1;
  return owned * station.baseProd * getMilestoneMultiplier(owned) * getGlobalMaterialsMultiplier() * getCraftMultiplier(station.craft) * minimalistMult;
}

function getStationTotalMPS() {
  return STATIONS_DATA.reduce((sum, s) => sum + getStationMPS(s), 0);
}

function getTotalMPS() {
  return getStationTotalMPS() + getFabricatorBaseMPS();
}

function getGoldPerSec() {
  const mps = getStationTotalMPS();
  if (!(mps > 0)) return 0;
  return Math.pow(mps, 0.55) * 0.25 * getGoldMultiplier();
}

function getTomeGainMultiplier() {
  const techMult = hasTech('tech_tome_synthesis') ? 1.35 : 1;
  const inkMult = isOrbAbsorbed('orb_ink') ? 1.25 : 1;
  const robeBottomMult = hasRegalia('mw_robe_bottom') ? 1.50 : 1;
  const silentMult = hasSecret('sec_silent') ? 1.09 : 1;
  const polymathMult = hasSecret('sec_polymath') ? 1.08 : 1;
  return (1 + (state.tomeUpgrades.tome_5 || 0) * 0.15) * (1 + (state.aeUpgrades.ae_4 || 0) * 0.25) * (1 + getSpellBonusSum('tomes')) * techMult * inkMult * robeBottomMult * silentMult * polymathMult;
}

function getRawPendingTomes() {
  if (state.materials < TOME_UNLOCK) return 0;
  const raw = Math.pow(state.materials / TOME_UNLOCK, TOME_EXPONENT);
  return Math.floor(raw * getTomeGainMultiplier());
}

function getPendingTomes() {
  const raw = getRawPendingTomes();
  if (!hasAethericMastery()) return raw;
  const claimed = (state.stats && state.stats.claimedTomeGain) || 0;
  return Math.max(0, raw - claimed);
}

function getAEGainMultiplier() {
  const techMult = hasTech('tech_thesis') ? 1.30 : 1;
  const wardrobeMult = isRelicActive('relic_wardrobe') ? 1.50 : 1;
  const wandMult = hasRegalia('mw_wand') ? 2 : 1;
  const miserMult = hasSecret('sec_miser') ? 1.10 : 1;
  const polymathMult = hasSecret('sec_polymath') ? 1.08 : 1;
  return (1 + (state.aeUpgrades.ae_8 || 0) * 0.20) * (1 + getSpellBonusSum('ae')) * techMult * wardrobeMult * wandMult * miserMult * polymathMult;
}

function getRawPendingAE() {
  if (state.materials < AE_UNLOCK) return 0;
  const raw = Math.pow(state.materials / AE_UNLOCK, AE_EXPONENT);
  return Math.floor(raw * getAEGainMultiplier());
}

function getPendingAE() {
  const raw = getRawPendingAE();
  if (!hasAethericMastery()) return raw;
  const claimed = (state.stats && state.stats.claimedAEGain) || 0;
  return Math.max(0, raw - claimed);
}

function getMasterworkPerSec() {
  if (!state.unlocked || !state.unlocked.masterwork) return 0;
  const mps = getTotalMPS();
  if (mps < MW_MPS_THRESHOLD) return 0;
  const lifeAE = Math.max(1, (state.stats && state.stats.lifetimeAE) || state.aether || 1);
  const aeFactor = 1 + Math.log10(lifeAE);
  const wandMult = hasRegalia('mw_wand') ? 2 : 1;
  const starlightMult = hasSecret('sec_starlight') ? 1.15 : 1;
  return Math.pow(Math.max(1, mps / MW_MPS_THRESHOLD), 0.18) * MW_RATE_BASE * aeFactor * wandMult * starlightMult;
}

// ---------- Progressive unfolding ----------
function updateReveals() {
  const u = state.unlocked;
  if (!u.stations || typeof u.stations !== 'object') u.stations = {};
  if (!u.shopItems || typeof u.shopItems !== 'object') u.shopItems = {};
  if (!u.techs || typeof u.techs !== 'object') u.techs = {};

  STATIONS_DATA.forEach(s => {
    if (!isStationUnlocked(s)) return;
    if (u.stations[s.id]) return;
    if ((state.stations[s.id] || 0) > 0 || state.materials >= getStationCost(s)) u.stations[s.id] = true;
  });
  SHOP_DATA.forEach(item => {
    if (u.shopItems[item.id]) return;
    if (getShopRank(item.id) > 0 || state.gold >= getShopCost(item)) u.shopItems[item.id] = true;
  });
  RESEARCH_TECHS_DATA.forEach(t => {
    if (!isResearchTierUnlocked(t.tier)) return;
    if (u.techs[t.id]) return;
    if (hasTech(t.id) || (state.institution && state.institution.research >= t.cost)) u.techs[t.id] = true;
  });
}

function isStationRevealed(id) { return !!(state.unlocked && state.unlocked.stations && state.unlocked.stations[id]); }
function isShopItemRevealed(id) { return !!(state.unlocked && state.unlocked.shopItems && state.unlocked.shopItems[id]); }
function isTechRevealed(id) { return !!(state.unlocked && state.unlocked.techs && state.unlocked.techs[id]); }

function checkUnlocks(announce) {
  if (!state.unlocked) state.unlocked = { shop: false, institution: false, tomes: false, ae: false, stations: {}, shopItems: {}, techs: {} };
  const u = state.unlocked;
  if (!u.shop) {
    const anyStation = STATIONS_DATA.some(s => (state.stations[s.id] || 0) > 0);
    if (state.gold > 0 || anyStation || SHOP_DATA.some(s => getShopRank(s.id) > 0)) {
      u.shop = true;
      if (announce) showToast('Discovered: the Arcane Shop! Hire more Staff and raise Wizard Power.');
    }
  }
  if (!u.tomes) {
    if (state.materials >= TOME_UNLOCK || state.tomes > 0 || TOME_UPGRADES_DATA.some(t => (state.tomeUpgrades[t.id] || 0) > 0) || SPELLS_DATA.some(sp => isSpellUnlocked(sp))) {
      u.tomes = true;
      if (announce) showToast('Discovered: Arcane Tomes! Prestige to earn Tomes and unlock Arcane Research.');
    }
  }
  if (!u.institution) {
    const inst = state.institution || {};
    const anyTech = RESEARCH_TECHS_DATA.some(t => hasTech(t.id));
    if (state.tomes > 0 || TOME_UPGRADES_DATA.some(t => (state.tomeUpgrades[t.id] || 0) > 0) || SPELLS_DATA.some(sp => isSpellUnlocked(sp)) || (inst.research || 0) > 0 || (inst.totalResearch || 0) > 0 || anyTech || (state.aeUpgrades && state.aeUpgrades.ae_eternal > 0)) {
      u.institution = true;
      u.codex = true;
      if (announce) showToast('Unlocked: Staff, Arcane Research & Discovery Codex!');
    }
  }
  if (!u.codex && (u.institution || getRunDiscoveriesCount() > 0 || getLifetimeDiscoveriesCount() > 0 || getJournalUnlockedCount() > 0)) {
    u.codex = true;
  }
  checkDiscoveries(announce);
  checkJournal(announce);
  if (!u.ae) {
    if (state.materials >= AE_UNLOCK || state.aether > 0 || AE_UPGRADES_DATA.some(a => (state.aeUpgrades[a.id] || 0) > 0)) {
      u.ae = true;
      if (announce) showToast('Discovered: Aether Essences! Automation and permanence await.');
    }
  }
  if (!u.masterwork && (isJournalUnlocked('story_6') || getForgedRegaliaCount() > 0)) {
    u.masterwork = true;
  }
  updateReveals();
}

function setHidden(el, hidden) {
  if (!el || !el.classList) return;
  el.classList.toggle('unfold-hidden', !!hidden);
}

function applyUnfolding() {
  const u = state.unlocked || {};
  const divOn = !DEMO_MODE && !!(state.divine && state.divine.unlocked);
  if (typeof document !== 'undefined' && document.body) {
    document.body.classList.toggle('divine-plane', divOn);
  }
  document.querySelectorAll('.tab-btn').forEach(btn => {
    const tab = btn.dataset.tab;
    if (tab === 'tab-workshop') setHidden(btn, divOn);
    if (tab === 'tab-arcane-shop') setHidden(btn, divOn || !u.shop);
    if (tab === 'tab-institution') setHidden(btn, divOn || !u.institution);
    if (tab === 'tab-codex') setHidden(btn, !u.codex && !divOn);
    if (tab === 'tab-tomes') setHidden(btn, divOn || !u.tomes);
    if (tab === 'tab-ae') setHidden(btn, divOn || !u.ae);
    if (tab === 'tab-masterwork') setHidden(btn, divOn || !u.masterwork);
    if (tab === 'tab-conduits') setHidden(btn, !divOn);
    if (tab === 'tab-grimoire') setHidden(btn, !divOn);
    if (tab === 'tab-trials') setHidden(btn, !divOn);
  });
  const navEl = document.getElementById('tab-nav');
  if (navEl) navEl.classList.toggle('nav-grid-8', !divOn && !!u.masterwork);

  const primRes = document.getElementById('res-materials');
  if (primRes) setHidden(primRes, divOn);
  setHidden(document.getElementById('res-gold'), divOn || !u.shop);
  setHidden(document.getElementById('res-power'), divOn || !u.shop);
  setHidden(document.getElementById('res-research'), divOn || !u.institution);
  setHidden(document.getElementById('res-tomes'), divOn || !u.tomes);
  setHidden(document.getElementById('res-ae'), divOn || !u.ae);
  setHidden(document.getElementById('res-mw'), divOn || !u.masterwork);

  setHidden(document.getElementById('res-divine-energy'), !divOn);
  setHidden(document.getElementById('res-gp'), !divOn);
  setHidden(document.getElementById('res-divine-wp'), !divOn);
  setHidden(document.getElementById('divine-star-progress-wrap'), !divOn);

  setHidden(document.getElementById('prestige-tome-card'), divOn || !u.tomes);
  setHidden(document.getElementById('prestige-ae-card'), divOn || !u.ae);
  setHidden(document.getElementById('prestige-grimoire-card'), !divOn);
  setHidden(document.getElementById('active-trial-bar'), !divOn || !(state.divine && state.divine.activeTrial));
  const starReady = divOn && state.divine.trialsCompleted && state.divine.trialsCompleted.trial_4 && state.divine.logEnergy >= LOG_STAR_GOAL;
  setHidden(document.getElementById('ignite-star-card'), !starReady);
  setHidden(document.getElementById('action-bar'), divOn ? false : (!u.tomes && !u.ae));

  setHidden(document.getElementById('btn-codex-view-dsecrets'), !divOn);

  const activeBtn = Array.prototype.find.call(document.querySelectorAll('.tab-btn'), b => b.classList.contains('active'));
  if (activeBtn && activeBtn.classList.contains('unfold-hidden')) {
    switchTab(divOn ? 'tab-conduits' : 'tab-workshop');
  }
}

function switchTab(tabId) {
  document.querySelectorAll('.tab-btn').forEach(b => b.classList.toggle('active', b.dataset.tab === tabId));
  document.querySelectorAll('.tab-pane').forEach(p => p.classList.toggle('active', p.id === tabId));
}

// ---------- Actions ----------
function showToast(msg) {
  const el = document.getElementById('toast');
  if (!el) return;
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(el._timer);
  el._timer = setTimeout(() => el.classList.remove('show'), 2500);
}

function setBuyMode(mode) {
  mode = String(mode);
  if (!BUY_MODES.includes(mode)) return;
  state.buyMode = mode;
  updateUI();
}

function buyStation(id, mode) {
  if (isMortalLocked()) return false;
  const station = STATIONS_DATA.find(s => s.id === id);
  if (!station || !isStationUnlocked(station)) return 0;
  mode = mode === undefined ? String(state.buyMode || '1') : String(mode);
  let n;
  let cost;
  if (mode === 'max') {
    const m = getMaxBuy(station);
    n = m.count;
    cost = m.cost;
  } else {
    n = parseInt(mode, 10) || 1;
    cost = getBulkCost(station, n);
  }
  if (n <= 0 || !(state.materials >= cost)) return 0;
  state.materials -= cost;
  state.stations[id] = (state.stations[id] || 0) + n;
  updateUI();
  return n;
}

function autoBuyStation(id) {
  const station = STATIONS_DATA.find(s => s.id === id);
  if (!station || !isStationUnlocked(station)) return false;
  const cost = getStationCost(station);
  if (state.materials >= cost) {
    state.materials -= cost;
    state.stations[id] = (state.stations[id] || 0) + 1;
    return true;
  }
  return false;
}

function buyShopItem(id) {
  if (isMortalLocked()) return false;
  const item = SHOP_DATA.find(s => s.id === id);
  if (!item) return;
  const rank = getShopRank(id);
  if (rank >= item.maxRank) return;
  const cost = getShopCost(item);
  if (state.gold >= cost) {
    state.gold -= cost;
    state.shop[id] = rank + 1;
    updateUI();
  }
}

function hireStaff() {
  if (isMortalLocked()) return false;
  if (!state.unlocked.shop) return false;
  if (state.institution.totalStaff >= getMaxStaff()) return false;
  const cost = getRecruitStaffCost();
  if (state.gold < cost) return false;
  state.gold -= cost;
  state.institution.totalStaff += 1;
  // Newly hired Staff immediately Fabricate (and can be reassigned to Research once unlocked)
  state.institution.artisans += 1;
  updateUI();
  return true;
}

function assignSubordinate(role, delta) {
  if (!state.unlocked.institution) return;
  const inst = state.institution;
  const key = role === 'artisan' ? 'artisans' : 'scholars';
  if (delta === 'max') {
    const avail = getUnassignedStaff();
    if (avail <= 0) return;
    inst[key] += avail;
    if (inst.artisans > 0 || inst.scholars < 1) state.ivoryTowerSeconds = 0;
    updateUI();
    return;
  }
  if (delta > 0) {
    const avail = getUnassignedStaff();
    const move = Math.min(avail, delta);
    if (move <= 0) return;
    inst[key] += move;
    if (inst.artisans > 0 || inst.scholars < 1) state.ivoryTowerSeconds = 0;
    updateUI();
  } else if (delta < 0) {
    const move = Math.min(inst[key], -delta);
    if (move <= 0) return;
    inst[key] -= move;
    if (inst.artisans > 0 || inst.scholars < 1) state.ivoryTowerSeconds = 0;
    updateUI();
  }
}

function unassignAllSubordinates() {
  if (!state.unlocked.institution) return;
  state.institution.artisans = 0;
  state.institution.scholars = 0;
  state.ivoryTowerSeconds = 0;
  updateUI();
}

function buyResearchTech(id) {
  if (isMortalLocked()) return false;
  const tech = RESEARCH_TECHS_DATA.find(t => t.id === id);
  if (!tech || hasTech(id) || !isResearchTierUnlocked(tech.tier)) return false;
  if (state.institution.research < tech.cost) return false;
  state.institution.research -= tech.cost;
  state.institution.techs[id] = true;
  state.unlocked.techs[id] = true;
  showToast('Researched: ' + tech.name + '!');
  updateUI();
  return true;
}

function canBuyTomeUpgrade(upg) {
  if (!upg) return false;
  const rank = state.tomeUpgrades[upg.id] || 0;
  if (rank >= upg.maxRank) return false;
  if (upg.section === 'archive' && state.aeUpgrades && state.aeUpgrades.ae_eternal > 0) return false;
  if (upg.requires && !((state.tomeUpgrades[upg.requires] || 0) >= 1)) return false;
  return true;
}

function buyTomeUpgrade(id) {
  const upg = TOME_UPGRADES_DATA.find(u => u.id === id);
  if (!canBuyTomeUpgrade(upg)) return false;
  const rank = state.tomeUpgrades[id] || 0;
  const cost = Math.floor(upg.baseCost * Math.pow(upg.costMult, rank));
  if (state.tomes >= cost) {
    state.tomes -= cost;
    state.tomeUpgrades[id] = rank + 1;
    if (upg.section === 'archive') {
      showToast('Unlocked ' + upg.name + '! New Arcane Researches are available in the Staff tab.');
    }
    updateUI();
    return true;
  }
  return false;
}

function unlockSpell(id) {
  const sp = SPELLS_DATA.find(s => s.id === id);
  if (!sp || isSpellUnlocked(id)) return false;
  if (state.tomes >= sp.cost) {
    state.tomes -= sp.cost;
    state.spells[id] = true;
    state.spellLevels[id] = 1;
    showToast('Spell unlocked: ' + sp.name + '!');
    if (getEquippedSpells().length < getMaxSpellSlots()) state.equippedSpells.push(id);
    updateUI();
    return true;
  }
  return false;
}

function upgradeSpell(id) {
  const sp = SPELLS_DATA.find(s => s.id === id);
  if (!sp || !isSpellUnlocked(id)) return false;
  const rank = getSpellRank(id);
  const maxRank = getMaxSpellRank();
  if (rank >= maxRank) return false;
  const cost = getSpellUpgradeCost(sp);
  if (state.tomes >= cost) {
    state.tomes -= cost;
    state.spellLevels[id] = rank + 1;
    showToast(sp.name + ' empowered to Rank ' + (rank + 1) + '!');
    updateUI();
    return true;
  }
  return false;
}

function equipSpell(id) {
  if (!isSpellUnlocked(id)) return;
  const equipped = getEquippedSpells().map(s => s.id);
  if (equipped.includes(id)) {
    state.equippedSpells = equipped;
    updateUI();
    return;
  }
  const slots = getMaxSpellSlots();
  while (equipped.length >= slots) equipped.shift();
  equipped.push(id);
  state.equippedSpells = equipped;
  updateUI();
}

function unequipSpell(id) {
  state.equippedSpells = getEquippedSpells().map(s => s.id).filter(x => x !== id);
  updateUI();
}

function toggleSpell(id) {
  if (isSpellEquipped(id)) unequipSpell(id);
  else equipSpell(id);
}

function applyEternalArchives() {
  state.unlocked.institution = true;
  state.unlocked.codex = true;
  state.tomeUpgrades.tome_archives_1 = 1;
  state.tomeUpgrades.tome_archives_2 = 1;
  RESEARCH_TECHS_DATA.forEach(t => {
    state.institution.techs[t.id] = true;
    state.unlocked.techs[t.id] = true;
  });
}

function buyAEUpgrade(id) {
  const upg = AE_UPGRADES_DATA.find(u => u.id === id);
  if (!upg) return false;
  const rank = state.aeUpgrades[id] || 0;
  if (rank >= upg.maxRank) return false;
  const cost = Math.floor(upg.baseCost * Math.pow(upg.costMult, rank));
  if (state.aether >= cost) {
    state.aether -= cost;
    state.aeUpgrades[id] = rank + 1;
    if (upg.automation && rank === 0) state.autoEnabled[id] = true;
    if (id === 'ae_eternal') {
      applyEternalArchives();
      showToast('Eternal Archives unlocked! All Archives & 12 Researches are now permanent.');
    }
    updateUI();
    return true;
  }
  return false;
}

function toggleAutomation(id) {
  if (!AUTOMATION_IDS.includes(id) || !(state.aeUpgrades[id] > 0)) return;
  state.autoEnabled[id] = !isAutoEnabled(id);
  updateUI();
}

function applyStewardAssignment() {
  const total = state.institution.totalStaff || 1;
  if (!state.unlocked.institution) {
    state.institution.artisans = total;
    state.institution.scholars = 0;
    return;
  }
  const mode = state.stewardMode || 'balanced';
  if (mode === 'artisan') {
    state.institution.artisans = total;
    state.institution.scholars = 0;
  } else if (mode === 'scholar') {
    if (getStationTotalMPS() <= 0) {
      state.institution.artisans = 1;
      state.institution.scholars = Math.max(0, total - 1);
    } else {
      state.institution.artisans = 0;
      state.institution.scholars = total;
    }
  } else {
    const art = Math.ceil(total / 2);
    state.institution.artisans = art;
    state.institution.scholars = total - art;
  }
}

function setStewardMode(mode) {
  if (!STEWARD_MODES.includes(mode)) return;
  state.stewardMode = mode;
  if (state.aeUpgrades.ae_auto_staff > 0 && isAutoEnabled('ae_auto_staff')) {
    applyStewardAssignment();
  }
  updateUI();
}

function runStaffSteward() {
  if (!(state.aeUpgrades.ae_auto_staff > 0) || !isAutoEnabled('ae_auto_staff')) return;
  if (state.unlocked.shop && state.institution.totalStaff < getMaxStaff()) {
    const cost = getRecruitStaffCost();
    if (state.gold >= cost) {
      state.gold -= cost;
      state.institution.totalStaff += 1;
      state.institution.artisans += 1;
    }
  }
  applyStewardAssignment();
}

function resetShopLayer() {
  state.gold = 0;
  SHOP_DATA.forEach(s => (state.shop[s.id] = 0));
}

function resetInstitutionLayer(keepEternal) {
  state.ivoryTowerSeconds = 0;
  state.institution.totalStaff = 1;
  state.institution.artisans = 1;
  state.institution.scholars = 0;
  state.institution.research = 0;
  if (keepEternal) {
    RESEARCH_TECHS_DATA.forEach(t => (state.institution.techs[t.id] = true));
  } else {
    RESEARCH_TECHS_DATA.forEach(t => (state.institution.techs[t.id] = false));
  }
}

function prestigeTomes() {
  if (isMortalLocked()) return false;
  const gain = getPendingTomes();
  if (gain <= 0) return false;
  if (!state.stats) state.stats = { tomePrestiges: 0, aeAscensions: 0, lifetimeAE: state.aether || 0, mwResets: 0, claimedTomeGain: 0, claimedAEGain: 0 };
  checkEventSecrets('tome', true);
  const firstPrestige = !state.unlocked.institution;
  state.tomes += gain;
  state.stats.tomePrestiges = (state.stats.tomePrestiges || 0) + 1;
  state.unlocked.institution = true;

  if (hasAethericMastery()) {
    state.stats.claimedTomeGain = (state.stats.claimedTomeGain || 0) + gain;
    showToast('Claimed +' + formatNum(gain) + ' Arcane Tomes in place (Aetheric Mastery — no reset)!');
    updateUI();
    return true;
  }

  state.materials = 0;
  state.stats.claimedTomeGain = 0;
  STATIONS_DATA.forEach(s => (state.stations[s.id] = 0));
  if (firstPrestige) {
    showToast('Prestiged for +' + formatNum(gain) + ' Arcane Tomes! Staff & Arcane Research unlocked!');
  } else {
    showToast('Prestiged for +' + formatNum(gain) + ' Arcane Tomes!');
  }
  updateUI();
  return true;
}

function prestigeAether() {
  if (isMortalLocked()) return false;
  const gain = getPendingAE();
  if (gain <= 0) return false;
  if (!state.stats) state.stats = { tomePrestiges: 0, aeAscensions: 0, lifetimeAE: state.aether || 0, mwResets: 0, claimedTomeGain: 0, claimedAEGain: 0 };
  checkEventSecrets('aether', true);
  state.aether += gain;
  state.stats.aeAscensions = (state.stats.aeAscensions || 0) + 1;
  state.stats.lifetimeAE = (state.stats.lifetimeAE || 0) + gain;

  if (hasAethericMastery()) {
    state.stats.claimedAEGain = (state.stats.claimedAEGain || 0) + gain;
    showToast('Claimed +' + formatNum(gain) + ' Aether Essences in place (Aetheric Mastery — no reset)!');
    updateUI();
    maybeShowDemoEndAfterAscension();
    return true;
  }

  const keepEternal = (state.aeUpgrades.ae_eternal || 0) > 0;
  state.materials = 0;
  state.stats.claimedTomeGain = 0;
  state.stats.claimedAEGain = 0;
  STATIONS_DATA.forEach(s => (state.stations[s.id] = 0));
  TOME_UPGRADES_DATA.forEach(u => {
    if (keepEternal && u.section === 'archive') {
      state.tomeUpgrades[u.id] = 1;
    } else {
      state.tomeUpgrades[u.id] = 0;
    }
  });
  SPELLS_DATA.forEach(sp => {
    state.spells[sp.id] = false;
    state.spellLevels[sp.id] = 0;
  });
  state.equippedSpells = [];
  state.tomes = (state.aeUpgrades.ae_3 || 0) * 10;
  resetShopLayer();
  resetInstitutionLayer(keepEternal);
  if (!state.discoveries) state.discoveries = { discovered: {}, absorbedOrbs: [], everFound: {} };
  state.discoveries.discovered = {};
  state.discoveries.absorbedOrbs = [];
  dismissDiscoveryBanner();
  showToast('Ascended for +' + formatNum(gain) + ' Aether Essences! Run Discoveries reset.');
  updateUI();
  maybeShowDemoEndAfterAscension();
  return true;
}

function performMasterworkLayerReset() {
  const keepEternal = (state.aeUpgrades.ae_eternal || 0) > 0;
  state.materials = 0;
  if (!state.masterwork) state.masterwork = { materials: 0, regalia: {}, demigodAscended: false };
  state.masterwork.materials = 0;
  if (!state.stats) state.stats = { tomePrestiges: 0, aeAscensions: 0, lifetimeAE: state.aether || 0, mwResets: 0, claimedTomeGain: 0, claimedAEGain: 0 };
  state.stats.claimedTomeGain = 0;
  state.stats.claimedAEGain = 0;
  STATIONS_DATA.forEach(s => (state.stations[s.id] = 0));
  TOME_UPGRADES_DATA.forEach(u => {
    if (keepEternal && u.section === 'archive') {
      state.tomeUpgrades[u.id] = 1;
    } else {
      state.tomeUpgrades[u.id] = 0;
    }
  });
  SPELLS_DATA.forEach(sp => {
    state.spells[sp.id] = false;
    state.spellLevels[sp.id] = 0;
  });
  state.equippedSpells = [];
  state.tomes = (state.aeUpgrades.ae_3 || 0) * 10;
  resetShopLayer();
  resetInstitutionLayer(keepEternal);
  if (!state.discoveries) state.discoveries = { discovered: {}, absorbedOrbs: [], everFound: {} };
  state.discoveries.discovered = {};
  state.discoveries.absorbedOrbs = [];
  dismissDiscoveryBanner();
}

function resetMasterworkRun() {
  if (DEMO_MODE) return false;
  if (!state.unlocked || !state.unlocked.masterwork) return false;
  performMasterworkLayerReset();
  showToast('Masterwork Run reset! Full Aether potency & Regalia preserved — choose your new Orb build.');
  updateUI();
  return true;
}

function forgeMasterworkRegalia(id) {
  if (DEMO_MODE) return false;
  if (!state.unlocked || !state.unlocked.masterwork) return false;
  const regalia = MASTERWORK_REGALIA_DATA.find(r => r.id === id);
  if (!regalia) return false;
  if (hasRegalia(id)) return false;
  if (!regalia.check()) return false;
  if (!state.masterwork) state.masterwork = { materials: 0, regalia: {}, demigodAscended: false };
  if (state.masterwork.materials < regalia.cost) return false;

  state.masterwork.regalia[id] = true;
  if (!state.stats) state.stats = { tomePrestiges: 0, aeAscensions: 0, lifetimeAE: state.aether || 0, mwResets: 0, claimedTomeGain: 0, claimedAEGain: 0 };
  state.stats.mwResets = (state.stats.mwResets || 0) + 1;

  const allForged = MASTERWORK_REGALIA_DATA.every(r => hasRegalia(r.id));
  if (allForged) state.masterwork.demigodAscended = true;

  // Masterwork Reset: keep full Aether Essence, Aether Upgrades (including Eternal Archives & Aetheric Mastery), Journal, and permanent Regalia.
  // Reset Materials, Stations, Gold, Shop, Staff, Tomes, Spells, Discoveries/Orbs/Relics, and Masterwork Materials for a fresh Discovery build!
  const keepEternal = (state.aeUpgrades.ae_eternal || 0) > 0;
  state.materials = 0;
  state.masterwork.materials = 0;
  state.stats.claimedTomeGain = 0;
  state.stats.claimedAEGain = 0;
  STATIONS_DATA.forEach(s => (state.stations[s.id] = 0));
  TOME_UPGRADES_DATA.forEach(u => {
    if (keepEternal && u.section === 'archive') {
      state.tomeUpgrades[u.id] = 1;
    } else {
      state.tomeUpgrades[u.id] = 0;
    }
  });
  SPELLS_DATA.forEach(sp => {
    state.spells[sp.id] = false;
    state.spellLevels[sp.id] = 0;
  });
  state.equippedSpells = [];
  state.tomes = (state.aeUpgrades.ae_3 || 0) * 10;
  resetShopLayer();
  resetInstitutionLayer(keepEternal);
  if (!state.discoveries) state.discoveries = { discovered: {}, absorbedOrbs: [], everFound: {} };
  state.discoveries.discovered = {};
  state.discoveries.absorbedOrbs = [];
  dismissDiscoveryBanner();

  if (allForged) {
    showToast('Forged ' + regalia.name + '! All 6 Regalia complete — Demigod Ascension attained!');
  } else {
    showToast('Forged ' + regalia.name + '! Masterwork Reset complete — Aether potency preserved.');
  }
  updateUI();
  return true;
}

// ---------- DOM ----------
function makeCard(titleText, countId, countText, descText, metaId, metaText, btnId, btnText, onClickFn, opts) {
  opts = opts || {};
  const card = document.createElement('div');
  card.className = 'item-card' + (opts.cardClass ? ' ' + opts.cardClass : '');
  if (opts.cardId) card.id = opts.cardId;
  const topWrap = document.createElement('div');
  const header = document.createElement('div');
  header.className = 'item-header';
  const titleGroup = document.createElement('div');
  titleGroup.className = 'item-title-group';
  const title = document.createElement('span');
  title.className = 'item-title';
  title.textContent = titleText;
  titleGroup.appendChild(title);
  if (opts.badge) {
    const badge = document.createElement('span');
    badge.className = 'craft-badge ' + (opts.badgeClass || '');
    badge.textContent = opts.badge;
    titleGroup.appendChild(badge);
  }
  const count = document.createElement('span');
  count.className = 'item-count';
  count.id = countId;
  count.textContent = countText;
  header.appendChild(titleGroup);
  header.appendChild(count);
  const desc = document.createElement('p');
  desc.className = 'item-desc';
  desc.textContent = descText;
  topWrap.appendChild(header);
  topWrap.appendChild(desc);
  const meta = document.createElement('div');
  meta.className = 'item-meta';
  if (metaId) meta.id = metaId;
  meta.textContent = metaText;
  card.appendChild(topWrap);
  card.appendChild(meta);
  if (!opts.noDefaultBtn) {
    const btn = document.createElement('button');
    btn.className = 'btn-buy' + (opts.btnClass ? ' ' + opts.btnClass : '');
    btn.id = btnId;
    btn.textContent = btnText;
    btn.addEventListener('click', onClickFn);
    card.appendChild(btn);
  }
  return card;
}

function makeMysteryCard(id, text) {
  const card = document.createElement('div');
  card.className = 'item-card mystery-card';
  card.id = id;
  const icon = document.createElement('div');
  icon.className = 'mystery-icon';
  icon.textContent = '?';
  const title = document.createElement('span');
  title.className = 'item-title';
  title.textContent = '???';
  const desc = document.createElement('p');
  desc.className = 'item-desc';
  desc.id = id + '-desc';
  desc.textContent = text;
  card.appendChild(icon);
  card.appendChild(title);
  card.appendChild(desc);
  return card;
}

function initDOM() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (btn.classList.contains('unfold-hidden')) return;
      switchTab(btn.dataset.tab);
    });
  });

  document.querySelectorAll('.buy-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => setBuyMode(btn.dataset.mode));
  });

  const stationList = document.getElementById('station-list');
  STATIONS_DATA.forEach(s => {
    const isCloth = s.craft === 'cloth';
    const card = makeCard(
      s.name,
      'owned-' + s.id,
      'Owned: 0',
      s.desc,
      'meta-' + s.id,
      'Output: 0/s',
      'buy-' + s.id,
      'Buy x1 (' + formatNum(s.baseCost) + ' Materials)',
      () => buyStation(s.id),
      {
        badge: isCloth ? 'Cloth' : 'Wood',
        badgeClass: isCloth ? 'badge-cloth' : 'badge-wood',
        cardClass: 'station-card ' + (isCloth ? 'craft-cloth' : 'craft-wood'),
        cardId: 'card-' + s.id
      }
    );
    const gildBadge = document.createElement('div');
    gildBadge.className = 'gild-badge unfold-hidden';
    gildBadge.id = 'gild-badge-' + s.id;
    const pairedDisc = DISCOVERIES_DATA.find(d => d.id === s.discoveryId);
    gildBadge.textContent = '★ Gilded: ' + (pairedDisc ? pairedDisc.name : 'Mainline Discovery');
    card.insertBefore(gildBadge, card.children[1] || null);
    const wrap = document.createElement('div');
    wrap.className = 'milestone-wrap';
    const label = document.createElement('div');
    label.className = 'milestone-label';
    label.id = 'ms-label-' + s.id;
    label.textContent = 'Next 1.5x milestone: 0 / 25';
    const bar = document.createElement('div');
    bar.className = 'milestone-bar';
    const fill = document.createElement('div');
    fill.className = 'milestone-fill';
    fill.id = 'ms-fill-' + s.id;
    fill.style.width = '0%';
    bar.appendChild(fill);
    wrap.appendChild(label);
    wrap.appendChild(bar);
    card.appendChild(wrap);
    stationList.appendChild(card);
  });
  stationList.appendChild(makeMysteryCard('station-mystery', 'Another station is waiting to be discovered.'));

  const goldShopList = document.getElementById('gold-shop-list');
  SHOP_DATA.forEach(item => {
    goldShopList.appendChild(
      makeCard(
        item.name,
        'rank-' + item.id,
        '0 / ' + item.maxRank,
        item.desc,
        'meta-' + item.id,
        'Wizard Power from this item: 0',
        'buy-' + item.id,
        'Buy (' + formatNum(item.baseCost) + ' Gold)',
        () => buyShopItem(item.id),
        { badge: '+' + item.power + ' Power', badgeClass: 'badge-power', btnClass: 'gold-buy', cardId: 'card-' + item.id }
      )
    );
  });
  goldShopList.appendChild(makeMysteryCard('shop-mystery', 'Another item is waiting to be discovered.'));

  const researchList = document.getElementById('research-list');
  RESEARCH_TECHS_DATA.forEach(t => {
    researchList.appendChild(
      makeCard(
        t.name,
        'status-' + t.id,
        'Tier ' + t.tier,
        t.desc,
        'meta-' + t.id,
        t.effectText(false),
        'buy-' + t.id,
        'Research (' + formatNum(t.cost) + ' Research)',
        () => buyResearchTech(t.id),
        { badge: 'Tier ' + t.tier, badgeClass: 'badge-research', cardId: 'card-' + t.id }
      )
    );
  });
  researchList.appendChild(makeMysteryCard('research-mystery', 'Another breakthrough is waiting to be discovered.'));

  const archiveList = document.getElementById('tome-archives-list');
  const tomeUpgList = document.getElementById('tome-upgrades-list');
  TOME_UPGRADES_DATA.forEach(u => {
    if (u.section === 'archive') {
      archiveList.appendChild(
        makeCard(
          u.name,
          'rank-' + u.id,
          '0 / ' + u.maxRank,
          u.desc,
          'meta-' + u.id,
          u.effectText(0),
          'buy-' + u.id,
          'Unlock (' + u.baseCost + ' Tomes)',
          () => buyTomeUpgrade(u.id),
          { badge: 'Archive', badgeClass: 'badge-archive', cardClass: 'archive-card', cardId: 'card-' + u.id }
        )
      );
    } else {
      tomeUpgList.appendChild(
        makeCard(
          '#' + u.num + ' — ' + u.name,
          'rank-' + u.id,
          '0 / ' + u.maxRank,
          u.desc,
          'meta-' + u.id,
          u.effectText(0),
          'buy-' + u.id,
          'Buy (' + u.baseCost + ' Tomes)',
          () => buyTomeUpgrade(u.id),
          { cardId: 'card-' + u.id }
        )
      );
    }
  });

  const spellsList = document.getElementById('tome-spells-list');
  SPELLS_DATA.forEach(sp => {
    const card = makeCard(
      'Spell ' + sp.num + ' — ' + sp.name,
      'status-' + sp.id,
      'Locked',
      sp.desc,
      'meta-' + sp.id,
      'Unlock cost: ' + sp.cost + ' Tomes',
      'btn-' + sp.id,
      '',
      null,
      { badge: 'Spell', badgeClass: 'badge-spell', cardClass: 'spell-card', cardId: 'card-' + sp.id, noDefaultBtn: true }
    );
    const actions = document.createElement('div');
    actions.className = 'spell-actions single-col';
    actions.id = 'actions-' + sp.id;
    const mainBtn = document.createElement('button');
    mainBtn.className = 'btn-buy';
    mainBtn.id = 'btn-' + sp.id;
    mainBtn.textContent = 'Unlock (' + sp.cost + ' Tomes)';
    mainBtn.addEventListener('click', () => {
      if (!isSpellUnlocked(sp.id)) unlockSpell(sp.id);
      else toggleSpell(sp.id);
    });
    const upgBtn = document.createElement('button');
    upgBtn.className = 'btn-buy spell-level-btn unfold-hidden';
    upgBtn.id = 'upg-' + sp.id;
    upgBtn.textContent = 'Empower';
    upgBtn.addEventListener('click', () => upgradeSpell(sp.id));
    actions.appendChild(mainBtn);
    actions.appendChild(upgBtn);
    card.appendChild(actions);
    spellsList.appendChild(card);
  });

  const aeList = document.getElementById('ae-list');
  AE_UPGRADES_DATA.forEach(u => {
    const opts = u.automation
      ? { badge: 'Automation', badgeClass: 'badge-auto', cardClass: 'auto-card', cardId: 'card-' + u.id }
      : (u.eternal
        ? { badge: 'Permanent', badgeClass: 'badge-eternal', cardClass: 'eternal-card', cardId: 'card-' + u.id }
        : (u.mastery
          ? { badge: 'Mastery', badgeClass: 'badge-mastery', cardClass: 'mastery-card', cardId: 'card-' + u.id }
          : { cardId: 'card-' + u.id }));
    const card = makeCard(
      u.name,
      'rank-' + u.id,
      '0 / ' + u.maxRank,
      u.desc,
      'meta-' + u.id,
      u.effectText(0),
      'buy-' + u.id,
      'Buy (' + u.baseCost + ' AE)',
      () => buyAEUpgrade(u.id),
      opts
    );
    if (u.automation) {
      const toggle = document.createElement('button');
      toggle.className = 'btn-buy auto-toggle';
      toggle.id = 'toggle-' + u.id;
      toggle.textContent = 'Automation: Locked';
      toggle.disabled = true;
      toggle.addEventListener('click', () => toggleAutomation(u.id));
      card.appendChild(toggle);
    }
    if (u.id === 'ae_auto_staff') {
      const modeRow = document.createElement('div');
      modeRow.className = 'steward-mode-row';
      modeRow.id = 'steward-mode-row';
      STEWARD_MODES.forEach(m => {
        const mb = document.createElement('button');
        mb.className = 'steward-mode-btn';
        mb.id = 'steward-mode-' + m;
        mb.dataset.mode = m;
        mb.textContent = formatStewardMode(m);
        mb.disabled = true;
        mb.addEventListener('click', () => setStewardMode(m));
        modeRow.appendChild(mb);
      });
      card.appendChild(modeRow);
    }
    aeList.appendChild(card);
  });


  // Discovery Codex cards
  const orbsList = document.getElementById('codex-orbs-list');
  const relicsList = document.getElementById('codex-relics-list');
  DISCOVERIES_DATA.forEach(d => {
    const card = document.createElement('div');
    card.className = 'item-card codex-card ' + (d.type === 'orb' ? 'codex-orb' : 'codex-relic');
    card.id = 'card-' + d.id;

    const header = document.createElement('div');
    header.className = 'item-header';
    const title = document.createElement('span');
    title.className = 'item-title';
    title.textContent = d.name;
    const badge = document.createElement('span');
    badge.className = 'codex-badge codex-badge-locked';
    badge.id = 'badge-' + d.id;
    badge.textContent = 'Locked';
    header.appendChild(title);
    header.appendChild(badge);

    const req = document.createElement('div');
    req.className = 'codex-req';
    req.id = 'req-' + d.id;
    req.textContent = 'Requirement: ' + d.reqSummary;

    const eff = document.createElement('div');
    eff.className = 'codex-effect';
    eff.id = 'eff-' + d.id;
    eff.textContent = d.effectDesc;

    const flavor = document.createElement('div');
    flavor.className = 'codex-flavor unfold-hidden';
    flavor.id = 'flavor-' + d.id;
    flavor.textContent = '"' + d.flavor + '"';

    const gildNote = document.createElement('div');
    gildNote.className = 'codex-gild-note';
    gildNote.id = 'gild-note-' + d.id;
    const pairedStation = STATIONS_DATA.find(st => st.id === d.gildsStationId);
    gildNote.textContent = pairedStation ? ('Gilds Station: ' + pairedStation.name + ' (Blue → Gold)') : '';

    const ever = document.createElement('div');
    ever.className = 'codex-ever';
    ever.id = 'ever-' + d.id;
    ever.textContent = 'Lifetime discovered: 0';

    card.appendChild(header);
    card.appendChild(req);
    card.appendChild(eff);
    if (pairedStation) card.appendChild(gildNote);
    card.appendChild(flavor);
    card.appendChild(ever);

    if (d.type === 'orb') {
      const btn = document.createElement('button');
      btn.className = 'btn-absorb';
      btn.id = 'btn-absorb-' + d.id;
      btn.textContent = 'Undiscovered';
      btn.disabled = true;
      btn.addEventListener('click', () => absorbOrb(d.id));
      card.appendChild(btn);
      if (orbsList) orbsList.appendChild(card);
    } else {
      if (relicsList) relicsList.appendChild(card);
    }
  });

  // Shop sub-view toggle (Shop | Contracts)
  const btnShopViewShop = document.getElementById('btn-shop-view-shop');
  const btnShopViewContracts = document.getElementById('btn-shop-view-contracts');
  if (btnShopViewShop) btnShopViewShop.addEventListener('click', () => setShopSubView('shop'));
  if (btnShopViewContracts) btnShopViewContracts.addEventListener('click', () => setShopSubView('contracts'));
  setShopSubView('shop');

  // Codex 3-way sub-view toggle (Mainline | Secrets | Act I Journal)
  function setCodexSubView(view) {
    activeCodexSubView = (view === 'journal' || view === 'secrets' || view === 'dsecrets') ? view : 'discoveries';
    const discView = document.getElementById('codex-discoveries-view');
    const secView = document.getElementById('codex-secrets-view');
    const dsecView = document.getElementById('codex-dsecrets-view');
    const jourView = document.getElementById('codex-journal-view');
    const btnDisc = document.getElementById('btn-codex-view-discoveries');
    const btnSec = document.getElementById('btn-codex-view-secrets');
    const btnDsec = document.getElementById('btn-codex-view-dsecrets');
    const btnJour = document.getElementById('btn-codex-view-journal');
    if (discView) setHidden(discView, activeCodexSubView !== 'discoveries');
    if (secView) setHidden(secView, activeCodexSubView !== 'secrets');
    if (dsecView) setHidden(dsecView, activeCodexSubView !== 'dsecrets');
    if (jourView) setHidden(jourView, activeCodexSubView !== 'journal');
    if (btnDisc) btnDisc.classList.toggle('active', activeCodexSubView === 'discoveries');
    if (btnSec) btnSec.classList.toggle('active', activeCodexSubView === 'secrets');
    if (btnDsec) btnDsec.classList.toggle('active', activeCodexSubView === 'dsecrets');
    if (btnJour) btnJour.classList.toggle('active', activeCodexSubView === 'journal');
    if (activeCodexSubView === 'journal') {
      markAllJournalRead();
      updateUI();
    } else if (activeCodexSubView === 'secrets') {
      markAllSecretsRead();
      updateUI();
    } else if (activeCodexSubView === 'dsecrets') {
      markAllDivineSecretsRead();
      updateUI();
    }
  }
  if (typeof window !== 'undefined') window._setCodexSubView = setCodexSubView;
  const btnSubDisc = document.getElementById('btn-codex-view-discoveries');
  const btnSubSec = document.getElementById('btn-codex-view-secrets');
  const btnSubDsec = document.getElementById('btn-codex-view-dsecrets');
  const btnSubJour = document.getElementById('btn-codex-view-journal');
  if (btnSubDisc) btnSubDisc.addEventListener('click', () => setCodexSubView('discoveries'));
  if (btnSubSec) btnSubSec.addEventListener('click', () => setCodexSubView('secrets'));
  if (btnSubDsec) btnSubDsec.addEventListener('click', () => setCodexSubView('dsecrets'));
  if (btnSubJour) btnSubJour.addEventListener('click', () => setCodexSubView('journal'));

  // Secret Discovery cards
  const secretsList = document.getElementById('codex-secrets-list');
  SECRET_DISCOVERIES_DATA.forEach(sec => {
    const card = document.createElement('div');
    card.className = 'item-card secret-card secret-locked';
    card.id = 'card-' + sec.id;

    const header = document.createElement('div');
    header.className = 'item-header';
    const title = document.createElement('span');
    title.className = 'item-title';
    title.textContent = sec.name;
    const badge = document.createElement('span');
    badge.className = 'codex-badge codex-badge-locked';
    badge.id = 'badge-' + sec.id;
    badge.textContent = 'Locked';
    header.appendChild(title);
    header.appendChild(badge);

    const riddle = document.createElement('div');
    riddle.className = 'secret-riddle';
    riddle.textContent = '"' + sec.riddle + '"';

    const cond = document.createElement('div');
    cond.className = 'secret-cond unfold-hidden';
    cond.id = 'cond-' + sec.id;
    cond.textContent = 'Condition: ' + sec.conditionLabel;

    const perk = document.createElement('div');
    perk.className = 'secret-perk unfold-hidden';
    perk.id = 'perk-' + sec.id;
    perk.textContent = 'Permanent Perk: ' + sec.perkDesc;

    const dispatch = document.createElement('div');
    dispatch.className = 'secret-dispatch unfold-hidden';
    dispatch.id = 'dispatch-' + sec.id;
    dispatch.textContent = sec.dispatch;

    card.appendChild(header);
    card.appendChild(riddle);
    card.appendChild(cond);
    card.appendChild(perk);
    card.appendChild(dispatch);
    if (secretsList) secretsList.appendChild(card);
  });

  // Act I Story Journal cards
  const journalList = document.getElementById('journal-list');
  STORY_JOURNAL_DATA.forEach(entry => {
    const card = document.createElement('div');
    card.className = 'item-card journal-card journal-locked';
    card.id = 'card-' + entry.id;

    const header = document.createElement('div');
    header.className = 'item-header';
    const title = document.createElement('span');
    title.className = 'item-title';
    title.id = 'title-' + entry.id;
    title.textContent = entry.chapter + ' — ???';
    const badge = document.createElement('span');
    badge.className = 'codex-badge codex-badge-locked';
    badge.id = 'badge-' + entry.id;
    badge.textContent = 'Locked';
    header.appendChild(title);
    header.appendChild(badge);

    const trig = document.createElement('div');
    trig.className = 'journal-trigger';
    trig.id = 'trig-' + entry.id;
    trig.textContent = 'Milestone: ' + entry.triggerLabel;

    const body = document.createElement('div');
    body.className = 'journal-body unfold-hidden';
    body.id = 'body-' + entry.id;
    body.textContent = entry.body;

    card.appendChild(header);
    card.appendChild(trig);
    card.appendChild(body);
    if (journalList) journalList.appendChild(card);
  });

  // Masterwork Regalia cards
  const mwList = document.getElementById('mw-regalia-list');
  MASTERWORK_REGALIA_DATA.forEach(r => {
    const card = document.createElement('div');
    card.className = 'item-card mw-card';
    card.id = 'card-' + r.id;

    const header = document.createElement('div');
    header.className = 'item-header';
    const title = document.createElement('span');
    title.className = 'item-title';
    title.textContent = r.name;
    const badge = document.createElement('span');
    badge.className = 'codex-badge mw-badge-locked';
    badge.id = 'badge-' + r.id;
    badge.textContent = 'Unforged';
    header.appendChild(title);
    header.appendChild(badge);

    const prereqBox = document.createElement('div');
    prereqBox.className = 'mw-prereq-list';
    prereqBox.id = 'prereqs-' + r.id;
    r.prereqs.forEach((p, idx) => {
      const row = document.createElement('div');
      row.className = 'mw-prereq-item';
      row.id = 'prereq-' + r.id + '-' + idx;
      row.textContent = '[ ] ' + p.label;
      prereqBox.appendChild(row);
    });

    const eff = document.createElement('div');
    eff.className = 'mw-effect';
    eff.textContent = r.effectDesc;

    const btn = document.createElement('button');
    btn.className = 'btn-forge';
    btn.id = 'btn-forge-' + r.id;
    btn.textContent = 'Forge (' + formatNum(r.cost) + ' MW Mat.)';
    btn.disabled = true;
    btn.addEventListener('click', () => forgeMasterworkRegalia(r.id));

    card.appendChild(header);
    card.appendChild(prereqBox);
    card.appendChild(eff);
    card.appendChild(btn);
    if (mwList) mwList.appendChild(card);
  });

  const btnMwReset = document.getElementById('btn-mw-reset-run');
  if (btnMwReset) {
    btnMwReset.addEventListener('click', () => {
      if (confirm('Reset your current run to pick a new Orb build? Keeps all Aether, Aether Upgrades, Journal entries, and forged Regalia.')) {
        resetMasterworkRun();
      }
    });
  }

  const btnBannerCodex = document.getElementById('btn-banner-codex');
  if (btnBannerCodex) {
    btnBannerCodex.addEventListener('click', () => {
      if (activeBannerKind === 'masterwork' && state.unlocked && state.unlocked.masterwork) {
        switchTab('tab-masterwork');
      } else if (activeBannerKind === 'journal') {
        switchTab('tab-codex');
        setCodexSubView('journal');
      } else if (activeBannerKind === 'secret') {
        switchTab('tab-codex');
        setCodexSubView('secrets');
      } else {
        switchTab('tab-codex');
        setCodexSubView('discoveries');
      }
      dismissDiscoveryBanner();
    });
  }
  const btnPauseAllAuto = document.getElementById('btn-pause-all-auto');
  if (btnPauseAllAuto) btnPauseAllAuto.addEventListener('click', togglePauseAllAutomations);
  const btnWsResumeAuto = document.getElementById('btn-ws-resume-auto');
  if (btnWsResumeAuto) btnWsResumeAuto.addEventListener('click', togglePauseAllAutomations);
  const btnBannerDismiss = document.getElementById('btn-banner-dismiss');
  if (btnBannerDismiss) {
    btnBannerDismiss.addEventListener('click', dismissDiscoveryBanner);
  }
  const btnSettingsCodex = document.getElementById('btn-settings-open-codex');
  if (btnSettingsCodex) {
    btnSettingsCodex.addEventListener('click', () => {
      if (state.unlocked && state.unlocked.codex) {
        switchTab('tab-codex');
      } else {
        showToast('Complete your first Tomes Prestige to unlock the Discovery Codex!');
      }
    });
  }

  document.getElementById('btn-prestige-tome').addEventListener('click', prestigeTomes);
  document.getElementById('btn-prestige-ae').addEventListener('click', prestigeAether);
  document.getElementById('btn-hire-staff').addEventListener('click', hireStaff);
  document.getElementById('btn-go-shop-hire').addEventListener('click', () => switchTab('tab-arcane-shop'));
  document.getElementById('btn-save').addEventListener('click', () => {
    saveGame();
    showToast('Game saved!');
  });
  document.getElementById('btn-export').addEventListener('click', exportSave);
  document.getElementById('btn-import').addEventListener('click', importSave);
  document.getElementById('btn-hard-reset').addEventListener('click', hardReset);
  initDivineDOM();
  document.getElementById('btn-unassign-all').addEventListener('click', unassignAllSubordinates);
  document.getElementById('btn-artisan-minus').addEventListener('click', () => assignSubordinate('artisan', -1));
  document.getElementById('btn-artisan-plus').addEventListener('click', () => assignSubordinate('artisan', 1));
  document.getElementById('btn-artisan-max').addEventListener('click', () => assignSubordinate('artisan', 'max'));
  document.getElementById('btn-scholar-minus').addEventListener('click', () => assignSubordinate('scholar', -1));
  document.getElementById('btn-scholar-plus').addEventListener('click', () => assignSubordinate('scholar', 1));
  document.getElementById('btn-scholar-max').addEventListener('click', () => assignSubordinate('scholar', 'max'));
}

function setText(id, text) {
  const el = document.getElementById(id);
  if (el) el.textContent = text;
}

function updateRankedButton(id, rank, maxRank, cost, currency, balance, lockedReason) {
  const btn = document.getElementById('buy-' + id);
  if (!btn) return;
  if (rank >= maxRank) {
    btn.textContent = 'MAXED';
    btn.disabled = true;
    btn.classList.add('maxed');
  } else if (lockedReason) {
    btn.textContent = lockedReason;
    btn.disabled = true;
    btn.classList.remove('maxed');
  } else {
    btn.textContent = 'Buy (' + formatNum(cost) + ' ' + currency + ')';
    btn.disabled = balance < cost;
    btn.classList.remove('maxed');
  }
}

function renderEquippedBar() {
  const equipped = getEquippedSpells();
  const slots = getMaxSpellSlots();
  setText('disp-equipped-count', equipped.length + ' / ' + slots);
  const list = document.getElementById('equipped-spells-list');
  if (!list) return;
  list.innerHTML = '';
  list.children = [];
  equipped.forEach(sp => {
    const chip = document.createElement('span');
    chip.className = 'equipped-chip';
    chip.id = 'chip-' + sp.id;
    const name = document.createElement('span');
    name.textContent = sp.name + ' (R' + getSpellRank(sp.id) + ')';
    chip.appendChild(name);
    const btn = document.createElement('button');
    btn.className = 'chip-unequip';
    btn.id = 'unequip-' + sp.id;
    btn.textContent = 'Unequip';
    btn.addEventListener('click', () => unequipSpell(sp.id));
    chip.appendChild(btn);
    list.appendChild(chip);
  });
  for (let i = equipped.length; i < slots; i++) {
    const empty = document.createElement('span');
    empty.className = 'equipped-chip empty-slot';
    empty.textContent = 'Empty Slot';
    list.appendChild(empty);
  }
}


// ---------- v0.7 Royal Contracts UI ----------
function setShopSubView(view) {
  activeShopSubView = view === 'contracts' ? 'contracts' : 'shop';
  setHidden(document.getElementById('shop-shop-view'), activeShopSubView !== 'shop');
  setHidden(document.getElementById('shop-contracts-view'), activeShopSubView !== 'contracts');
  const bShop = document.getElementById('btn-shop-view-shop');
  const bCon = document.getElementById('btn-shop-view-contracts');
  if (bShop) bShop.classList.toggle('active', activeShopSubView === 'shop');
  if (bCon) bCon.classList.toggle('active', activeShopSubView === 'contracts');
}

function makeContractReqList(cd) {
  const list = document.createElement('div');
  list.className = 'contract-reqs';
  cd.reqs.forEach((req, i) => {
    const row = document.createElement('div');
    row.className = 'contract-req';
    row.id = 'contract-req-' + cd.id + '-' + i;
    const label = document.createElement('span');
    label.className = 'contract-req-label';
    label.textContent = req.label;
    const prog = document.createElement('span');
    prog.className = 'contract-req-prog';
    prog.id = 'contract-req-prog-' + cd.id + '-' + i;
    row.appendChild(label);
    row.appendChild(prog);
    list.appendChild(row);
  });
  return list;
}

function makeContractCard(cd, mode) {
  const card = document.createElement('div');
  card.className = 'item-card contract-card contract-tier-' + cd.tier + (mode === 'active' ? ' contract-active-card' : '');
  card.id = 'contract-card-' + cd.id;

  const header = document.createElement('div');
  header.className = 'item-header';
  const titleGroup = document.createElement('div');
  titleGroup.className = 'item-title-group';
  const title = document.createElement('span');
  title.className = 'item-title';
  title.textContent = cd.name;
  const tierBadge = document.createElement('span');
  tierBadge.className = 'craft-badge contract-tier-badge contract-tier-badge-' + cd.tier;
  tierBadge.textContent = CONTRACT_TIER_LABELS[cd.tier];
  titleGroup.appendChild(title);
  titleGroup.appendChild(tierBadge);
  const wp = document.createElement('span');
  wp.className = 'item-count contract-wp';
  wp.textContent = '+' + cd.wp + ' WP';
  header.appendChild(titleGroup);
  header.appendChild(wp);
  card.appendChild(header);

  const client = document.createElement('div');
  client.className = 'contract-client';
  client.textContent = (mode === 'active' ? 'Active Contract · ' : '') + 'Client: ' + cd.client;
  card.appendChild(client);

  const quote = document.createElement('div');
  quote.className = 'contract-quote';
  quote.textContent = '"' + cd.quote + '"';
  card.appendChild(quote);

  card.appendChild(makeContractReqList(cd));

  const actions = document.createElement('div');
  actions.className = 'contract-actions';
  if (mode === 'active') {
    const claim = document.createElement('button');
    claim.className = 'btn-buy contract-claim-btn';
    claim.id = 'btn-contract-claim';
    claim.textContent = 'Complete & Claim (+' + cd.wp + ' WP)';
    claim.addEventListener('click', () => completeContract(cd.id));
    const abandon = document.createElement('button');
    abandon.className = 'btn-secondary contract-abandon-btn';
    abandon.id = 'btn-contract-abandon';
    abandon.textContent = 'Abandon (no penalty)';
    abandon.addEventListener('click', () => abandonContract());
    actions.appendChild(claim);
    actions.appendChild(abandon);
  } else {
    const accept = document.createElement('button');
    accept.className = 'btn-buy contract-accept-btn';
    accept.id = 'btn-contract-accept-' + cd.id;
    accept.textContent = 'Accept Contract';
    accept.addEventListener('click', () => acceptContract(cd.id));
    actions.appendChild(accept);
  }
  card.appendChild(actions);
  return card;
}

let contractsRenderSignature = null;

function renderContractsBoard(force) {
  const c = ensureContractsState();
  const activeSlot = document.getElementById('contract-active-slot');
  const offersList = document.getElementById('contracts-offers-list');
  if (!activeSlot || !offersList) return;
  const sig = [c.activeId || '-', c.offered.join(','), c.completed.join(','), CONTRACT_TIERS.map(t => isContractTierUnlocked(t) ? 1 : 0).join('')].join('|');
  if (!force && sig === contractsRenderSignature) return;
  contractsRenderSignature = sig;

  activeSlot.innerHTML = '';
  if (c.activeId) {
    const cd = getContractById(c.activeId);
    if (cd) activeSlot.appendChild(makeContractCard(cd, 'active'));
  }

  offersList.innerHTML = '';
  const others = c.offered.filter(id => id !== c.activeId);
  others.forEach(id => {
    const cd = getContractById(id);
    if (cd) offersList.appendChild(makeContractCard(cd, 'offer'));
  });
  if (others.length === 0) {
    const empty = document.createElement('div');
    empty.className = 'item-card contract-empty';
    empty.id = 'contract-empty-note';
    const allDone = DEMO_MODE ? c.completed.filter(id => { const x = getContractById(id); return x && x.tier !== 'late'; }).length >= 12 : c.completed.length >= CONTRACTS_DATA.length;
    empty.textContent = allDone
      ? (DEMO_MODE ? 'All 12 Demo Royal Contracts fulfilled — the 6 Late contracts await in the Full Version!' : 'All 18 Royal Contracts fulfilled. The realm recognizes your institution as its premier magical authority!')
      : (c.activeId ? 'No other offers right now — fulfill your active contract to receive fresh offers.' : 'No contracts available yet. New tiers unlock as you progress.');
    offersList.appendChild(empty);
  }

  const ledger = document.getElementById('contracts-ledger-list');
  if (ledger) {
    ledger.innerHTML = '';
    CONTRACTS_DATA.forEach(cd => {
      const row = document.createElement('div');
      const done = c.completed.includes(cd.id);
      const demoLocked = DEMO_MODE && cd.tier === 'late';
      const unlocked = isContractTierUnlocked(cd.tier);
      row.className = 'contract-ledger-row' + (done ? ' done' : (unlocked ? '' : ' locked')) + (demoLocked ? ' demo-full-version' : '');
      row.id = 'contract-ledger-' + cd.id;
      const left = document.createElement('span');
      left.textContent = (demoLocked ? '✦ ' : (done ? '✓ ' : (unlocked ? '• ' : '🔒 '))) + cd.name;
      const right = document.createElement('span');
      right.className = 'contract-ledger-wp';
      if (demoLocked) {
        const badge = document.createElement('span');
        badge.className = 'demo-full-badge';
        badge.textContent = 'Full Version';
        right.appendChild(badge);
      } else {
        right.textContent = '+' + cd.wp + ' WP';
      }
      row.appendChild(left);
      row.appendChild(right);
      ledger.appendChild(row);
    });
  }
}

function updateContractsUI() {
  const c = ensureContractsState();
  refreshContractOffers();
  renderContractsBoard(false);

  const doneCount = c.completed.length;
  const demoTotal = DEMO_MODE ? CONTRACTS_DATA.filter(cd => cd.tier !== 'late').length : CONTRACTS_DATA.length;
  const demoDone = DEMO_MODE ? c.completed.filter(id => { const x = getContractById(id); return x && x.tier !== 'late'; }).length : doneCount;
  setText('disp-sub-contracts-count', demoDone + '/' + demoTotal);
  setHidden(document.getElementById('contracts-sub-dot'), !isActiveContractReady());
  setText('disp-contracts-completed', demoDone + ' / ' + demoTotal);
  setText('disp-contracts-wp', '+' + getContractWizardPower() + ' WP');
  setText('disp-contracts-total-power', formatNum(getWizardPower()));

  const tierStatus = document.getElementById('contracts-tier-status');
  if (tierStatus) {
    tierStatus.innerHTML = '';
    CONTRACT_TIERS.forEach(tier => {
      const chip = document.createElement('span');
      const unlocked = isContractTierUnlocked(tier);
      const total = CONTRACTS_DATA.filter(cd => cd.tier === tier).length;
      chip.className = 'contract-tier-chip' + (unlocked ? ' unlocked' : ' locked');
      chip.title = unlocked ? '' : getContractTierUnlockHint(tier);
      chip.textContent = CONTRACT_TIER_LABELS[tier] + ' ' + getCompletedContractsInTier(tier) + '/' + total + (unlocked ? '' : ' 🔒');
      tierStatus.appendChild(chip);
    });
  }

  const title = document.getElementById('contracts-offers-title');
  if (title) title.textContent = c.activeId ? 'Other Offers — switch anytime (no penalty)' : 'Choose 1 of 3 Contracts';

  const shown = c.offered.slice();
  shown.forEach(id => {
    const cd = getContractById(id);
    if (!cd) return;
    cd.reqs.forEach((req, i) => {
      const row = document.getElementById('contract-req-' + cd.id + '-' + i);
      const prog = document.getElementById('contract-req-prog-' + cd.id + '-' + i);
      const met = isContractReqMet(req);
      if (row) row.classList.toggle('met', met);
      if (prog) prog.textContent = (met ? '✓ ' : '') + getContractReqProgress(req);
    });
  });

  if (c.activeId) {
    const cd = getContractById(c.activeId);
    const ready = isContractReady(c.activeId);
    const claim = document.getElementById('btn-contract-claim');
    if (claim && cd) {
      claim.disabled = !ready;
      claim.textContent = ready ? ('Complete & Claim (+' + cd.wp + ' WP)') : 'In Progress…';
      claim.classList.toggle('contract-claim-ready', ready);
    }
    const card = document.getElementById('contract-card-' + c.activeId);
    if (card) card.classList.toggle('contract-ready-card', ready);
  }
  c.offered.filter(id => id !== c.activeId).forEach(id => {
    const btn = document.getElementById('btn-contract-accept-' + id);
    if (btn) btn.textContent = c.activeId ? 'Switch to This Contract' : 'Accept Contract';
  });
}

function updateUI() {
  checkUnlocks(true);
  applyUnfolding();

  const mps = getTotalMPS();
  if (DEMO_MODE) { if (!state.demo) state.demo = { endSeen: false, peakMps: 0 }; if (isFinite(mps) && mps > (state.demo.peakMps || 0)) state.demo.peakMps = mps; }
  const fabMPS = getFabricatorBaseMPS();
  const power = getWizardPower();
  const powerMult = getWizardPowerMultiplier();
  const inst = state.institution;
  const maxStaff = getMaxStaff();
  const unassigned = getUnassignedStaff();

  setText('disp-materials', formatNum(state.materials));
  setText('disp-mps', '+' + formatNum(mps) + ' / sec');
  setText('disp-gold', formatNum(state.gold));
  setText('disp-gold-rate', '+' + formatNum(getGoldPerSec()) + ' / sec');
  setText('disp-power', formatNum(power));
  setText('disp-power-mult', 'Production: ' + powerMult.toFixed(2) + 'x');
  setText('disp-shop-power', formatNum(power));
  setText('disp-shop-power-mult', powerMult.toFixed(2) + 'x');

  // Workshop Staff banner
  const artPctTotal = Math.round((getArtisanMultiplier() - 1) * 100);
  const wsStaffCountEl = document.getElementById('disp-ws-staff-count');
  if (wsStaffCountEl) wsStaffCountEl.innerHTML = 'Staff Fabricating: <strong>' + inst.artisans + '</strong>';
  setText('disp-ws-staff-output', '+' + formatNum(fabMPS) + '/s base, +' + artPctTotal + '% stations');

  // Shop Hire Staff card
  setText('disp-shop-staff-count', inst.totalStaff + ' / ' + maxStaff);
  setText('meta-hire-staff', 'Fabricating: ' + inst.artisans + (state.unlocked.institution ? ' | Researching: ' + inst.scholars + ' | Unassigned: ' + unassigned : ''));
  const shopStaffNote = document.getElementById('disp-shop-staff-note');
  if (shopStaffNote) {
    shopStaffNote.textContent = state.unlocked.institution
      ? 'Hired Staff start as Fabricators. Reassign them between Fabricators and Researchers in the Staff tab.'
      : 'Hired Staff automatically Fabricate Materials. Unlock Research on your first Tomes Prestige to assign Researchers.';
  }
  const hireBtn = document.getElementById('btn-hire-staff');
  if (hireBtn) {
    if (inst.totalStaff >= maxStaff) {
      hireBtn.textContent = 'Staff Cap Reached (' + maxStaff + ')';
      hireBtn.disabled = true;
      hireBtn.classList.add('maxed');
    } else {
      const hCost = getRecruitStaffCost();
      hireBtn.textContent = 'Hire Staff (' + formatNum(hCost) + ' Gold)';
      hireBtn.disabled = state.gold < hCost;
      hireBtn.classList.remove('maxed');
    }
  }

  // Research & Staff tab
  const rps = getResearchPerSec();
  setText('disp-research', formatNum(inst.research));
  setText('disp-research-rate', '+' + formatNum(rps) + ' / sec');
  setText('disp-inst-research', formatNum(inst.research));
  setText('disp-inst-research-rate', '+' + formatNum(rps) + ' / sec');
  const researchedCount = RESEARCH_TECHS_DATA.filter(t => hasTech(t.id)).length;
  setText('disp-research-progress', researchedCount + ' / ' + RESEARCH_TECHS_DATA.length);

  setText('disp-staff-total', inst.totalStaff + ' / ' + maxStaff);
  const unassignedEl = document.getElementById('disp-staff-unassigned');
  if (unassignedEl) {
    unassignedEl.textContent = 'Unassigned: ' + unassigned;
    unassignedEl.classList.toggle('none', unassigned === 0);
  }
  const lean = getInstitutionLean();
  const leanEl = document.getElementById('disp-institution-lean');
  if (leanEl) {
    leanEl.textContent = lean.label;
    leanEl.classList.remove('lean-artisan', 'lean-scholar', 'lean-hybrid');
    leanEl.classList.add('lean-' + lean.key);
  }
  setText('disp-institution-lean-detail', lean.detail);

  const unassignAllBtn = document.getElementById('btn-unassign-all');
  if (unassignAllBtn) unassignAllBtn.disabled = (inst.artisans + inst.scholars) <= 0;

  setText('disp-artisans', String(inst.artisans));
  const artEach = Math.round(getArtisanPerStaffBonus() * getStaffOutputMultiplier() * 100);
  setText('disp-artisan-effect', '+' + formatNum(fabMPS) + '/s base, +' + artPctTotal + '% stations (+' + artEach + '% each)');
  const artMinus = document.getElementById('btn-artisan-minus');
  const artPlus = document.getElementById('btn-artisan-plus');
  const artMax = document.getElementById('btn-artisan-max');
  if (artMinus) artMinus.disabled = inst.artisans <= 0;
  if (artPlus) artPlus.disabled = unassigned <= 0;
  if (artMax) artMax.disabled = unassigned <= 0;

  setText('disp-scholars', String(inst.scholars));
  setText('disp-scholar-effect', '+' + formatNum(rps) + ' Research/sec');
  const schMinus = document.getElementById('btn-scholar-minus');
  const schPlus = document.getElementById('btn-scholar-plus');
  const schMax = document.getElementById('btn-scholar-max');
  if (schMinus) schMinus.disabled = inst.scholars <= 0;
  if (schPlus) schPlus.disabled = unassigned <= 0;
  if (schMax) schMax.disabled = unassigned <= 0;

  // Research cards with tier gating + single mystery placeholder
  let hiddenUnlockedTechs = 0;
  let lockedTierTechs = 0;
  RESEARCH_TECHS_DATA.forEach(t => {
    const tierOpen = isResearchTierUnlocked(t.tier);
    const revealed = tierOpen && isTechRevealed(t.id);
    const card = document.getElementById('card-' + t.id);
    if (card) card.classList.toggle('unfold-hidden', !revealed);
    if (!tierOpen) {
      lockedTierTechs++;
      return;
    }
    if (!revealed) {
      hiddenUnlockedTechs++;
      return;
    }
    const owned = hasTech(t.id);
    setText('status-' + t.id, owned ? 'Researched' : 'Tier ' + t.tier);
    setText('meta-' + t.id, t.effectText(owned));
    const btn = document.getElementById('buy-' + t.id);
    if (btn) {
      if (owned) {
        btn.textContent = 'RESEARCHED';
        btn.disabled = true;
        btn.classList.add('maxed');
      } else {
        btn.textContent = 'Research (' + formatNum(t.cost) + ' Research)';
        btn.disabled = inst.research < t.cost;
        btn.classList.remove('maxed');
      }
    }
  });
  const researchMystery = document.getElementById('research-mystery');
  if (researchMystery) {
    const showMystery = hiddenUnlockedTechs > 0 || lockedTierTechs > 0;
    researchMystery.classList.toggle('unfold-hidden', !showMystery);
    const descEl = document.getElementById('research-mystery-desc');
    if (descEl) {
      descEl.textContent = hiddenUnlockedTechs > 0
        ? 'Another breakthrough is waiting to be discovered.'
        : 'Unlock Arcane Archives in the Tomes tab to reveal more breakthroughs.';
    }
  }

  // Tomes & Aether banners
  setText('disp-tomes', formatNum(state.tomes));
  const tomePct = ((getUnspentTomeBonusMultiplier() - 1) * 100).toFixed(1);
  setText('disp-tomes-bonus', 'Unspent Boost: +' + tomePct + '%');

  setText('disp-ae', formatNum(state.aether));
  setText('disp-ae-bonus', 'Synergy: ' + getUnspentAESynergyMultiplier().toFixed(2) + 'x');
  setText('disp-ae-req', 'Requires ' + formatNum(AE_UNLOCK) + ' Arcane Materials');
  setText('disp-ae-tab-req', formatNum(AE_UNLOCK));
  const noReset = hasAethericMastery();
  setText('disp-tome-btn-verb', noReset ? 'Claim' : 'Reset');
  setText('disp-tome-reset-note', noReset
    ? 'Aetheric Mastery active: claim additional Tomes without resetting!'
    : 'Unlocks Research; keeps Gold, Shop, Power, Staff, Research & Spells');
  setText('disp-ae-btn-verb', noReset ? 'Claim' : 'Ascend');
  setText('disp-ae-reset-note', noReset
    ? 'Aetheric Mastery active: claim additional AE in place without resetting!'
    : ((state.aeUpgrades.ae_eternal > 0)
      ? 'Eternal Archives active: keeps Archives & all 12 Researches!'
      : 'Also resets Gold, Shop, Power, Staff, Research, Tomes & Spells'));

  const mwRate = getMasterworkPerSec();
  setText('disp-mw', formatNum((state.masterwork && state.masterwork.materials) || 0));
  setText('disp-mw-rate', '+' + formatNum(mwRate) + ' / sec');

  const pendingTomes = getPendingTomes();
  setText('disp-tome-gain', formatNum(pendingTomes));
  const tomeBtn = document.getElementById('btn-prestige-tome');
  if (tomeBtn) tomeBtn.disabled = pendingTomes <= 0;

  const pendingAE = getPendingAE();
  setText('disp-ae-gain', formatNum(pendingAE));
  const aeBtn = document.getElementById('btn-prestige-ae');
  if (aeBtn) aeBtn.disabled = pendingAE <= 0;

  // Buy-mode buttons
  const mode = String(state.buyMode || '1');
  document.querySelectorAll('.buy-mode-btn').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.mode === mode);
  });

  // Stations with Research lock + single mystery placeholder
  let hiddenUnlockedStations = 0;
  let lockedStations = 0;
  STATIONS_DATA.forEach(s => {
    const unlocked = isStationUnlocked(s);
    const revealed = unlocked && isStationRevealed(s.id);
    const gilded = isDiscoveryFound(s.discoveryId);
    const card = document.getElementById('card-' + s.id);
    if (card) {
      card.classList.toggle('unfold-hidden', !revealed);
      card.classList.toggle('station-gilded', gilded);
    }
    const gildBadgeEl = document.getElementById('gild-badge-' + s.id);
    if (gildBadgeEl) setHidden(gildBadgeEl, !gilded);
    if (!unlocked) {
      lockedStations++;
      return;
    }
    if (!revealed) {
      hiddenUnlockedStations++;
      return;
    }
    const owned = state.stations[s.id] || 0;
    const msMult = getMilestoneMultiplier(owned);
    const prog = getMilestoneProgress(owned);
    setText('owned-' + s.id, 'Owned: ' + owned);
    setText('meta-' + s.id, 'Output: ' + formatNum(getStationMPS(s)) + '/s | Milestone: ' + msMult.toFixed(2) + 'x');
    setText('ms-label-' + s.id, prog.done ? 'All 1.5x milestones reached (500+)' : 'Next 1.5x milestone: ' + owned + ' / ' + prog.next);
    const fill = document.getElementById('ms-fill-' + s.id);
    if (fill) fill.style.width = prog.pct.toFixed(1) + '%';

    const btn = document.getElementById('buy-' + s.id);
    if (btn) {
      if (mode === 'max') {
        const m = getMaxBuy(s);
        if (m.count > 0) {
          btn.textContent = 'Buy x' + m.count + ' (' + formatNum(m.cost) + ' Materials)';
          btn.disabled = false;
        } else {
          btn.textContent = 'Buy Max (' + formatNum(getStationCost(s)) + ' Materials)';
          btn.disabled = true;
        }
      } else {
        const n = parseInt(mode, 10) || 1;
        const cost = getBulkCost(s, n);
        btn.textContent = 'Buy x' + n + ' (' + formatNum(cost) + ' Materials)';
        btn.disabled = state.materials < cost;
      }
    }
  });
  const stationMystery = document.getElementById('station-mystery');
  if (stationMystery) {
    const showMystery = hiddenUnlockedStations > 0 || lockedStations > 0;
    stationMystery.classList.toggle('unfold-hidden', !showMystery);
    const descEl = document.getElementById('station-mystery-desc');
    if (descEl) {
      descEl.textContent = hiddenUnlockedStations > 0
        ? 'Another station is waiting to be discovered.'
        : 'More stations await discovery through Arcane Research.';
    }
  }

  // Shop items with single mystery placeholder
  let hiddenShopItems = 0;
  SHOP_DATA.forEach(item => {
    const revealed = isShopItemRevealed(item.id);
    const card = document.getElementById('card-' + item.id);
    if (card) card.classList.toggle('unfold-hidden', !revealed);
    if (!revealed) {
      hiddenShopItems++;
      return;
    }
    const rank = getShopRank(item.id);
    setText('rank-' + item.id, rank + ' / ' + item.maxRank);
    setText('meta-' + item.id, 'Wizard Power from this item: ' + (rank * item.power));
    updateRankedButton(item.id, rank, item.maxRank, getShopCost(item), 'Gold', state.gold);
  });
  const shopMystery = document.getElementById('shop-mystery');
  if (shopMystery) shopMystery.classList.toggle('unfold-hidden', hiddenShopItems === 0);

  // Tomes tab: Archives & Upgrades
  TOME_UPGRADES_DATA.forEach(u => {
    const effectiveRank = (u.section === 'archive' && state.aeUpgrades.ae_eternal > 0) ? u.maxRank : (state.tomeUpgrades[u.id] || 0);
    setText('rank-' + u.id, effectiveRank + ' / ' + u.maxRank);
    setText('meta-' + u.id, u.effectText(effectiveRank));
    const lockedReason = (u.requires && !((state.tomeUpgrades[u.requires] || 0) >= 1) && !(state.aeUpgrades.ae_eternal > 0))
      ? 'Requires Archives I'
      : null;
    updateRankedButton(u.id, effectiveRank, u.maxRank, Math.floor(u.baseCost * Math.pow(u.costMult, effectiveRank)), 'Tomes', state.tomes, lockedReason);
  });

  // Tomes tab: Spells
  renderEquippedBar();
  const equipped = getEquippedSpells();
  const slots = getMaxSpellSlots();
  const maxSpellRank = getMaxSpellRank();
  SPELLS_DATA.forEach(sp => {
    const unlocked = isSpellUnlocked(sp.id);
    const active = isSpellEquipped(sp.id);
    const rank = getSpellRank(sp.id);
    const card = document.getElementById('card-' + sp.id);
    const actions = document.getElementById('actions-' + sp.id);
    const btn = document.getElementById('btn-' + sp.id);
    const upgBtn = document.getElementById('upg-' + sp.id);
    if (card) card.classList.toggle('spell-active', active);

    const effectSummary = formatSpellEffectSummary(sp);
    if (!unlocked) {
      setText('status-' + sp.id, 'Locked');
      setText('meta-' + sp.id, 'Unlock cost: ' + sp.cost + ' Tomes | Effect: ' + effectSummary);
    } else {
      setText('status-' + sp.id, (active ? 'Equipped' : 'Unlocked') + ' — R' + rank + '/' + maxSpellRank);
      setText('meta-' + sp.id, 'Effect: ' + effectSummary);
    }

    if (btn) {
      btn.classList.toggle('spell-on', active);
      if (!unlocked) {
        btn.textContent = 'Unlock (' + sp.cost + ' Tomes)';
        btn.disabled = state.tomes < sp.cost;
      } else if (active) {
        btn.textContent = 'Unequip';
        btn.disabled = false;
      } else {
        btn.textContent = equipped.length >= slots ? 'Equip (swaps oldest)' : 'Equip';
        btn.disabled = false;
      }
    }

    const showUpgradeBtn = unlocked && maxSpellRank > 1;
    if (actions) actions.classList.toggle('single-col', !showUpgradeBtn);
    if (upgBtn) {
      upgBtn.classList.toggle('unfold-hidden', !showUpgradeBtn);
      if (showUpgradeBtn) {
        if (rank >= maxSpellRank) {
          upgBtn.textContent = 'MAX RANK';
          upgBtn.disabled = true;
          upgBtn.classList.add('maxed');
        } else {
          const uCost = getSpellUpgradeCost(sp);
          upgBtn.textContent = 'Empower R' + (rank + 1) + ' (' + formatNum(uCost) + ' Tomes)';
          upgBtn.disabled = state.tomes < uCost;
          upgBtn.classList.remove('maxed');
        }
      }
    }
  });


  // Discovery Codex UI
  const absorbedCount = getAbsorbedOrbsCount();
  const relicsCount = getActiveRelicsCount();
  const runFoundCount = getRunDiscoveriesCount();
  const lifeFoundCount = getLifetimeDiscoveriesCount();
  setText('disp-orbs-count', absorbedCount + ' / ' + getMaxOrbsPerRun());
  setText('disp-relics-count', relicsCount + ' / 4');
  setText('disp-codex-lifetime', lifeFoundCount + ' / ' + DISCOVERIES_DATA.length);
  setText('disp-settings-codex-run', runFoundCount + ' / ' + DISCOVERIES_DATA.length);
  setText('disp-settings-orbs', absorbedCount + ' / ' + getMaxOrbsPerRun());
  setText('disp-settings-codex-ever', lifeFoundCount + ' / ' + DISCOVERIES_DATA.length + ' Lifetime');
  const codexDot = document.getElementById('codex-nav-dot');
  if (codexDot) setHidden(codexDot, !hasPendingUnabsorbedOrb() && !hasUnreadJournalEntry() && !hasUnreadSecret());
  const secretsSubDot = document.getElementById('secrets-sub-dot');
  if (secretsSubDot) setHidden(secretsSubDot, !hasUnreadSecret());
  const journalSubDot = document.getElementById('journal-sub-dot');
  if (journalSubDot) setHidden(journalSubDot, !hasUnreadJournalEntry());
  const mwDot = document.getElementById('mw-nav-dot');
  if (mwDot) setHidden(mwDot, !hasReadyRegaliaToForge());

  // Codex sub-view counts & Orb cap note
  const secretsCount = getSecretsUnlockedCount();
  setText('disp-sub-disc-count', getRunDiscoveriesCount() + '/' + DISCOVERIES_DATA.length);
  setText('disp-sub-secrets-count', secretsCount + '/' + SECRET_DISCOVERIES_DATA.length);
  setText('disp-sub-journal-count', getJournalUnlockedCount() + '/' + STORY_JOURNAL_DATA.length);
  setText('disp-secrets-count', secretsCount + ' / ' + SECRET_DISCOVERIES_DATA.length);
  setText('disp-settings-secrets', secretsCount + ' / ' + SECRET_DISCOVERIES_DATA.length);
  setText('disp-ivory-timer', hasSecret('sec_ivory') ? 'Completed!' : (formatDurationMMSS(state.ivoryTowerSeconds || 0) + ' / 15:00'));

  // Secret Discovery cards UI
  SECRET_DISCOVERIES_DATA.forEach(sec => {
    const unlocked = hasSecret(sec.id);
    const card = document.getElementById('card-' + sec.id);
    if (card) {
      card.classList.toggle('secret-unlocked', unlocked);
      card.classList.toggle('secret-locked', !unlocked);
    }
    const badge = document.getElementById('badge-' + sec.id);
    if (badge) {
      badge.className = 'codex-badge ' + (unlocked ? 'codex-badge-secret' : 'codex-badge-locked');
      badge.textContent = unlocked ? 'Unlocked' : 'Locked';
    }
    const cond = document.getElementById('cond-' + sec.id);
    const perk = document.getElementById('perk-' + sec.id);
    const dispatch = document.getElementById('dispatch-' + sec.id);
    if (cond) setHidden(cond, !unlocked);
    if (perk) setHidden(perk, !unlocked);
    if (dispatch) setHidden(dispatch, !unlocked);
  });

  // Pause All Automations UI (Aether tab + Workshop pill)
  const anyAutoOwned = hasAnyAutomationOwned();
  const paused = !!state.automationsPaused;
  const aePauseBar = document.getElementById('ae-pause-bar');
  if (aePauseBar) {
    setHidden(aePauseBar, !anyAutoOwned);
    aePauseBar.classList.toggle('paused', paused);
  }
  setText('disp-ae-pause-status', paused
    ? 'ALL AUTOMATIONS PAUSED — Station & Staff auto-buyers are frozen for Secret hunting.'
    : 'Automations Active — pause all Station & Staff auto-buyers with one tap to hunt Secrets.');
  setText('btn-pause-all-auto', paused ? 'Resume All Automations' : 'Pause All Automations');
  const wsPausedPill = document.getElementById('workshop-auto-paused-pill');
  if (wsPausedPill) setHidden(wsPausedPill, !(anyAutoOwned && paused));
  const orbsLimitEl = document.getElementById('disp-orbs-limit-note');
  if (orbsLimitEl) {
    orbsLimitEl.innerHTML = 'Discover Orbs and choose up to <strong>' + getMaxOrbsPerRun() + '</strong> to absorb per run to shape your build. Absorbed Orbs cannot be un-absorbed until your next Aether Ascension or Masterwork Reset.';
  }

  // Act I Journal UI
  setText('disp-journal-progress', getJournalUnlockedCount() + ' / ' + STORY_JOURNAL_DATA.length);
  setText('disp-settings-journal', getJournalUnlockedCount() + ' / ' + STORY_JOURNAL_DATA.length);
  setText('disp-settings-regalia', getForgedRegaliaCount() + ' / ' + MASTERWORK_REGALIA_DATA.length);
  STORY_JOURNAL_DATA.forEach(entry => {
    const unlocked = isJournalUnlocked(entry.id);
    const card = document.getElementById('card-' + entry.id);
    if (card) card.classList.toggle('journal-locked', !unlocked);
    setText('title-' + entry.id, unlocked ? (entry.chapter + ': ' + entry.title) : (entry.chapter + ' — ???'));
    const badge = document.getElementById('badge-' + entry.id);
    if (badge) {
      badge.className = 'codex-badge ' + (unlocked ? 'codex-badge-discovered' : 'codex-badge-locked');
      badge.textContent = unlocked ? 'Recorded' : 'Locked';
    }
    const bodyEl = document.getElementById('body-' + entry.id);
    if (bodyEl) setHidden(bodyEl, !unlocked);
  });

  // Masterwork Forge UI
  const mwMat = (state.masterwork && state.masterwork.materials) || 0;
  const forgedCount = getForgedRegaliaCount();
  setText('disp-mw-tab-mat', formatNum(mwMat));
  setText('disp-mw-tab-rate', '+' + formatNum(mwRate) + ' / sec');
  setText('disp-mw-regalia-count', forgedCount + ' / ' + MASTERWORK_REGALIA_DATA.length);
  setText('disp-mw-resets-count', String((state.stats && state.stats.mwResets) || 0));
  const demigodBanner = document.getElementById('demigod-banner');
  if (demigodBanner) setHidden(demigodBanner, !(state.masterwork && state.masterwork.demigodAscended));

  MASTERWORK_REGALIA_DATA.forEach(r => {
    const forged = hasRegalia(r.id);
    const prereqsMet = r.check();
    const canForge = !forged && prereqsMet && mwMat >= r.cost;
    const card = document.getElementById('card-' + r.id);
    if (card) card.classList.toggle('mw-forged', forged);
    const badge = document.getElementById('badge-' + r.id);
    if (badge) {
      if (forged) {
        badge.className = 'codex-badge mw-badge-forged';
        badge.textContent = 'Forged';
      } else if (canForge) {
        badge.className = 'codex-badge mw-badge-ready';
        badge.textContent = 'Ready to Forge';
      } else {
        badge.className = 'codex-badge mw-badge-locked';
        badge.textContent = 'Unforged';
      }
    }
    r.prereqs.forEach((p, idx) => {
      const row = document.getElementById('prereq-' + r.id + '-' + idx);
      if (!row) return;
      const ok = forged || p.met();
      row.classList.toggle('met', ok);
      const progText = (!ok && p.progress) ? ' (' + p.progress() + ')' : '';
      row.textContent = (ok ? '[✓] ' : '[ ] ') + p.label + progText;
    });
    const btn = document.getElementById('btn-forge-' + r.id);
    if (btn) {
      if (forged) {
        btn.textContent = 'FORGED (Permanent)';
        btn.disabled = true;
      } else if (!prereqsMet) {
        btn.textContent = 'Complete Discovery Chain (' + formatNum(r.cost) + ' MW Mat.)';
        btn.disabled = true;
      } else {
        btn.textContent = 'Forge ' + r.name + ' (' + formatNum(r.cost) + ' MW Mat.)';
        btn.disabled = mwMat < r.cost;
      }
    }
  });

  DISCOVERIES_DATA.forEach(d => {
    const found = isDiscoveryFound(d.id);
    const absorbed = d.type === 'orb' && isOrbAbsorbed(d.id);
    const everCnt = (state.discoveries && state.discoveries.everFound && state.discoveries.everFound[d.id]) || 0;
    const card = document.getElementById('card-' + d.id);
    const badge = document.getElementById('badge-' + d.id);
    const flavor = document.getElementById('flavor-' + d.id);

    setText('req-' + d.id, 'Requirement: ' + d.reqSummary + ' (' + d.progress() + ')');
    setText('ever-' + d.id, 'Lifetime discovered: ' + everCnt + (everCnt === 1 ? ' time' : ' times'));
    if (flavor) setHidden(flavor, !found && everCnt === 0);

    if (d.type === 'orb') {
      if (card) card.classList.toggle('codex-active-card', absorbed);
      if (badge) {
        badge.className = 'codex-badge ' + (absorbed ? 'codex-badge-absorbed' : found ? 'codex-badge-discovered' : 'codex-badge-locked');
        badge.textContent = absorbed ? 'Absorbed' : found ? 'Discovered' : 'Locked';
      }
      const btn = document.getElementById('btn-absorb-' + d.id);
      if (btn) {
        if (absorbed) {
          btn.textContent = 'Absorbed (Active this Aether Run)';
          btn.disabled = true;
        } else if (found) {
          if (absorbedCount >= getMaxOrbsPerRun()) {
            btn.textContent = 'Orb Cap Reached (' + getMaxOrbsPerRun() + '/' + getMaxOrbsPerRun() + ')';
            btn.disabled = true;
          } else {
            btn.textContent = 'Absorb Orb (' + absorbedCount + '/' + getMaxOrbsPerRun() + ' used)';
            btn.disabled = false;
          }
        } else {
          btn.textContent = 'Undiscovered';
          btn.disabled = true;
        }
      }
    } else {
      if (card) card.classList.toggle('codex-active-card', found);
      if (badge) {
        badge.className = 'codex-badge ' + (found ? 'codex-badge-active' : 'codex-badge-locked');
        badge.textContent = found ? 'Active' : 'Locked';
      }
    }
  });

  // Aether upgrades
  AE_UPGRADES_DATA.forEach(u => {
    const rank = state.aeUpgrades[u.id] || 0;
    setText('rank-' + u.id, rank + ' / ' + u.maxRank);
    setText('meta-' + u.id, u.effectText(rank));
    updateRankedButton(u.id, rank, u.maxRank, Math.floor(u.baseCost * Math.pow(u.costMult, rank)), 'AE', state.aether);
    if (u.automation) {
      const t = document.getElementById('toggle-' + u.id);
      if (t) {
        if (rank > 0) {
          const on = isAutoEnabled(u.id);
          t.textContent = on ? 'Automation: ON' : 'Automation: OFF';
          t.disabled = false;
          t.classList.toggle('auto-on', on);
          t.classList.toggle('auto-off', !on);
        } else {
          t.textContent = 'Automation: Locked';
          t.disabled = true;
          t.classList.remove('auto-on');
          t.classList.remove('auto-off');
        }
      }
    }
    if (u.id === 'ae_auto_staff') {
      STEWARD_MODES.forEach(m => {
        const mb = document.getElementById('steward-mode-' + m);
        if (mb) {
          mb.disabled = !(rank > 0);
          mb.classList.toggle('active', (state.stewardMode || 'balanced') === m);
        }
      });
    }
  });
  updateContractsUI();
  updateDivineUI();
}

function gameTick() {
  const now = Date.now();
  const dt = Math.min(Math.max((now - state.lastTick) / 1000, 0), 3600);
  state.lastTick = now;
  if (dt > 0 && state.stats) state.stats.totalPlaySec = (state.stats.totalPlaySec || 0) + dt;
  if (isMortalLocked()) {
    divineTick(dt);
    checkDivineSecrets(true);
    checkJournal(true);
    updateUI();
    return;
  }
  state.materials += getTotalMPS() * dt;
  state.gold += getGoldPerSec() * dt;
  const rGain = getResearchPerSec() * dt;
  if (rGain > 0) {
    state.institution.research += rGain;
    state.institution.totalResearch += rGain;
  }
  const passiveTomeRank = state.aeUpgrades.ae_6 || 0;
  if (passiveTomeRank > 0) {
    state.tomes += getRawPendingTomes() * (passiveTomeRank * 0.01) * dt;
  }
  const mwGain = getMasterworkPerSec() * dt;
  if (mwGain > 0 && state.masterwork) {
    state.masterwork.materials += mwGain;
  }
  advanceIvoryTower(dt);
  checkDiscoveries(true);
  checkSecrets(true);
  checkJournal(true);
  refreshContractOffers();
  updateUI();
}

function runAutomation() {
  if (isMortalLocked()) {
    runDivineAutomation();
    return;
  }
  if (state.automationsPaused) return;
  AE_UPGRADES_DATA.forEach(u => {
    if (!u.automation || !(state.aeUpgrades[u.id] > 0) || !isAutoEnabled(u.id)) return;
    if (u.automation === 'staff') {
      runStaffSteward();
    } else if (Array.isArray(u.automation)) {
      u.automation.forEach(sid => autoBuyStation(sid));
    }
  });
  updateUI();
}

function saveGame() {
  state.lastTick = Date.now();
  lastSavedAt = state.lastTick;
  localStorage.setItem(SAVE_KEY, JSON.stringify(state));
  setText('disp-last-save', 'Last saved at ' + formatSavedTime(lastSavedAt) + '.');
}

function loadGame() {
  const raw = localStorage.getItem(SAVE_KEY);
  if (!raw) return;
  try {
    const parsed = JSON.parse(raw);
    state = normalizeState(parsed);
    checkUnlocks(false);
    const offlineSec = Math.max(0, (Date.now() - state.lastTick) / 1000);
    if (offlineSec > 5) {
      const capped = Math.min(offlineSec, 24 * 3600);
      const eff = getOfflineEfficiency();
      const effDt = capped * eff;
      if (state.stats) state.stats.totalPlaySec = (state.stats.totalPlaySec || 0) + capped;
      if (isMortalLocked()) {
        divineTick(effDt);
        showToast('Welcome back! Harvested Divine Energy offline at ' + Math.round(eff * 100) + '% efficiency.');
      } else {
        const earned = getTotalMPS() * effDt;
        const goldEarned = getGoldPerSec() * effDt;
        const researchEarned = getResearchPerSec() * effDt;
        const mwEarned = getMasterworkPerSec() * effDt;
        state.materials += earned;
        state.gold += goldEarned;
        if (researchEarned > 0) {
          state.institution.research += researchEarned;
          state.institution.totalResearch += researchEarned;
        }
        if (mwEarned > 0 && state.masterwork) {
          state.masterwork.materials += mwEarned;
        }
        advanceIvoryTower(effDt);
        if (earned > 0) {
          const extra = researchEarned > 0 ? ', and ' + formatNum(researchEarned) + ' Arcane Research' : '';
          showToast('Welcome back! Earned ' + formatNum(earned) + ' Materials, ' + formatNum(goldEarned) + ' Gold' + extra + ' (' + Math.round(eff * 100) + '% offline rate).');
        }
      }
    }
    checkDiscoveries(true);
    checkSecrets(true);
    checkJournal(true);
    state.lastTick = Date.now();
  } catch (e) {
    console.error('Failed to load save:', e);
  }
}

function encodeSaveString() {
  saveGame();
  return btoa(unescape(encodeURIComponent(JSON.stringify(state))));
}

function applyImportSaveString(str) {
  if (!str || !str.trim()) return false;
  try {
    const decoded = JSON.parse(decodeURIComponent(escape(atob(str.trim()))));
    state = normalizeState(decoded);
    checkUnlocks(false);
    state.lastTick = Date.now();
    saveGame();
    updateUI();
    showToast('Save imported successfully!');
    return true;
  } catch (e) {
    return false;
  }
}

function exportSave() {
  const encoded = encodeSaveString();
  const modal = document.getElementById('save-io-modal');
  const ta = document.getElementById('save-io-textarea');
  if (modal && ta) {
    setText('save-io-title', 'Export Save');
    setText('save-io-desc', 'Copy this Base64 save string to back up your progress. Demo saves import cleanly into the full Arcane Workshop.');
    ta.value = encoded;
    setHidden(document.getElementById('btn-save-io-apply'), true);
    setHidden(document.getElementById('btn-save-io-copy'), false);
    setHidden(modal, false);
  }
  if (navigator.clipboard && navigator.clipboard.writeText) {
    navigator.clipboard.writeText(encoded).then(() => {
      showToast('Base64 save string copied to clipboard!');
    }).catch(() => {});
  }
}

function importSave() {
  const modal = document.getElementById('save-io-modal');
  const ta = document.getElementById('save-io-textarea');
  if (modal && ta) {
    setText('save-io-title', 'Import Save');
    setText('save-io-desc', 'Paste your Base64 save string below and click Import Save.');
    ta.value = '';
    setHidden(document.getElementById('btn-save-io-apply'), false);
    setHidden(document.getElementById('btn-save-io-copy'), true);
    setHidden(modal, false);
    return;
  }
  const str = prompt('Paste your Base64 save string:');
  if (str && !applyImportSaveString(str)) alert('Invalid save string.');
}

function hardReset() {
  if (!confirm('Wipe all Arcane Workshop progress permanently?')) return;
  localStorage.removeItem(SAVE_KEY);
  lastSavedAt = 0;
  state = defaultState();
  switchTab('tab-workshop');
  updateUI();
  showToast('Save wiped.');
}


// =========================================================================
// ARCANE WORKSHOP v1.0 — ACT III: DIVINE PLANE, GRIMOIRE, TRIALS & SECRETS
// =========================================================================

function createDefaultDivineState() {
  const stations = {};
  DIVINE_STATIONS_DATA.forEach(s => (stations[s.id] = 0));
  const gpUpgrades = {};
  GRIMOIRE_UPGRADES_DATA.forEach(u => (gpUpgrades[u.id] = 0));
  return {
    unlocked: false,
    starIgnited: false,
    endlessMode: false,
    carriedWp: 0,
    attuneRank: 0,
    logEnergy: 0,
    peakLogEnergy: 0,
    bestLogEnergyEver: 0,
    gp: 0,
    lifetimeGP: 0,
    resets: 0,
    stations,
    gpUpgrades,
    activeTrial: null,
    trialsCompleted: {},
    trialAbandons: 0,
    trialRunCosmicBought: false,
    runElapsedSec: 0,
    quietCosmosSec: 0,
    autoPaused: false,
    buyMode: '1',
    claimedRunGP: 0,
    secrets: {},
    secretsUnread: {}
  };
}

function normalizeDivineState(saved) {
  const out = createDefaultDivineState();
  if (!saved || typeof saved !== 'object') return out;
  const fin = (v, fb) => (typeof v === 'number' && isFinite(v) ? v : fb);
  const pos = (v, fb) => (typeof v === 'number' && isFinite(v) && v >= 0 ? v : fb);

  out.unlocked = !!saved.unlocked;
  out.starIgnited = !!saved.starIgnited;
  out.endlessMode = !!saved.endlessMode;
  out.carriedWp = Math.floor(pos(saved.carriedWp, 0));
  out.attuneRank = Math.floor(pos(saved.attuneRank, 0));
  out.logEnergy = clampLogEnergy(fin(saved.logEnergy, 0));
  out.peakLogEnergy = clampLogEnergy(fin(saved.peakLogEnergy, out.logEnergy));
  out.bestLogEnergyEver = clampLogEnergy(fin(saved.bestLogEnergyEver, out.peakLogEnergy));
  out.gp = Math.floor(pos(saved.gp, 0));
  out.lifetimeGP = Math.floor(pos(saved.lifetimeGP, out.gp));
  out.resets = Math.floor(pos(saved.resets, 0));
  if (saved.stations && typeof saved.stations === 'object') {
    DIVINE_STATIONS_DATA.forEach(s => { out.stations[s.id] = Math.floor(pos(saved.stations[s.id], 0)); });
  }
  if (saved.gpUpgrades && typeof saved.gpUpgrades === 'object') {
    GRIMOIRE_UPGRADES_DATA.forEach(u => {
      out.gpUpgrades[u.id] = Math.min(u.maxRank, Math.floor(pos(saved.gpUpgrades[u.id], 0)));
    });
  }
  out.activeTrial = CELESTIAL_TRIALS_DATA.some(t => t.id === saved.activeTrial) ? saved.activeTrial : null;
  if (saved.trialsCompleted && typeof saved.trialsCompleted === 'object') {
    CELESTIAL_TRIALS_DATA.forEach(t => { if (saved.trialsCompleted[t.id]) out.trialsCompleted[t.id] = true; });
  }
  out.trialAbandons = Math.floor(pos(saved.trialAbandons, 0));
  out.trialRunCosmicBought = !!saved.trialRunCosmicBought;
  out.runElapsedSec = pos(saved.runElapsedSec, 0);
  out.quietCosmosSec = pos(saved.quietCosmosSec, 0);
  out.autoPaused = !!saved.autoPaused;
  out.buyMode = BUY_MODES.includes(saved.buyMode) ? saved.buyMode : '1';
  out.claimedRunGP = Math.floor(pos(saved.claimedRunGP, 0));
  if (saved.secrets && typeof saved.secrets === 'object') {
    DIVINE_SECRETS_DATA.forEach(s => { if (saved.secrets[s.id]) out.secrets[s.id] = true; });
  }
  if (saved.secretsUnread && typeof saved.secretsUnread === 'object') {
    DIVINE_SECRETS_DATA.forEach(s => { if (saved.secretsUnread[s.id] && out.secrets[s.id]) out.secretsUnread[s.id] = true; });
  }
  return out;
}

// ---------- Safe log10 arithmetic (100% overflow-proof up to 1.00e308) ----------
function clampLogEnergy(v) {
  if (typeof v !== 'number' || !isFinite(v) || v <= LOG_ZERO + 1) return LOG_ZERO;
  return Math.min(LOG_STAR_GOAL, v);
}

function logAdd(a, b) {
  if (!isFinite(a) || a <= LOG_ZERO + 1) return clampLogEnergy(b);
  if (!isFinite(b) || b <= LOG_ZERO + 1) return clampLogEnergy(a);
  const hi = Math.max(a, b);
  const lo = Math.min(a, b);
  if (hi - lo > 16) return clampLogEnergy(hi);
  return clampLogEnergy(hi + Math.log10(1 + Math.pow(10, lo - hi)));
}

function logSub(a, b) {
  if (!isFinite(b) || b <= LOG_ZERO + 1) return clampLogEnergy(a);
  if (!isFinite(a) || a <= LOG_ZERO + 1 || b >= a) return LOG_ZERO;
  if (a - b > 16) return clampLogEnergy(a);
  const d = 1 - Math.pow(10, b - a);
  return d <= 1e-15 ? LOG_ZERO : clampLogEnergy(a + Math.log10(d));
}

function formatLogNum(logV) {
  if (typeof logV !== 'number' || !isFinite(logV) || logV <= LOG_ZERO + 1) return '0';
  const v = Math.min(LOG_STAR_GOAL, logV);
  if (v >= LOG_STAR_GOAL - 1e-6) return '1.00e308';
  if (v < 3) {
    const n = Math.pow(10, v);
    return v < 1 ? n.toFixed(2) : Math.floor(n).toLocaleString('en-US');
  }
  if (v < 6) return (Math.pow(10, v) / 1e3).toFixed(2) + 'K';
  const exp = Math.floor(v);
  const mant = Math.pow(10, v - exp);
  if (mant >= 9.995) return '1.00e' + (exp + 1);
  return mant.toFixed(2) + 'e' + exp;
}

function isMortalLocked() {
  return !!(state.divine && state.divine.unlocked);
}

function getOfflineEfficiency() {
  let eff = OFFLINE_EFFICIENCY_BASE;
  if (hasDivineSecret('dsec_quiet_cosmos')) eff += 0.10;
  return Math.min(0.85, eff);
}

function hasDivineSecret(id) {
  return !!(state.divine && state.divine.secrets && state.divine.secrets[id]);
}

function getDivineSecretsUnlockedCount() {
  if (!state.divine || !state.divine.secrets) return 0;
  return DIVINE_SECRETS_DATA.filter(s => state.divine.secrets[s.id]).length;
}

function hasUnreadDivineSecret() {
  if (!state.divine || !state.divine.secretsUnread) return false;
  return DIVINE_SECRETS_DATA.some(s => state.divine.secretsUnread[s.id]);
}

function markAllDivineSecretsRead() {
  if (state.divine) state.divine.secretsUnread = {};
}

function unlockDivineSecret(id, announce) {
  if (!state.divine || !state.divine.unlocked) return false;
  if (hasDivineSecret(id)) return false;
  const sec = DIVINE_SECRETS_DATA.find(s => s.id === id);
  if (!sec) return false;
  state.divine.secrets[id] = true;
  state.divine.secretsUnread[id] = true;
  if (announce) showToast('Divine Secret Unlocked: ' + sec.name + ' (' + sec.perk + ')');
  return true;
}

function getTrialsCompletedCount() {
  if (!state.divine || !state.divine.trialsCompleted) return 0;
  return CELESTIAL_TRIALS_DATA.filter(t => state.divine.trialsCompleted[t.id]).length;
}

function getSecretAmpCap() {
  return (state.divine && state.divine.trialsCompleted && state.divine.trialsCompleted.trial_3) ? 10.0 : 5.0;
}

function getSecretAmplification() {
  if (!state.divine || !state.divine.unlocked) return 1.0;
  const echoesRank = (state.divine.gpUpgrades && state.divine.gpUpgrades.gp_echoes) || 0;
  let amp = 1.0 + echoesRank * 0.15;
  if (hasDivineSecret('dsec_echoes_wool')) amp *= 1.20;
  if (hasDivineSecret('dsec_full_pantheon')) amp *= 1.25;
  return Math.min(getSecretAmpCap(), amp);
}

function getDivineStationCap() {
  if (!state.divine) return Infinity;
  if (state.divine.activeTrial === 'trial_2') return 25;
  if (state.divine.activeTrial === 'trial_4') return 50;
  return Infinity;
}

function getDivineConduitMilestoneWp() {
  if (!state.divine || !state.divine.stations) return 0;
  const perMilestone = 1 + ((state.divine.gpUpgrades && state.divine.gpUpgrades.gp_conduit) || 0);
  let total = 0;
  DIVINE_STATIONS_DATA.forEach(s => {
    total += Math.floor((state.divine.stations[s.id] || 0) / 10) * perMilestone;
  });
  return total;
}

function getDivineWizardPower() {
  if (!state.divine) return 0;
  return (state.divine.carriedWp || 0) + (state.divine.attuneRank || 0) * 5 + getDivineConduitMilestoneWp();
}

function getEffectiveDivineWP() {
  let wp = getDivineWizardPower();
  if (state.divine && state.divine.activeTrial === 'trial_4') wp = Math.floor(wp * 0.5);
  return Math.max(0, wp);
}

function getDivineAttuneLogCost() {
  const r = (state.divine && state.divine.attuneRank) || 0;
  return 3.0 + r * 1.10;
}

function buyDivineAttunement() {
  if (DEMO_MODE) return false;
  if (!state.divine || !state.divine.unlocked) return false;
  const cost = getDivineAttuneLogCost();
  if (state.divine.logEnergy < cost) return false;
  state.divine.logEnergy = logSub(state.divine.logEnergy, cost);
  state.divine.attuneRank = (state.divine.attuneRank || 0) + 1;
  checkDivineSecrets(true);
  updateUI();
  return true;
}

function isDivineStationUnlocked(st) {
  if (!state.divine || !state.divine.unlocked) return false;
  if (st.reqTrial && !(state.divine.trialsCompleted && state.divine.trialsCompleted[st.reqTrial])) return false;
  if (st.unlockLog <= -1e7) return true;
  return (state.divine.peakLogEnergy || 0) >= st.unlockLog || (state.divine.stations[st.id] || 0) > 0;
}

function getDivineStationCostStep(st) {
  const mastery = (state.divine && state.divine.gpUpgrades && state.divine.gpUpgrades.gp_conduit) || 0;
  let step = st.costStep * Math.max(0.55, 1 - 0.025 * mastery);
  if (hasDivineSecret('dsec_fractured_survivor')) step *= 0.88;
  if (state.divine && state.divine.activeTrial === 'trial_3') step *= 1.40;
  return step;
}

function getDivineStationLogCost(st, offset) {
  const owned = ((state.divine && state.divine.stations && state.divine.stations[st.id]) || 0) + (offset || 0);
  return st.baseLogCost + owned * getDivineStationCostStep(st);
}

function getDivineStationBulkCount(st, mode) {
  const cap = getDivineStationCap();
  const owned = (state.divine && state.divine.stations && state.divine.stations[st.id]) || 0;
  const room = isFinite(cap) ? Math.max(0, cap - owned) : 9999;
  if (room <= 0) return 0;
  const want = mode === 'max' ? room : Math.min(room, parseInt(mode, 10) || 1);
  const step = getDivineStationCostStep(st);
  const firstCost = getDivineStationLogCost(st, 0);
  if (state.divine.logEnergy < firstCost) return 0;
  // Geometric series in log10 space: cost(n) ~= firstCost + (n-1)*step + log10(1/(1-10^-step))
  const geoFactor = Math.log10(1 / Math.max(1e-9, 1 - Math.pow(10, -step)));
  const maxAfford = Math.floor((state.divine.logEnergy - firstCost - geoFactor) / step) + 1;
  return Math.max(1, Math.min(want, Math.max(1, maxAfford)));
}

function buyDivineStation(id, mode) {
  if (DEMO_MODE) return false;
  if (!state.divine || !state.divine.unlocked) return 0;
  const st = DIVINE_STATIONS_DATA.find(s => s.id === id);
  if (!st || !isDivineStationUnlocked(st)) return 0;
  const cap = getDivineStationCap();
  const owned = state.divine.stations[id] || 0;
  if (owned >= cap) return 0;
  const useMode = mode || state.divine.buyMode || '1';
  const count = useMode === '1' ? 1 : getDivineStationBulkCount(st, useMode);
  if (count <= 0) return 0;
  const step = getDivineStationCostStep(st);
  const lastCost = getDivineStationLogCost(st, count - 1);
  const totalCost = count === 1 ? lastCost : lastCost + Math.log10(1 / Math.max(1e-9, 1 - Math.pow(10, -step)));
  if (state.divine.logEnergy < totalCost) {
    // Fallback to buying 1 if bulk overshot slightly
    const single = getDivineStationLogCost(st, 0);
    if (state.divine.logEnergy < single) return 0;
    state.divine.logEnergy = logSub(state.divine.logEnergy, single);
    state.divine.stations[id] = owned + 1;
    checkDivineSecrets(true);
    return 1;
  }
  state.divine.logEnergy = logSub(state.divine.logEnergy, totalCost);
  state.divine.stations[id] = owned + count;
  checkDivineSecrets(true);
  return count;
}

function getDivineLogEnergyPerSec() {
  if (!state.divine || !state.divine.unlocked) return LOG_ZERO;
  const d = state.divine;
  const secAmp = getSecretAmplification();
  const inTrial1 = d.activeTrial === 'trial_1';

  // Base passive trickle 0.5/s (-0.301) so energy always flows
  let baseLog = -0.80;
  DIVINE_STATIONS_DATA.forEach((st, idx) => {
    const owned = (d.stations && d.stations[st.id]) || 0;
    if (owned <= 0) return;
    let stLog = st.baseLogProd + Math.log10(owned) + Math.floor(owned / 25) * 0.25;
    if (hasDivineSecret('dsec_singularity') && idx <= 1) stLog += 0.35 * secAmp;
    if (hasDivineSecret('dsec_twin_suns') && idx >= 5) stLog += 0.45 * secAmp;
    if (hasDivineSecret('dsec_void_walker') && idx >= 6) stLog += 0.50 * secAmp;
    baseLog = logAdd(baseLog, stLog);
  });

  // Global log10 multipliers
  let multLog = 0;
  multLog += ((d.gpUpgrades && d.gpUpgrades.gp_cosmic) || 0) * 1.15;
  multLog += Math.log10(1 + (d.gp || 0)) * 0.85 + Math.min(25, (d.resets || 0)) * 0.70;

  let wpEff = getEffectiveDivineWP();
  if (hasDivineSecret('dsec_royal_benefactor')) wpEff *= 1.15;
  if (hasDivineSecret('dsec_ascetic_demigod')) wpEff *= 1.15;
  const wpExp = (d.trialsCompleted && d.trialsCompleted.trial_2) ? 2.0 : 1.0;
  multLog += Math.log10(1 + wpEff) * wpExp;

  // Mortal carryover (disabled in Trial I — Hollow Vessel)
  if (!inTrial1) {
    const lifeAE = Math.max(1, (state.stats && state.stats.lifetimeAE) || 1);
    multLog += Math.log10(1 + lifeAE) * 0.45 + getForgedRegaliaCount() * 0.35;
    multLog += getSecretsUnlockedCount() * 0.06 * secAmp;
  }

  // Trial III permanent x1e15 surge
  if (d.trialsCompleted && d.trialsCompleted.trial_3) multLog += 15.0;

  // Global Divine Secret perks (amplified by Echoes of the Mortal Realm)
  if (hasDivineSecret('dsec_no_shortcuts')) multLog += 0.35 * secAmp;
  if (hasDivineSecret('dsec_empty_grimoire')) multLog += 0.30 * secAmp;
  if (hasDivineSecret('dsec_even_constellation')) multLog += 0.35 * secAmp;
  if (hasDivineSecret('dsec_speed_of_light') && d.runElapsedSec <= 300) multLog += 0.50 * secAmp;
  if (hasDivineSecret('dsec_centurion_power')) multLog += Math.floor(wpEff / 100) * 0.25 * secAmp;
  if (hasDivineSecret('dsec_edge_infinity')) multLog += 1.20 * secAmp;

  // Star-Seed Catalyst (post-Trial IV surge to 1.00e308)
  const starSeedRank = (d.gpUpgrades && d.gpUpgrades.gp_star_seed) || 0;
  if (starSeedRank > 0 && d.trialsCompleted && d.trialsCompleted.trial_4) {
    const starPower = Math.log10(1 + (d.lifetimeGP || 0)) * Math.log10(1 + wpEff);
    const tmMult = hasDivineSecret('dsec_trialmaster') ? 1.15 : 1.0;
    multLog += starSeedRank * starPower * 0.95 * tmMult;
  }

  let totalLog = baseLog + multLog - 1.4;

  // Global Exponent
  let exp = 1.0;
  if (d.trialsCompleted && d.trialsCompleted.trial_1) exp += 0.08;
  exp += ((d.gpUpgrades && d.gpUpgrades.gp_tier2_nexus) || 0) * 0.022;
  if (d.activeTrial === 'trial_3') exp *= 0.70;
  if (d.activeTrial === 'trial_4') exp *= 0.75;

  if (totalLog > 0) totalLog *= exp;
  return clampLogEnergy(totalLog);
}

function getRawPendingGP() {
  if (!state.divine || !state.divine.unlocked) return 0;
  const peak = state.divine.peakLogEnergy || 0;
  if (peak < 12) return 0;
  const gpExp = 2.0 + (hasDivineSecret('dsec_grimoire_overlord') ? 0.20 : 0);
  let gpMult = 1.0 + ((state.divine.gpUpgrades && state.divine.gpUpgrades.gp_tier2_nexus) || 0) * 0.16;
  const secAmp = getSecretAmplification();
  if (hasDivineSecret('dsec_first_spark')) gpMult *= (1 + 0.12 * secAmp);
  if (hasDivineSecret('dsec_hoarder_ink')) gpMult *= (1 + 0.12 * secAmp);
  return Math.floor(Math.pow(peak - 10, gpExp) * gpMult);
}

function getPendingGP() {
  const raw = getRawPendingGP();
  const claimed = (state.divine && state.divine.claimedRunGP) || 0;
  return Math.max(0, raw - claimed);
}

function getGrimoireUpgradeCost(upg) {
  const r = (state.divine && state.divine.gpUpgrades && state.divine.gpUpgrades[upg.id]) || 0;
  return Math.floor(upg.baseCost * Math.pow(upg.costMult, r));
}

function isGrimoireUpgradeUnlocked(upg) {
  if (!state.divine || !state.divine.unlocked) return false;
  if (!upg.reqTrial) return true;
  return !!(state.divine.trialsCompleted && state.divine.trialsCompleted[upg.reqTrial]);
}

function getGrimoireUpgradeMaxRank(upg) {
  if (upg.id === 'gp_echoes') {
    return (state.divine && state.divine.trialsCompleted && state.divine.trialsCompleted.trial_3) ? 60 : 27;
  }
  return upg.maxRank;
}

function buyGrimoireUpgrade(id) {
  if (DEMO_MODE) return false;
  if (!state.divine || !state.divine.unlocked) return false;
  const upg = GRIMOIRE_UPGRADES_DATA.find(u => u.id === id);
  if (!upg || !isGrimoireUpgradeUnlocked(upg)) return false;
  const r = state.divine.gpUpgrades[id] || 0;
  if (r >= getGrimoireUpgradeMaxRank(upg)) return false;
  const cost = getGrimoireUpgradeCost(upg);
  if (state.divine.gp < cost) return false;
  state.divine.gp -= cost;
  state.divine.gpUpgrades[id] = r + 1;
  if (id === 'gp_cosmic' && state.divine.activeTrial === 'trial_1') {
    state.divine.trialRunCosmicBought = true;
  }
  checkDivineSecrets(true);
  updateUI();
  return true;
}

function resetDivineRunFields() {
  const d = state.divine;
  d.logEnergy = 0;
  d.peakLogEnergy = 0;
  d.runElapsedSec = 0;
  d.claimedRunGP = 0;
  d.trialRunCosmicBought = false;
  DIVINE_STATIONS_DATA.forEach(s => { d.stations[s.id] = 0; });
}

function performGrimoireReset() {
  if (DEMO_MODE) return false;
  if (!state.divine || !state.divine.unlocked) return false;
  const gain = getPendingGP();
  if (gain <= 0) return false;
  const hadCore = (state.divine.stations.primordial_core || 0) > 0;
  state.divine.gp += gain;
  state.divine.lifetimeGP += gain;
  state.divine.resets += 1;
  if (state.divine.resets === 1 && !hadCore) {
    unlockDivineSecret('dsec_first_spark', true);
  }
  if (state.divine.activeTrial) {
    state.divine.activeTrial = null;
    state.divine.trialAbandons += 1;
  }
  resetDivineRunFields();
  checkDivineSecrets(true);
  checkJournal(true);
  updateUI();
  showToast('Grimoire Burned! Gained +' + formatNum(gain) + ' Grimoire Power.');
  return true;
}

function isTrialUnlocked(trial) {
  if (!state.divine || !state.divine.unlocked) return false;
  if (!trial.reqTrial) return true;
  return !!(state.divine.trialsCompleted && state.divine.trialsCompleted[trial.reqTrial]);
}

function startCelestialTrial(trialId) {
  if (DEMO_MODE) return false;
  if (!state.divine || !state.divine.unlocked) return false;
  const tr = CELESTIAL_TRIALS_DATA.find(t => t.id === trialId);
  if (!tr || !isTrialUnlocked(tr)) return false;
  if (state.divine.activeTrial === trialId) return false;
  if (state.divine.activeTrial) state.divine.trialAbandons += 1;
  // Claim any pending GP before entering Trial so player doesn't lose progress
  const pGP = getPendingGP();
  if (pGP > 0) {
    state.divine.gp += pGP;
    state.divine.lifetimeGP += pGP;
  }
  resetDivineRunFields();
  state.divine.activeTrial = trialId;
  applyUnfolding();
  updateUI();
  showToast('Entered ' + tr.name + '!');
  return true;
}

function abandonCelestialTrial() {
  if (!state.divine || !state.divine.activeTrial) return false;
  state.divine.activeTrial = null;
  state.divine.trialAbandons += 1;
  resetDivineRunFields();
  applyUnfolding();
  updateUI();
  showToast('Exited Celestial Trial.');
  return true;
}

function checkTrialCompletion() {
  if (!state.divine || !state.divine.activeTrial) return false;
  const tr = CELESTIAL_TRIALS_DATA.find(t => t.id === state.divine.activeTrial);
  if (!tr) return false;
  if (state.divine.logEnergy < tr.goalLog) return false;

  // Trial Completed!
  const tid = tr.id;
  state.divine.trialsCompleted[tid] = true;
  if (tid === 'trial_1' && !state.divine.trialRunCosmicBought) {
    unlockDivineSecret('dsec_no_shortcuts', true);
  }
  if (tid === 'trial_2') {
    const maxSt = Math.max.apply(null, DIVINE_STATIONS_DATA.map(s => state.divine.stations[s.id] || 0));
    if (maxSt <= 15) unlockDivineSecret('dsec_ascetic_demigod', true);
  }
  if (tid === 'trial_3' && (state.divine.stations.chrono_crucible || 0) >= 50) {
    unlockDivineSecret('dsec_fractured_survivor', true);
  }
  if (getTrialsCompletedCount() >= 4 && (state.divine.trialAbandons || 0) < 3) {
    unlockDivineSecret('dsec_trialmaster', true);
  }
  state.divine.activeTrial = null;
  // Claim pending GP on victory
  const pGP = getPendingGP();
  if (pGP > 0) {
    state.divine.gp += pGP;
    state.divine.lifetimeGP += pGP;
    state.divine.claimedRunGP = getRawPendingGP();
  }
  checkDivineSecrets(true);
  checkJournal(true);
  applyUnfolding();
  showToast('Completed ' + tr.name + '! Reward unlocked permanently.');
  return true;
}

function checkDivineSecrets(announce) {
  if (!state.divine || !state.divine.unlocked) return;
  const d = state.divine;
  const st = d.stations || {};

  // Singularity: 1e15 owning only Spark Conduits
  if (!hasDivineSecret('dsec_singularity') && d.logEnergy >= 15 && (st.spark_conduit || 0) > 0) {
    const others = DIVINE_STATIONS_DATA.slice(1).reduce((a, s) => a + (st[s.id] || 0), 0);
    if (others === 0) unlockDivineSecret('dsec_singularity', announce);
  }
  // Twin Suns: exact same rank of Solar Forge & Void Siphon >= 25
  if (!hasDivineSecret('dsec_twin_suns') && (st.solar_forge || 0) >= 25 && st.solar_forge === st.void_siphon) {
    unlockDivineSecret('dsec_twin_suns', announce);
  }
  // Empty Grimoire: 1e20 with 0 unspent GP
  if (!hasDivineSecret('dsec_empty_grimoire') && d.logEnergy >= 20 && d.gp === 0 && d.lifetimeGP > 0) {
    unlockDivineSecret('dsec_empty_grimoire', announce);
  }
  // Hoarder of Ink: 1,000+ unspent GP
  if (!hasDivineSecret('dsec_hoarder_ink') && d.gp >= 1000) {
    unlockDivineSecret('dsec_hoarder_ink', announce);
  }
  // Even Constellation: >= 10 of all 8 stations at exact same count
  if (!hasDivineSecret('dsec_even_constellation')) {
    const c0 = st[DIVINE_STATIONS_DATA[0].id] || 0;
    if (c0 >= 10 && DIVINE_STATIONS_DATA.every(s => (st[s.id] || 0) === c0)) {
      unlockDivineSecret('dsec_even_constellation', announce);
    }
  }
  // Speed of Light: 1e40 within 5 min (300s) of Grimoire Reset
  if (!hasDivineSecret('dsec_speed_of_light') && d.resets >= 1 && d.logEnergy >= 40 && d.runElapsedSec <= 300) {
    unlockDivineSecret('dsec_speed_of_light', announce);
  }
  // Quiet Cosmos: 10 min (600s) with Divine Auto paused
  if (!hasDivineSecret('dsec_quiet_cosmos') && d.quietCosmosSec >= 600) {
    unlockDivineSecret('dsec_quiet_cosmos', announce);
  }
  // Void Walker: 100 Void Siphons before buying a Primordial Core
  if (!hasDivineSecret('dsec_void_walker') && (st.void_siphon || 0) >= 100 && (st.primordial_core || 0) === 0) {
    unlockDivineSecret('dsec_void_walker', announce);
  }
  // Centurion of Power: 500+ total WP in Divine Plane
  if (!hasDivineSecret('dsec_centurion_power') && getDivineWizardPower() >= 500) {
    unlockDivineSecret('dsec_centurion_power', announce);
  }
  // Grimoire Overlord: 15+ Grimoire Resets
  if (!hasDivineSecret('dsec_grimoire_overlord') && d.resets >= 15) {
    unlockDivineSecret('dsec_grimoire_overlord', announce);
  }
  // Edge of Infinity: 1e250 Divine Energy
  if (!hasDivineSecret('dsec_edge_infinity') && d.logEnergy >= 250) {
    unlockDivineSecret('dsec_edge_infinity', announce);
  }
  // Full Pantheon: 15/20 Divine Secrets
  if (!hasDivineSecret('dsec_full_pantheon') && getDivineSecretsUnlockedCount() >= 15) {
    unlockDivineSecret('dsec_full_pantheon', announce);
  }
  // Architect of Laws: Ignite the First Star
  if (!hasDivineSecret('dsec_architect_laws') && d.starIgnited) {
    unlockDivineSecret('dsec_architect_laws', announce);
  }
}

function divineTick(dt) {
  if (!state.divine || !state.divine.unlocked || dt <= 0) return;
  const d = state.divine;
  d.runElapsedSec = (d.runElapsedSec || 0) + dt;
  const logRate = getDivineLogEnergyPerSec();
  if (logRate > LOG_ZERO + 1) {
    const gainedLog = clampLogEnergy(logRate + Math.log10(dt));
    const targetLog = clampLogEnergy(logAdd(d.logEnergy, gainedLog));
    // Smooth cosmic charge rate: caps instant jump to <= 0.0022 log10/sec (~8 log10/hour) above 1e10
    // so climbing 1e10 -> 1e308 across 4 Trials is a rich ~60h Active / ~300h Casual journey!
    if (d.logEnergy >= 10) {
      const excess = Math.max(0, targetLog - d.logEnergy);
      const recoveryBoost = d.logEnergy < (d.bestLogEnergyEver || 0) ? 3.5 : 1.0;
      const maxStep = 0.0038 * recoveryBoost * (1 + Math.min(2.0, excess * 0.025)) * dt;
      d.logEnergy = clampLogEnergy(Math.min(targetLog, d.logEnergy + maxStep));
    } else {
      d.logEnergy = targetLog;
    }
    if (d.logEnergy > d.peakLogEnergy) d.peakLogEnergy = d.logEnergy;
    if (d.logEnergy > d.bestLogEnergyEver) d.bestLogEnergyEver = d.logEnergy;
    if (d.autoPaused && (d.gpUpgrades.gp_auto_stations > 0 || d.gpUpgrades.gp_auto_gp > 0)) {
      d.quietCosmosSec = (d.quietCosmosSec || 0) + dt;
    } else {
      d.quietCosmosSec = 0;
    }
  }
  checkTrialCompletion();
}

function runDivineAutomation() {
  if (!state.divine || !state.divine.unlocked || state.divine.autoPaused) return;
  const d = state.divine;
  if (d.gpUpgrades.gp_auto_stations > 0) {
    for (let i = DIVINE_STATIONS_DATA.length - 1; i >= 0; i--) {
      const s = DIVINE_STATIONS_DATA[i];
      if (!isDivineStationUnlocked(s)) continue;
      const cap = getDivineStationCap();
      if ((d.stations[s.id] || 0) >= cap) continue;
      if (d.logEnergy >= getDivineStationLogCost(s, 0)) {
        buyDivineStation(s.id, 'max');
      }
    }
  }
  if (d.gpUpgrades.gp_auto_gp > 0 && !d.activeTrial) {
    const pGP = getPendingGP();
    if (pGP > 0) {
      d.gp += pGP;
      d.lifetimeGP += pGP;
      d.claimedRunGP = getRawPendingGP();
      checkDivineSecrets(true);
    }
  }
}

function togglePauseDivineAuto() {
  if (!state.divine || !state.divine.unlocked) return;
  state.divine.autoPaused = !state.divine.autoPaused;
  if (!state.divine.autoPaused) state.divine.quietCosmosSec = 0;
  updateUI();
}

// ---------- Point-of-No-Return & First Star Victory ----------
function openPonrModal() {
  if (DEMO_MODE) return false;
  if (!state.masterwork || !state.masterwork.demigodAscended || isMortalLocked()) return false;
  setText('disp-ponr-secrets', getSecretsUnlockedCount() + ' / ' + SECRET_DISCOVERIES_DATA.length);
  setText('disp-ponr-contracts', getContractsCompletedCount() + ' / ' + CONTRACTS_DATA.length);
  setText('disp-ponr-wp', formatNum(getWizardPower()) + ' WP');
  setHidden(document.getElementById('ponr-modal'), false);
  return true;
}

function closePonrModal() {
  setHidden(document.getElementById('ponr-modal'), true);
}

function enterDivinePlane() {
  if (DEMO_MODE) return false;
  if (!state.masterwork || !state.masterwork.demigodAscended) return false;
  if (state.divine.unlocked) return false;
  state.divine.carriedWp = getWizardPower();
  state.divine.unlocked = true;
  state.divine.logEnergy = 0;
  state.divine.peakLogEnergy = 0;
  state.divine.bestLogEnergyEver = 0;
  state.unlocked.codex = true;
  if (getSecretsUnlockedCount() >= 12) unlockDivineSecret('dsec_echoes_wool', true);
  if (getContractsCompletedCount() >= CONTRACTS_DATA.length) unlockDivineSecret('dsec_royal_benefactor', true);
  closePonrModal();
  checkJournal(true);
  applyUnfolding();
  switchTab('tab-conduits');
  saveGame();
  updateUI();
  showToast('Ascended to the Divine Plane! Mortal workshop locked; ' + state.divine.carriedWp + ' WP carried over.');
  return true;
}

function igniteFirstStar() {
  if (!state.divine || !state.divine.unlocked) return false;
  if (!(state.divine.trialsCompleted && state.divine.trialsCompleted.trial_4)) return false;
  if (state.divine.logEnergy < LOG_STAR_GOAL) return false;
  state.divine.starIgnited = true;
  unlockDivineSecret('dsec_architect_laws', false);
  checkJournal(true);
  saveGame();

  const hrs = ((state.stats && state.stats.totalPlaySec) || 0) / 3600;
  setText('disp-vic-time', hrs.toFixed(1) + 'h');
  setText('disp-vic-resets', String(state.divine.resets || 0));
  setText('disp-vic-msecrets', getSecretsUnlockedCount() + ' / ' + SECRET_DISCOVERIES_DATA.length);
  setText('disp-vic-dsecrets', getDivineSecretsUnlockedCount() + ' / ' + DIVINE_SECRETS_DATA.length);
  setText('disp-vic-contracts', getContractsCompletedCount() + ' / ' + CONTRACTS_DATA.length);
  setText('disp-vic-wp', formatNum(getDivineWizardPower()) + ' WP');
  setHidden(document.getElementById('victory-modal'), false);
  updateUI();
  return true;
}

function continueEndlessStarforge() {
  if (state.divine) state.divine.endlessMode = true;
  setHidden(document.getElementById('victory-modal'), true);
  saveGame();
  showToast('Entered Endless Starforge mode!');
}

function startFreshRunFromVictory() {
  localStorage.removeItem(SAVE_KEY);
  state = defaultState();
  setHidden(document.getElementById('victory-modal'), true);
  applyUnfolding();
  switchTab('tab-workshop');
  updateUI();
  showToast('Started a fresh Arcane Workshop v1.0 run!');
}

// ---------- Divine Plane DOM Init & Update ----------
function initDivineDOM() {
  const btnOpenPonr = document.getElementById('btn-open-ponr');
  if (btnOpenPonr) btnOpenPonr.addEventListener('click', openPonrModal);
  const btnPonrStay = document.getElementById('btn-ponr-stay');
  if (btnPonrStay) btnPonrStay.addEventListener('click', closePonrModal);
  const btnPonrAscend = document.getElementById('btn-ponr-ascend');
  if (btnPonrAscend) btnPonrAscend.addEventListener('click', enterDivinePlane);

  const btnGrimoire = document.getElementById('btn-prestige-grimoire');
  if (btnGrimoire) btnGrimoire.addEventListener('click', performGrimoireReset);
  const btnAbandonTrial = document.getElementById('btn-abandon-trial');
  if (btnAbandonTrial) btnAbandonTrial.addEventListener('click', abandonCelestialTrial);
  const btnIgnite = document.getElementById('btn-ignite-star');
  if (btnIgnite) btnIgnite.addEventListener('click', igniteFirstStar);

  const btnVicEndless = document.getElementById('btn-vic-endless');
  if (btnVicEndless) btnVicEndless.addEventListener('click', continueEndlessStarforge);
  const btnVicNew = document.getElementById('btn-vic-newgame');
  if (btnVicNew) btnVicNew.addEventListener('click', startFreshRunFromVictory);

  const btnAttune = document.getElementById('btn-buy-attune');
  if (btnAttune) btnAttune.addEventListener('click', buyDivineAttunement);
  const btnPauseDiv = document.getElementById('btn-pause-divine-auto');
  if (btnPauseDiv) btnPauseDiv.addEventListener('click', togglePauseDivineAuto);
  const btnResumeDiv = document.getElementById('btn-divine-resume-auto');
  if (btnResumeDiv) btnResumeDiv.addEventListener('click', togglePauseDivineAuto);

  document.querySelectorAll('.divine-buy-mode-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      if (state.divine) state.divine.buyMode = btn.dataset.mode;
      updateUI();
    });
  });

  // Save I/O modal buttons
  const btnSaveCopy = document.getElementById('btn-save-io-copy');
  if (btnSaveCopy) btnSaveCopy.addEventListener('click', () => {
    const ta = document.getElementById('save-io-textarea');
    if (ta && navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(ta.value).then(() => showToast('Copied to clipboard!')).catch(() => {});
    }
  });
  const btnSaveApply = document.getElementById('btn-save-io-apply');
  if (btnSaveApply) btnSaveApply.addEventListener('click', () => {
    const ta = document.getElementById('save-io-textarea');
    if (ta && applyImportSaveString(ta.value)) {
      setHidden(document.getElementById('save-io-modal'), true);
    } else {
      showToast('Invalid Base64 save string.');
    }
  });
  const btnSaveClose = document.getElementById('btn-save-io-close');
  if (btnSaveClose) btnSaveClose.addEventListener('click', () => setHidden(document.getElementById('save-io-modal'), true));

  // Build 8 Divine Station cards
  const divStList = document.getElementById('divine-station-list');
  if (divStList) {
    DIVINE_STATIONS_DATA.forEach(st => {
      const card = makeCard(
        st.name, 'cnt-dst-' + st.id, '0',
        st.desc, 'meta-dst-' + st.id, '+0 / sec',
        'btn-dst-' + st.id, 'Buy',
        () => { if (buyDivineStation(st.id) > 0) updateUI(); }
      );
      card.id = 'card-dst-' + st.id;
      divStList.appendChild(card);
    });
  }

  // Build Grimoire Upgrade cards
  const gpList = document.getElementById('grimoire-upgrades-list');
  if (gpList) {
    GRIMOIRE_UPGRADES_DATA.forEach(upg => {
      const card = makeCard(
        upg.name, 'cnt-gp-' + upg.id, '0 / ' + upg.maxRank,
        upg.desc, 'meta-gp-' + upg.id, '',
        'btn-gp-' + upg.id, 'Buy',
        () => buyGrimoireUpgrade(upg.id)
      );
      card.id = 'card-gp-' + upg.id;
      gpList.appendChild(card);
    });
  }

  // Build 4 Celestial Trial cards
  const trList = document.getElementById('trials-list');
  if (trList) {
    CELESTIAL_TRIALS_DATA.forEach(tr => {
      const card = document.createElement('div');
      card.className = 'item-card trial-card';
      card.id = 'card-' + tr.id;
      card.innerHTML =
        '<div class="item-header"><span class="item-title">' + tr.name + '</span><span id="status-' + tr.id + '" class="item-count">Locked</span></div>' +
        '<p class="item-desc">Goal: <strong>' + formatLogNum(tr.goalLog) + ' Divine Energy</strong></p>' +
        '<p class="trial-meta-line"><strong>Constraint:</strong> ' + tr.constraintText + '</p>' +
        '<p class="trial-reward-line"><strong>Reward:</strong> ' + tr.rewardText + '</p>' +
        '<button id="btn-' + tr.id + '" class="btn-primary">Enter Trial</button>';
      trList.appendChild(card);
      const b = card.querySelector ? card.querySelector('#btn-' + tr.id) : null;
      if (b) b.addEventListener('click', () => startCelestialTrial(tr.id));
    });
  }

  // Build 20 Divine Secret cards
  const dsecList = document.getElementById('codex-dsecrets-list');
  if (dsecList) {
    DIVINE_SECRETS_DATA.forEach(sec => {
      const card = document.createElement('div');
      card.className = 'item-card secret-card dsecret-card secret-locked';
      card.id = 'card-' + sec.id;
      card.innerHTML =
        '<div class="item-header"><span id="title-' + sec.id + '" class="item-title">???</span><span id="status-' + sec.id + '" class="item-count">Locked</span></div>' +
        '<p id="desc-' + sec.id + '" class="item-desc">' + sec.riddle + '</p>' +
        '<p id="lore-' + sec.id + '" class="item-meta unfold-hidden">' + sec.lore + '</p>';
      dsecList.appendChild(card);
    });
  }
}

function updateDivineUI() {
  setText('disp-settings-dsecrets', getDivineSecretsUnlockedCount() + ' / ' + DIVINE_SECRETS_DATA.length);
  setText('disp-settings-offline', Math.round(getOfflineEfficiency() * 100) + '%');
  setText('disp-sub-journal-count', getJournalUnlockedCount() + '/' + STORY_JOURNAL_DATA.length);
  setText('disp-journal-progress', getJournalUnlockedCount() + ' / ' + STORY_JOURNAL_DATA.length);
  setText('disp-settings-journal', getJournalUnlockedCount() + ' / ' + STORY_JOURNAL_DATA.length);

  if (!state.divine || !state.divine.unlocked) return;
  const d = state.divine;
  const logRate = getDivineLogEnergyPerSec();
  const totalWp = getDivineWizardPower();
  const effWp = getEffectiveDivineWP();

  setText('disp-divine-energy', formatLogNum(d.logEnergy));
  setText('disp-divine-rate', '+' + formatLogNum(logRate) + ' / sec');
  setText('disp-gp', formatNum(d.gp));
  setText('disp-gp-bonus', 'Resets: ' + d.resets + ' · Trials: ' + getTrialsCompletedCount() + '/4');
  setText('disp-divine-wp', formatNum(effWp));
  setText('disp-divine-wp-mult', d.activeTrial === 'trial_4' ? 'Halved in Trial IV' : ('Total: ' + formatNum(totalWp) + ' WP'));

  const pct = Math.max(0, Math.min(100, (Math.max(0, d.logEnergy) / LOG_STAR_GOAL) * 100));
  setText('disp-star-pct', pct.toFixed(1) + '%');
  const bar = document.getElementById('bar-star-progress');
  if (bar) bar.style.width = pct.toFixed(2) + '%';

  // Grimoire Reset card
  const pGP = getPendingGP();
  setText('disp-grimoire-gain', formatNum(pGP));
  const btnGrim = document.getElementById('btn-prestige-grimoire');
  if (btnGrim) btnGrim.disabled = pGP <= 0;

  // Active Trial banner
  if (d.activeTrial) {
    const tr = CELESTIAL_TRIALS_DATA.find(t => t.id === d.activeTrial);
    if (tr) {
      setText('disp-active-trial-name', tr.name);
      setText('disp-active-trial-goal', 'Progress: ' + formatLogNum(d.logEnergy) + ' / ' + formatLogNum(tr.goalLog));
      setText('disp-active-trial-constraint', tr.constraintText);
    }
  }
  setHidden(document.getElementById('active-trial-bar'), !d.activeTrial);
  const starReady = !!(d.trialsCompleted && d.trialsCompleted.trial_4 && d.logEnergy >= LOG_STAR_GOAL);
  setHidden(document.getElementById('ignite-star-card'), !starReady);

  // Attunement card
  const attCost = getDivineAttuneLogCost();
  setText('disp-attune-rank', 'Rank ' + (d.attuneRank || 0));
  setText('disp-attune-total-wp', formatNum(totalWp));
  setText('disp-attune-breakdown', 'Carried ' + d.carriedWp + ' + Attuned ' + ((d.attuneRank || 0) * 5) + ' + Conduits ' + getDivineConduitMilestoneWp());
  const btnAtt = document.getElementById('btn-buy-attune');
  if (btnAtt) {
    btnAtt.textContent = 'Attune (+5 WP) — ' + formatLogNum(attCost) + ' Energy';
    btnAtt.disabled = d.logEnergy < attCost;
  }

  // Buy mode buttons
  document.querySelectorAll('.divine-buy-mode-btn').forEach(b => {
    b.classList.toggle('active', b.dataset.mode === (d.buyMode || '1'));
  });

  // Divine Auto Pause
  const hasDivAuto = d.gpUpgrades.gp_auto_stations > 0 || d.gpUpgrades.gp_auto_gp > 0;
  setHidden(document.getElementById('divine-pause-bar'), !hasDivAuto);
  setHidden(document.getElementById('divine-auto-paused-pill'), !(hasDivAuto && d.autoPaused));
  setText('disp-quiet-timer', formatDurationMMSS(Math.min(600, d.quietCosmosSec || 0)) + ' / 10:00');
  const btnPD = document.getElementById('btn-pause-divine-auto');
  if (btnPD) btnPD.textContent = d.autoPaused ? 'Resume Divine Auto' : 'Pause Divine Auto';

  // 8 Divine Stations
  const cap = getDivineStationCap();
  DIVINE_STATIONS_DATA.forEach(st => {
    const card = document.getElementById('card-dst-' + st.id);
    const unlocked = isDivineStationUnlocked(st);
    if (card) setHidden(card, !unlocked);
    if (!unlocked) return;
    const owned = d.stations[st.id] || 0;
    const nextCost = getDivineStationLogCost(st, 0);
    setText('cnt-dst-' + st.id, isFinite(cap) ? (owned + ' / ' + cap) : String(owned));
    setText('meta-dst-' + st.id, 'Next cost: ' + formatLogNum(nextCost) + ' Energy · WP milestones: +' + Math.floor(owned / 10) * (1 + (d.gpUpgrades.gp_conduit || 0)));
    const btn = document.getElementById('btn-dst-' + st.id);
    if (btn) {
      if (owned >= cap) {
        btn.textContent = 'Capped (' + cap + ')';
        btn.disabled = true;
      } else {
        const cnt = d.buyMode === '1' ? 1 : getDivineStationBulkCount(st, d.buyMode);
        btn.textContent = 'Buy x' + Math.max(1, cnt) + ' (' + formatLogNum(nextCost) + ')';
        btn.disabled = d.logEnergy < nextCost;
      }
    }
  });

  // Grimoire tab stats & upgrades
  const secAmp = getSecretAmplification();
  setText('disp-gp-tab-val', formatNum(d.gp));
  setText('disp-gp-tab-pending', 'Pending: +' + formatNum(pGP) + ' GP');
  setText('disp-gp-secret-amp', secAmp.toFixed(2) + 'x');
  setText('disp-gp-secret-cap', 'Cap: ' + getSecretAmpCap().toFixed(2) + 'x');
  setText('disp-gp-trials-count', getTrialsCompletedCount() + ' / 4');
  setText('disp-gp-resets-count', d.resets + ' Grimoire Resets');

  GRIMOIRE_UPGRADES_DATA.forEach(upg => {
    const r = d.gpUpgrades[upg.id] || 0;
    const maxR = getGrimoireUpgradeMaxRank(upg);
    const unlocked = isGrimoireUpgradeUnlocked(upg);
    const cost = getGrimoireUpgradeCost(upg);
    setText('cnt-gp-' + upg.id, r + ' / ' + maxR);
    const btn = document.getElementById('btn-gp-' + upg.id);
    if (btn) {
      if (!unlocked) {
        btn.textContent = 'Requires ' + (upg.reqTrial === 'trial_1' ? 'Trial I' : upg.reqTrial === 'trial_3' ? 'Trial III' : 'Trial IV');
        btn.disabled = true;
      } else if (r >= maxR) {
        btn.textContent = 'Maxed';
        btn.disabled = true;
      } else {
        btn.textContent = 'Buy (' + formatNum(cost) + ' GP)';
        btn.disabled = d.gp < cost;
      }
    }
  });

  // 4 Celestial Trials
  CELESTIAL_TRIALS_DATA.forEach(tr => {
    const card = document.getElementById('card-' + tr.id);
    const done = !!(d.trialsCompleted && d.trialsCompleted[tr.id]);
    const running = d.activeTrial === tr.id;
    const unlocked = isTrialUnlocked(tr);
    if (card) {
      card.classList.toggle('trial-completed', done);
      card.classList.toggle('trial-running', running);
    }
    setText('status-' + tr.id, running ? 'In Progress' : (done ? 'Completed' : (unlocked ? 'Available' : 'Locked')));
    const btn = document.getElementById('btn-' + tr.id);
    if (btn) {
      if (running) { btn.textContent = 'In Progress...'; btn.disabled = true; }
      else if (done) { btn.textContent = 'Replay Trial'; btn.disabled = false; }
      else if (!unlocked) { btn.textContent = 'Complete Previous Trial'; btn.disabled = true; }
      else { btn.textContent = 'Enter Trial'; btn.disabled = false; }
    }
  });

  // 20 Divine Secrets in Codex
  const dsecCount = getDivineSecretsUnlockedCount();
  setText('disp-sub-dsecrets-count', dsecCount + '/' + DIVINE_SECRETS_DATA.length);
  setText('disp-dsecrets-count', dsecCount + ' / ' + DIVINE_SECRETS_DATA.length);
  setText('disp-secret-amp', secAmp.toFixed(2) + 'x');
  setHidden(document.getElementById('dsecrets-sub-dot'), !hasUnreadDivineSecret());

  DIVINE_SECRETS_DATA.forEach(sec => {
    const found = hasDivineSecret(sec.id);
    const card = document.getElementById('card-' + sec.id);
    if (card) {
      card.classList.toggle('secret-unlocked', found);
      card.classList.toggle('secret-locked', !found);
    }
    setText('title-' + sec.id, found ? sec.name : '???');
    setText('status-' + sec.id, found ? sec.perk : 'Locked');
    setText('desc-' + sec.id, found ? (sec.riddle + ' — Perk: ' + sec.perk) : sec.riddle);
    setHidden(document.getElementById('lore-' + sec.id), !found);
  });
}

initDOM();
loadGame();
checkUnlocks(false);
updateUI();
setInterval(gameTick, 100);
setInterval(runAutomation, 1000);
setInterval(saveGame, 15000);


// =========================================================================
// ARCANE WORKSHOP — 3-DAY WEB DEMO: End-of-Demo modal, DEMO pill, Full Version teasers
// =========================================================================
function hasReachedDemoEnd() {
  return hasCompletedFirstAetherAscension();
}

function getDemoPlayableContractsDone() {
  const c = ensureContractsState();
  return c.completed.filter(id => { const x = getContractById(id); return x && x.tier !== 'late'; }).length;
}

function formatDemoPlaytime(sec) {
  sec = Math.max(0, Math.floor(sec || 0));
  const h = Math.floor(sec / 3600), m = Math.floor((sec % 3600) / 60);
  if (h > 0) return h + 'h ' + m + 'm';
  if (m > 0) return m + 'm ' + (sec % 60) + 's';
  return sec + 's';
}

function updateDemoEndModalContent() {
  const ended = hasReachedDemoEnd();
  setText('demo-end-badge', ended ? '3-DAY WEB DEMO • ACT I COMPLETE' : '3-DAY WEB DEMO • ACT I IN PROGRESS');
  setText('demo-end-title', ended ? 'Act I Complete — End of Demo' : 'Arcane Workshop — 3-Day Web Demo');
  setText('demo-end-intro', ended
    ? 'You distilled your first Aether Essence and finished the demo\u2019s story arc. Keep playing the Demo Sandbox to finish remaining Royal Contracts, Secrets, and Aether upgrades \u2014 or carry your save into the full game.'
    : 'Thanks for playing the demo! Play through all of Act I \u2014 Workshops, Staff, Royal Contracts, Tomes, Research, Spells, and Secrets \u2014 until your 1st Aether Ascension.');
  const st = state.stats || {};
  setText('disp-demo-playtime', formatDemoPlaytime(st.totalPlaySec));
  setText('disp-demo-contracts', getDemoPlayableContractsDone() + ' / ' + CONTRACTS_DATA.filter(cd => cd.tier !== 'late').length);
  setText('disp-demo-secrets', getSecretsUnlockedCount() + ' / ' + SECRET_DISCOVERIES_DATA.length);
  const peak = Math.max((state.demo && state.demo.peakMps) || 0, getTotalMPS() || 0);
  setText('disp-demo-peak-mps', formatNum(peak) + ' / sec');
  const cta = document.getElementById('btn-demo-cta');
  if (cta && cta.setAttribute) cta.setAttribute('href', DEMO_CTA_URL);
}

function openDemoEndModal() {
  updateDemoEndModalContent();
  setHidden(document.getElementById('demo-end-modal'), false);
  return true;
}

function closeDemoEndModal() {
  setHidden(document.getElementById('demo-end-modal'), true);
}

function maybeShowDemoEndAfterAscension() {
  if (!DEMO_MODE) return false;
  if (!state.demo) state.demo = { endSeen: false, peakMps: 0 };
  if (state.demo.endSeen) return false;
  if (((state.stats && state.stats.aeAscensions) || 0) < 1) return false;
  state.demo.endSeen = true;
  saveGame();
  return openDemoEndModal();
}

function initDemoDOM() {
  if (!DEMO_MODE) return;
  if (document.body && document.body.classList) document.body.classList.add('demo-mode');
  const pill = document.getElementById('btn-demo-pill');
  if (pill) pill.addEventListener('click', openDemoEndModal);
  const keep = document.getElementById('btn-demo-keep-playing');
  if (keep) keep.addEventListener('click', closeDemoEndModal);
  const exp = document.getElementById('btn-demo-export');
  if (exp) exp.addEventListener('click', () => { closeDemoEndModal(); exportSave(); });
  const cta = document.getElementById('btn-demo-cta');
  if (cta && cta.setAttribute) cta.setAttribute('href', DEMO_CTA_URL);
  document.querySelectorAll('.demo-teaser-more').forEach(b => b.addEventListener('click', openDemoEndModal));
}

initDemoDOM();
