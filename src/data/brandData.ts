export interface PageMeta {
  id: number;
  code: string;
  title: string;
  section: 'Foundation' | 'Identity' | 'Packaging' | 'Campaign' | 'Finale';
  subtitle: string;
}

export const PORTFOLIO_PAGES: PageMeta[] = [
  { id: 1, code: '01', title: 'ESSÉNORA Cover Page', section: 'Foundation', subtitle: 'Fine Fragrance & Botanical Skincare Monograph' },
  { id: 2, code: '02', title: 'Project Overview & Objectives', section: 'Foundation', subtitle: 'Creative Brief, Scope & Launch Roadmap' },
  { id: 3, code: '03', title: 'Brand Strategy & Positioning', section: 'Foundation', subtitle: 'Market White-Space, Essence Pyramid & Voice' },
  { id: 4, code: '04', title: 'Target Audience & Personas', section: 'Foundation', subtitle: 'Three Core Archetypes & Ritual Mapping' },
  { id: 5, code: '05', title: 'Competitor Research', section: 'Foundation', subtitle: 'Visual Audit Across Luxury Fragrance & Skincare' },
  { id: 6, code: '06', title: 'Logo Design & Variations', section: 'Identity', subtitle: 'Primary Wordmark, Crest Lockups & Misuse Rules' },
  { id: 7, code: '07', title: 'Logo Construction & Monogram', section: 'Identity', subtitle: 'Golden Ratio Blueprint & Interlocking Seal Geometry' },
  { id: 8, code: '08', title: 'Typography System', section: 'Identity', subtitle: 'Cormorant Garamond, Plus Jakarta Sans & IBM Plex Mono' },
  { id: 9, code: '09', title: 'Colour Palette with HEX Codes', section: 'Identity', subtitle: '60-30-10 Allocation, Print Specs & Contrast Matrix' },
  { id: 10, code: '10', title: 'Brand Elements & Iconography', section: 'Identity', subtitle: '1.25px Monoline Botanical Icons & Geometric Patterns' },
  { id: 11, code: '11', title: 'Perfume Packaging Design', section: 'Packaging', subtitle: 'Sculpted Frosted Flacon, Molten Gold Cap & Box Dieline' },
  { id: 12, code: '12', title: 'Skincare Packaging Design', section: 'Packaging', subtitle: 'Frosted Glass Serums & Refillable Moisturizer Jar' },
  { id: 13, code: '13', title: 'Complete Product Collection', section: 'Packaging', subtitle: 'Six Flagship Creations Across Fragrance & Skin' },
  { id: 14, code: '14', title: 'Product Photography & Art Direction', section: 'Campaign', subtitle: 'Travertine Lighting, Silk Drapery & Camera Specs' },
  { id: 15, code: '15', title: 'Advertising Campaign', section: 'Campaign', subtitle: 'Silence in Gold — Print Spreads, OOH & Boutique Lightbox' },
  { id: 16, code: '16', title: 'Social Media Creatives', section: 'Campaign', subtitle: 'Curated 3x3 Feed, Editorial Carousel & 9:16 Stories' },
  { id: 17, code: '17', title: 'Website Landing Page Concept', section: 'Campaign', subtitle: 'Interactive Desktop & Mobile Flagship Storefront' },
  { id: 18, code: '18', title: 'Promotional AI Video', section: 'Campaign', subtitle: 'The Essence of Silence — 30s Kinetic Film & Storyboard' },
  { id: 19, code: '19', title: 'Brand Guidelines', section: 'Finale', subtitle: 'Production Standards, Foil Specs & Editorial Governance' },
  { id: 20, code: '20', title: 'Final Project Showcase & Skills', section: 'Finale', subtitle: 'Complete Brand Ecosystem & Multidisciplinary Craft' },
];

export interface ColorSwatch {
  name: string;
  role: string;
  hex: string;
  rgb: string;
  cmyk: string;
  pantone: string;
  allocation: string;
  textDark: boolean;
}

export const BRAND_COLORS: ColorSwatch[] = [
  {
    name: 'Alabaster Silk',
    role: 'Dominant Canvas (60%)',
    hex: '#FAF7F2',
    rgb: '250, 247, 242',
    cmyk: '0 / 1 / 3 / 2',
    pantone: 'Warm Gray 1 C (35%)',
    allocation: '60%',
    textDark: true,
  },
  {
    name: 'Warm Travertine',
    role: 'Structural Surface (30%)',
    hex: '#E8E0D5',
    rgb: '232, 224, 213',
    cmyk: '6 / 8 / 13 / 0',
    pantone: '7527 U',
    allocation: '20%',
    textDark: true,
  },
  {
    name: 'Obsidian Noir',
    role: 'Primary Ink & Dark Plates',
    hex: '#141210',
    rgb: '20, 18, 16',
    cmyk: '68 / 65 / 67 / 88',
    pantone: 'Black 6 C',
    allocation: '10%',
    textDark: false,
  },
  {
    name: 'Champagne Bronze',
    role: 'Hot-Foil & Primary Accent',
    hex: '#A67C52',
    rgb: '166, 124, 82',
    cmyk: '24 / 42 / 62 / 12',
    pantone: '872 C Metallic',
    allocation: '5%',
    textDark: false,
  },
  {
    name: 'Grasse Verbena',
    role: 'Botanical Apothecary Accent',
    hex: '#4A5D4E',
    rgb: '74, 93, 78',
    cmyk: '64 / 38 / 58 / 28',
    pantone: '5615 U',
    allocation: '3%',
    textDark: false,
  },
  {
    name: 'Smoked Oud',
    role: 'Reserve Edition Accent',
    hex: '#3E272B',
    rgb: '62, 39, 43',
    cmyk: '48 / 72 / 56 / 58',
    pantone: '4975 C',
    allocation: '2%',
    textDark: false,
  },
];

export interface ProductSKU {
  id: string;
  code: string;
  name: string;
  frenchSubtitle: string;
  category: 'Fragrance' | 'Skincare' | 'Discovery';
  volume: string;
  price: string;
  vesselType: 'flacon' | 'flacon-dark' | 'dropper' | 'jar' | 'lotion' | 'coffret';
  notesTop: string;
  notesHeart: string;
  notesBase: string;
  vesselColor: string;
  batchCode: string;
}

export const PRODUCT_COLLECTION: ProductSKU[] = [
  {
    id: 'leau-dor',
    code: 'ESN-01',
    name: 'Eau de Parfum N°01',
    frenchSubtitle: 'Signature Fragrance — Molten Gold Cap',
    category: 'Fragrance',
    volume: '50 ml / 1.7 fl. oz',
    price: '€245',
    vesselType: 'flacon',
    notesTop: 'Calabrian Bergamot, White Saffron',
    notesHeart: 'Grasse Centifolia Rose, Orris Butter',
    notesBase: 'Aged Mysore Sandalwood, Ambroxan',
    vesselColor: '#C89D7C',
    batchCode: 'GR-26-001',
  },
  {
    id: 'nuit-ambre',
    code: 'ESN-02',
    name: 'Amber Night N°02',
    frenchSubtitle: 'Reserve Fragrance — Smoked Oud Edition',
    category: 'Fragrance',
    volume: '50 ml / 1.7 fl. oz',
    price: '€275',
    vesselType: 'flacon-dark',
    notesTop: 'Black Cardamom, Elemi Resin',
    notesHeart: 'Damask Rose, Incense Tears',
    notesBase: 'Smoked Oud, Madagascar Vanilla Bean',
    vesselColor: '#3E272B',
    batchCode: 'GR-26-021',
  },
  {
    id: 'serum-cellulaire',
    code: 'ESN-03',
    name: 'Radiance Serum',
    frenchSubtitle: 'ESSÉNORA Skin — Vitamin C + Peptides',
    category: 'Skincare',
    volume: '30 ml e 1.0 fl oz',
    price: '€165',
    vesselType: 'dropper',
    notesTop: 'Stabilized Vitamin C & Phyto-Peptides',
    notesHeart: 'Cold-Pressed Orange Blossom & Rosehip',
    notesBase: 'Triple-Weight Hyaluronic Matrix',
    vesselColor: '#4A5D4E',
    batchCode: 'LB-26-108',
  },
  {
    id: 'creme-velours',
    code: 'ESN-04',
    name: 'Restorative Moisturizer',
    frenchSubtitle: 'ESSÉNORA Skin — Ceramides + Botanical Extracts',
    category: 'Skincare',
    volume: '50 ml e 1.7 fl oz',
    price: '€180',
    vesselType: 'jar',
    notesTop: 'Centella Asiatica Botanical Extracts',
    notesHeart: 'Ceramide NP + Squalane Lipid Barrier',
    notesBase: 'Wild Camellia Seed Butter',
    vesselColor: '#FAF7F2',
    batchCode: 'LB-26-204',
  },
  {
    id: 'lotion-pure',
    code: 'ESN-05',
    name: 'Hydrating Serum',
    frenchSubtitle: 'ESSÉNORA Skin — Hyaluronic Acid + Niacinamide',
    category: 'Skincare',
    volume: '30 ml e 1.0 fl oz',
    price: '€145',
    vesselType: 'dropper',
    notesTop: 'Multi-Molecular Hyaluronic Acid',
    notesHeart: '5% Niacinamide Barrier Complex',
    notesBase: 'Alpine Edelweiss Hydrosol',
    vesselColor: '#E8E0D5',
    batchCode: 'LB-26-312',
  },
  {
    id: 'coffret-decouverte',
    code: 'ESN-06',
    name: 'Studio Discovery Set',
    frenchSubtitle: 'Collector Box — 5 × 5 ml Vials',
    category: 'Discovery',
    volume: '25 ml / 5 × 0.17 fl. oz',
    price: '€110',
    vesselType: 'coffret',
    notesTop: 'Includes Eau de Parfum N°01 & Amber Night N°02',
    notesHeart: 'White Sandalwood, Verbena & Black Iris',
    notesBase: 'Includes €45 Full-Bottle Credit',
    vesselColor: '#141210',
    batchCode: 'AT-26-009',
  },
];
