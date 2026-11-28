export const NAV_LINKS = [
  { label: 'Introduction', href: '#introduction' },
  { label: 'Olfactory', href: '#notes' },
  { label: 'Craft', href: '#details' },
  { label: 'Maison', href: '#about' },
  { label: 'Acquire', href: '#shop' },
];

export const FRAGRANCE_TIERS = [
  {
    id: 'top',
    tier: '01 / Top Notes',
    subtitle: 'First Impression · 0–20 Minutes',
    headline: 'Luminous Citrus & Spiced Air',
    description:
      'Cold-pressed Calabrian bergamot opens with crystalline clarity, lifted by crushed pink peppercorn and sunlit white saffron threads.',
    accords: [
      {
        name: 'Calabrian Bergamot',
        origin: 'Reggio Calabria, Italy',
        character: 'Radiant, crisp zest harvested at first frost',
      },
      {
        name: 'White Saffron',
        origin: 'Khorasan Reserve',
        character: 'Velvet mineral warmth with delicate honeyed spice',
      },
      {
        name: 'Pink Peppercorn',
        origin: 'Réunion Island',
        character: 'Effervescent dry sparkle that awakens the skin',
      },
    ],
    intensity: 76,
    evaporation: 'Volatile Head Accord',
  },
  {
    tier: '02 / Middle Notes',
    id: 'middle',
    subtitle: 'The Heart · 20 Minutes – 4 Hours',
    headline: 'Velvet Flora & Orris Silk',
    description:
      'At its core, hand-picked Damask rose unfolds into rare three-year aged Florentine orris butter and nocturnal jasmine petals.',
    accords: [
      {
        name: 'Damask Rose',
        origin: 'Isparta & Grasse',
        character: 'Dewy crimson petal depth without sweetness',
      },
      {
        name: 'Florentine Orris Butter',
        origin: 'Tuscany, 36-Month Aged',
        character: 'Powdery cashmere-suede elegance and tactile softness',
      },
      {
        name: 'Night-Blooming Jasmine',
        origin: 'Grasse Grandiflorum',
        character: 'Intoxicating golden nectar harvested before dawn',
      },
    ],
    intensity: 88,
    evaporation: 'Architectural Heart',
  },
  {
    id: 'base',
    tier: '03 / Base Notes',
    subtitle: 'The Sillage · 4 – 16+ Hours',
    headline: 'Resinous Amber & Sacred Wood',
    description:
      'An unforgettable trail anchored by aged Mysore sandalwood, toasted Madagascar vanilla pod, and glowing mineral ambergris.',
    accords: [
      {
        name: 'Aged Mysore Sandalwood',
        origin: 'Ethical Heritage Reserve',
        character: 'Creamy, meditative wood that melts into skin chemistry',
      },
      {
        name: 'Smoked Ambergris Accord',
        origin: 'Maison Private Formula',
        character: 'Salty skin-warm radiance with oceanic depth',
      },
      {
        name: 'Black Vanilla Bean',
        origin: 'Sava, Madagascar',
        character: 'Dark, unsweetened cured pod with balsamic richness',
      },
    ],
    intensity: 96,
    evaporation: 'Enduring Extrait Trail',
  },
];

export const PRODUCT_SPECS = [
  {
    id: 'concentration',
    metric: '32%',
    label: 'Extrait Concentration',
    detail: 'Pure perfume oil macerated for twelve weeks for extraordinary skin-close longevity.',
    accent: 'dark',
  },
  {
    id: 'flacon',
    metric: '420g',
    label: 'Hand-Polished Flacon',
    detail: 'Architectural heavyweight flint crystal beveled by master glassmakers in Normandy.',
    accent: 'gold',
  },
  {
    id: 'cap',
    metric: '24K',
    label: 'Champagne Brass Cap',
    detail: 'Precision-milled solid metal crown with soft-close magnetic alignment.',
    accent: 'dark',
  },
  {
    id: 'maceration',
    metric: '90 Days',
    label: 'Amphora Maturation',
    detail: 'Slow resting period in temperature-controlled darkness before cold filtration.',
    accent: 'beige',
  },
];

export const EDITION_PILLARS = [
  { label: 'Origin', value: 'Composé & Mise en Flacon à Grasse, France' },
  { label: 'Atomizer', value: 'Micro-mist invisible French brass pump for weightless dispersion' },
  { label: 'Batching', value: 'Individually numbered small-batch editions · Batch N° 014' },
  { label: 'Formulation', value: 'Phthalate-free, cruelty-free, organic beet-alcohol base' },
];

export const MAISON_PILLARS = [
  {
    index: 'I',
    title: 'Raw Botanical Alchemy',
    body: 'We source single-harvest absolutes rather than standardized isolates, allowing every vintage of ELORA to breathe with natural nuance.',
  },
  {
    index: 'II',
    title: 'Architecture of Restraint',
    body: 'Inspired by minimalist sculpture, our flacon removes visual noise—leaving only dense obsidian shadow, warm champagne light, and tactile weight.',
  },
  {
    index: 'III',
    title: 'Designed for Intimacy',
    body: 'Rather than projecting across a room, ELORA creates a magnetic aura within arm’s reach—an unmistakable signature remembered long after departure.',
  },
];

export const SHOP_EDITIONS = [
  {
    id: 'elora-50',
    volume: '50 ml',
    flOz: '1.7 fl. oz.',
    name: 'ELORA Extrait de Parfum — Classic',
    price: 245,
    note: 'Includes velvet travel pouch & discovery vial',
    badge: null,
  },
  {
    id: 'elora-100',
    volume: '100 ml',
    flOz: '3.4 fl. oz.',
    name: 'ELORA Extrait de Parfum — Signature',
    price: 365,
    note: 'Includes complimentary monogram engraving & gift box',
    badge: 'Most Coveted',
  },
  {
    id: 'elora-coffret',
    volume: '100 ml + 15 ml',
    flOz: 'Collector’s Coffret',
    name: 'ELORA Private Atelier Coffret',
    price: 490,
    note: 'Full flacon, brass travel atomizer & numbered dossier',
    badge: 'Limited Edition',
  },
];

export const FOOTER_BOUTIQUES = [
  { city: 'Paris', address: '24 Rue Saint-Honoré, 75001' },
  { city: 'Milan', address: 'Via Brera 18, 20121' },
  { city: 'New York', address: '112 Mercer Street, SoHo' },
  { city: 'Tokyo', address: 'Minami-Aoyama 5-Chome' },
];
