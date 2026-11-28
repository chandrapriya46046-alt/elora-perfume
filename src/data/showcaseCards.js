/** Verified product data for the 360° floating cards (all sourced from eloraData.js) */
export const SHOWCASE_CARDS = [
  {
    id: 'brand',
    angle: 0,       // appears at 0°
    exitAngle: 65,  // disappears by 65°
    side: 'left',
    eyebrow: 'Maison de Haute Parfumerie',
    headline: 'ELORA',
    lines: [
      'Extrait de Parfum · Edition N° 01',
      'Handcrafted in Grasse, France',
      'Batch N° 014 · Limited Small-Batch',
    ],
  },
  {
    id: 'notes',
    angle: 60,
    exitAngle: 155,
    side: 'right',
    eyebrow: 'Olfactory Architecture',
    headline: 'Fragrance Notes',
    lines: [
      '① Top — Calabrian Bergamot, White Saffron, Pink Peppercorn',
      '② Heart — Damask Rose, Florentine Orris Butter, Night Jasmine',
      '③ Base — Mysore Sandalwood, Smoked Ambergris, Black Vanilla',
    ],
  },
  {
    id: 'ingredients',
    angle: 145,
    exitAngle: 255,
    side: 'left',
    eyebrow: 'Formulation & Ingredients',
    headline: 'Crafted with Restraint',
    lines: [
      '32% Pure Extrait Concentration',
      'Single-harvest botanical absolutes',
      'Organic beet-alcohol base · Phthalate-free',
      'Cruelty-free · Vegan-certified formula',
      'Full INCI list enclosed in Atelier Dossier',
    ],
  },
  {
    id: 'origin',
    angle: 185,
    exitAngle: 265,
    side: 'right',
    eyebrow: 'Provenance & Craft',
    headline: 'Composé à Grasse',
    lines: [
      'Composé & Mis en Flacon à Grasse, France',
      '420g Flint Crystal Flacon — Normandy',
      '90-Day Amphora Maturation · Cold-Filtered',
      'Micro-mist French brass atomizer pump',
    ],
  },
  {
    id: 'pricing',
    angle: 265,
    exitAngle: 361,
    side: 'left',
    eyebrow: 'Private Acquisition',
    headline: 'Select Your Edition',
    lines: [
      '50 ml (1.7 fl. oz.)  —  $245',
      '100 ml Signature (3.4 fl. oz.)  —  $365',
      '100 ml + 15 ml Collector\u2019s Coffret  \u2014  $490',
    ],
    cta: { label: 'Acquire Now', href: '#shop' },
  },
];
