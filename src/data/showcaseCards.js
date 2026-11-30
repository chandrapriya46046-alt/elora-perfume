/**
 * ELORA 360° Showcase cards — four sequential checkpoints (0°–90°–180°–270°–360°).
 * Each card occupies exactly one 90° quadrant.
 * No Shop Now CTA — purchase is handled by the Shop section below.
 */
export const SHOWCASE_CARDS = [
  {
    id: 'brand',
    angle: 0,
    exitAngle: 90,
    side: 'left',
    eyebrow: 'Maison ELORA',
    headline: 'A Signature Scent',
    lines: [
      'Warm, luminous, and unmistakably refined.',
      'Opens with sparkling citrus and settles into a soft woody warmth.',
      'Designed to become your personal signature.',
    ],
  },
  {
    id: 'notes',
    angle: 90,
    exitAngle: 180,
    side: 'right',
    eyebrow: 'Fragrance Notes',
    headline: 'Layers That Unfold',
    lines: [
      'Top — Bergamot & Lemon: a bright, fresh arrival.',
      'Heart — Rose & Jasmine: soft, romantic florals.',
      'Base — Sandalwood & Amber: deep, lasting warmth.',
    ],
  },
  {
    id: 'craft',
    angle: 180,
    exitAngle: 270,
    side: 'left',
    eyebrow: 'Concentration',
    headline: 'Extrait de Parfum',
    lines: [
      'The highest fragrance concentration — pure and long-lasting.',
      'Wears intimately close to the skin for 6–16 hours.',
      'A single application carries you through the entire day.',
    ],
  },
  {
    id: 'origin',
    angle: 270,
    exitAngle: 360,
    side: 'right',
    eyebrow: 'The Flacon',
    headline: 'Crafted in Detail',
    lines: [
      'Heavy beveled crystal glass with champagne-gold crown.',
      'Warm amber elixir visible through the crystal walls.',
      'Presented in a luxury gift box — ready to give or keep.',
    ],
  },
];
