export const SHOP_EDITIONS = [
  {
    id: 'elora-50',
    volume: '50 ml',
    flOz: '1.7 fl. oz.',
    name: 'ELORA Extrait de Parfum — Classic',
    price: 2499,
    note: 'Includes velvet travel pouch & discovery vial',
    badge: null,
  },
  {
    id: 'elora-100',
    volume: '100 ml',
    flOz: '3.4 fl. oz.',
    name: 'ELORA Extrait de Parfum — Signature',
    price: 4499,
    note: 'Includes complimentary monogram engraving & gift box',
    badge: 'Most Coveted',
  },
  {
    id: 'elora-coffret',
    volume: '100 ml + 15 ml',
    flOz: 'Collector’s Coffret',
    name: 'ELORA Private Atelier Coffret',
    price: 5999,
    note: 'Full flacon, brass travel atomizer & numbered dossier',
    badge: 'Limited Edition',
  },
];
export const NAV_LINKS = [
  { label: 'Introduction', href: '#introduction' },
  { label: 'Olfactory', href: '#notes' },
  { label: 'Craft', href: '#details' },
  { label: 'Maison', href: '#about' },
];
export const FRAGRANCE_TIERS = [
  {
    id: 'top',
    tier: 'Top Notes',
    subtitle: 'The First Impression',
    evaporation: '0–2 Hours',
    headline: 'A sparkling opening',
    description: 'Fresh citrus notes create a bright first impression.',
    intensity: 85,
    accords: [
      { name: 'Bergamot', origin: 'Italy', character: 'Fresh and sparkling' },
      { name: 'Lemon', origin: 'Sicily', character: 'Bright and crisp' },
    ],
  },
  {
    id: 'middle',
    tier: 'Heart Notes',
    subtitle: 'The Soul',
    evaporation: '2–6 Hours',
    headline: 'A graceful heart',
    description: 'Soft florals create an elegant and balanced fragrance.',
    intensity: 70,
    accords: [
      { name: 'Rose', origin: 'Grasse', character: 'Soft and romantic' },
      { name: 'Jasmine', origin: 'India', character: 'Rich and floral' },
    ],
  },
  {
    id: 'base',
    tier: 'Base Notes',
    subtitle: 'The Lasting Memory',
    evaporation: '6–16 Hours',
    headline: 'A lasting signature',
    description: 'Warm woods and resins leave a memorable finish.',
    intensity: 90,
    accords: [
      { name: 'Sandalwood', origin: 'India', character: 'Warm and creamy' },
      { name: 'Amber', origin: 'Orient', character: 'Deep and warm' },
    ],
  },
];

export const EDITION_PILLARS = [
  { label: 'Fragrance Type', value: 'Extrait de Parfum' },
  { label: 'Collection', value: 'ELORA Signature' },
  { label: 'Craft', value: 'Luxury-inspired fragrance design' },
  { label: 'Presentation', value: 'Premium gift packaging' },
];

export const PRODUCT_SPECS = [
  {
    id: '01',
    metric: 'Extrait',
    label: 'Concentration',
    detail: 'A fragrance collection presented as Extrait de Parfum.',
    accent: 'gold',
  },
  {
    id: '02',
    metric: '50–100 ml',
    label: 'Available Editions',
    detail: 'Choose from different bottle sizes and editions.',
    accent: 'light',
  },
  {
    id: '03',
    metric: 'ELORA',
    label: 'Signature Design',
    detail: 'A refined presentation inspired by modern luxury.',
    accent: 'dark',
  },
];

export const MAISON_PILLARS = [
  {
    index: '01',
    title: 'Our Vision',
    body: 'Creating a distinctive fragrance experience.',
  },
  {
    index: '02',
    title: 'Our Craft',
    body: 'Inspired by thoughtful design and refined details.',
  },
  {
    index: '03',
    title: 'Our Promise',
    body: 'A memorable signature for every occasion.',
  },
];

export const FOOTER_BOUTIQUES = [
  {
    city: 'Online Boutique',
    address: 'ELORA Official Online Store',
  },
];