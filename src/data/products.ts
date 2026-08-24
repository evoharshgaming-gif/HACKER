export type ModelKind =
  | 'ballpen' | 'gelpen' | 'fountain' | 'pencil' | 'notebook' | 'diary'
  | 'marker' | 'highlighter' | 'calculator' | 'eraser' | 'sharpener'
  | 'ruler' | 'pencilbox' | 'stapler' | 'drawingbook' | 'geometry' | 'giftset';

export type CategoryId = 'writing' | 'school' | 'art' | 'office' | 'premium';

export interface Category {
  id: CategoryId;
  label: string;
  tagline: string;
  items: string[];
}

export const CATEGORIES: Category[] = [
  {
    id: 'writing',
    label: 'Writing',
    tagline: 'Pens that glide, ideas that flow',
    items: ['Ball Pens', 'Gel Pens', 'Fountain Pens', 'Roller Pens', 'Mechanical Pencils'],
  },
  {
    id: 'school',
    label: 'School & Study',
    tagline: 'Built for every classroom',
    items: ['Notebooks', 'Registers', 'Geometry Boxes', 'Pencil Boxes', 'School Supplies'],
  },
  {
    id: 'art',
    label: 'Art & Creativity',
    tagline: 'Colour outside every line',
    items: ['Sketch Pens', 'Highlighters', 'Colour Pencils', 'Markers', 'Drawing Books'],
  },
  {
    id: 'office',
    label: 'Office',
    tagline: 'Desk essentials, elevated',
    items: ['Files', 'Folders', 'Staplers', 'Calculators', 'Sticky Notes'],
  },
  {
    id: 'premium',
    label: 'Premium',
    tagline: 'For moments that matter',
    items: ['Premium Pens', 'Diaries', 'Journals', 'Gift Sets'],
  },
];

export interface ProductReview {
  name: string;
  rating: number;
  date: string;
  text: string;
}

export interface Product {
  id: string;
  name: string;
  brand: string;
  category: CategoryId;
  subcategory: string;
  price: number;
  mrp?: number;
  rating: number;
  reviewCount: number;
  description: string;
  specs: { label: string; value: string }[];
  colors: { name: string; hex: string }[];
  image: string;
  model: ModelKind;
  keywords: string[];
  featured?: boolean;
  badge?: string;
  reviews: ProductReview[];
}

export const PRODUCTS: Product[] = [
  {
    id: 'reynolds-tri-grip-blue',
    name: 'Tri-Grip Ball Pen · Pack of 5',
    brand: 'Reynolds',
    category: 'writing',
    subcategory: 'Ball Pens',
    price: 99,
    mrp: 125,
    rating: 4.6,
    reviewCount: 2314,
    description:
      'The everyday workhorse. A featherlight ball pen with a triangular comfort grip and ultra-smooth 0.7mm tip that glides across notebooks without smudging. Ideal for long lectures, office notes and exam halls.',
    specs: [
      { label: 'Tip size', value: '0.7 mm' },
      { label: 'Ink colour', value: 'Blue' },
      { label: 'Pack', value: '5 pens' },
      { label: 'Grip', value: 'Triangular rubberised' },
    ],
    colors: [
      { name: 'Blue', hex: '#1d4ed8' },
      { name: 'Black', hex: '#1c1913' },
      { name: 'Red', hex: '#dc2626' },
    ],
    image: '/products/ballpen-blue.jpg',
    model: 'ballpen',
    keywords: ['blue pen', 'ball pen', 'exam pen', 'smooth writing', 'reynolds', 'office pen'],
    featured: true,
    badge: 'Bestseller',
    reviews: [
      { name: 'Ananya S.', rating: 5, date: 'Aug 2026', text: 'Writes smoothly till the last drop. Our whole office orders these in bulk now.' },
      { name: 'Rohit M.', rating: 4, date: 'Jul 2026', text: 'Great grip for long writing sessions. Cap could be tighter, but excellent value.' },
    ],
  },
  {
    id: 'cello-gelpop-set',
    name: 'Gel Pop Pens · Set of 6',
    brand: 'Cello',
    category: 'writing',
    subcategory: 'Gel Pens',
    price: 180,
    mrp: 240,
    rating: 4.5,
    reviewCount: 1187,
    description:
      'Six vibrant gel pens with buttery-smooth ink flow and quick-dry formula. Waterproof, fade-resistant ink in candy colours that make notes, journals and doodles come alive.',
    specs: [
      { label: 'Tip size', value: '0.5 mm' },
      { label: 'Ink', value: 'Quick-dry gel' },
      { label: 'Pack', value: '6 colours' },
      { label: 'Body', value: 'Translucent barrel' },
    ],
    colors: [
      { name: 'Assorted', hex: '#e25822' },
      { name: 'Blue', hex: '#1d4ed8' },
    ],
    image: '/products/gelpens-set.jpg',
    model: 'gelpen',
    keywords: ['gel pen', 'colour pens', 'cello', 'journaling', 'smooth gel'],
    badge: 'New',
    reviews: [
      { name: 'Priya K.', rating: 5, date: 'Aug 2026', text: 'The colours are gorgeous and they never skip. My journal looks ten times better.' },
    ],
  },
  {
    id: 'flair-executive-fountain',
    name: 'Executive Fountain Pen',
    brand: 'Flair',
    category: 'premium',
    subcategory: 'Premium Pens',
    price: 649,
    mrp: 899,
    rating: 4.8,
    reviewCount: 486,
    description:
      'A statement piece. Matte-black barrel with gold accents, a precision iridium nib and a converter-filling system. Balanced weight for signatures you will be remembered by.',
    specs: [
      { label: 'Nib', value: 'Medium iridium' },
      { label: 'Fill', value: 'Converter + cartridge' },
      { label: 'Body', value: 'Matte metal, gold trim' },
      { label: 'Box', value: 'Gift-ready hard case' },
    ],
    colors: [
      { name: 'Matte Black', hex: '#1c1913' },
      { name: 'Deep Blue', hex: '#1e3a5f' },
    ],
    image: '/products/fountain-premium.jpg',
    model: 'fountain',
    keywords: ['fountain pen', 'premium pen', 'gift pen', 'flair', 'signature pen', 'gold nib'],
    featured: true,
    badge: 'Premium',
    reviews: [
      { name: 'Vikram D.', rating: 5, date: 'Aug 2026', text: 'Bought it as a gift for my father. The weight, the nib, the box — pure class.' },
      { name: 'Meera J.', rating: 5, date: 'Jun 2026', text: 'Writes like a dream. Zero hard starts even after a week unused.' },
    ],
  },
  {
    id: 'classmate-pulse-a5',
    name: 'Pulse A5 Notebook · 180 Pages',
    brand: 'Classmate',
    category: 'school',
    subcategory: 'Notebooks',
    price: 85,
    mrp: 110,
    rating: 4.7,
    reviewCount: 3542,
    description:
      'India\u2019s favourite notebook. Whiter, smoother 58 GSM paper that resists ink bleed, sturdy wire-o binding that lies flat, and a wipe-clean cover that survives the school bag.',
    specs: [
      { label: 'Size', value: 'A5 (14.8 × 21 cm)' },
      { label: 'Pages', value: '180 ruled' },
      { label: 'Paper', value: '58 GSM elemental chlorine free' },
      { label: 'Binding', value: 'Wire-o spiral' },
    ],
    colors: [
      { name: 'Kraft', hex: '#c9a06b' },
      { name: 'Teal', hex: '#0f766e' },
    ],
    image: '/products/notebook-a5.jpg',
    model: 'notebook',
    keywords: ['notebook', 'classmate', 'school notebook', 'ruled', 'spiral', 'study', 'register'],
    featured: true,
    badge: 'Bestseller',
    reviews: [
      { name: 'Arjun P.', rating: 5, date: 'Aug 2026', text: 'Paper quality is genuinely better than others at this price. Fountain pens don\u2019t bleed.' },
    ],
  },
  {
    id: 'classmate-long-register',
    name: 'Long Register · 400 Pages',
    brand: 'Classmate',
    category: 'school',
    subcategory: 'Registers',
    price: 145,
    mrp: 180,
    rating: 4.6,
    reviewCount: 1903,
    description:
      'The classic long register trusted in classrooms and offices across India. Hardbound cover, centre-stitched sections and 400 pages of smooth ruled paper for a full year of notes.',
    specs: [
      { label: 'Size', value: '29.7 × 21 cm' },
      { label: 'Pages', value: '400 ruled' },
      { label: 'Binding', value: 'Centre stitched, hardbound' },
      { label: 'Margins', value: 'Printed red margin' },
    ],
    colors: [{ name: 'Classic Brown', hex: '#8b5e34' }],
    image: '/products/register-long.jpg',
    model: 'notebook',
    keywords: ['register', 'long notebook', 'office register', 'classmate', 'accounts'],
    reviews: [
      { name: 'Sunita R.', rating: 5, date: 'Jul 2026', text: 'Sturdy binding, pages don\u2019t fall out even with rough handling by my kids.' },
    ],
  },
  {
    id: 'nataraj-621-hb',
    name: '621 HB Pencils · Pack of 10',
    brand: 'Nataraj',
    category: 'writing',
    subcategory: 'Wooden Pencils',
    price: 50,
    mrp: 60,
    rating: 4.5,
    reviewCount: 4201,
    description:
      'The iconic red-and-black Nataraj 621. Extra-dark HB graphite, break-resistant bonding and smooth sharpening cedar wood. Comes with a free sharpener and eraser.',
    specs: [
      { label: 'Lead', value: 'HB, extra dark' },
      { label: 'Wood', value: 'Soft cedar, easy sharpen' },
      { label: 'Pack', value: '10 pencils + sharpener + eraser' },
      { label: 'Shape', value: 'Hexagonal' },
    ],
    colors: [{ name: 'Classic Red', hex: '#dc2626' }],
    image: '/products/pencils-hb.jpg',
    model: 'pencil',
    keywords: ['pencil', 'hb pencil', 'nataraj', 'exam pencil', 'dark pencil'],
    featured: true,
    reviews: [
      { name: 'Kavya N.', rating: 5, date: 'Aug 2026', text: 'Nostalgia in a box. My daughter uses the same pencils I did. Dark, smooth, cheap.' },
    ],
  },
  {
    id: 'apsara-colour-pencils-24',
    name: 'Colour Pencils · 24 Shades',
    brand: 'Apsara',
    category: 'art',
    subcategory: 'Colour Pencils',
    price: 210,
    mrp: 260,
    rating: 4.6,
    reviewCount: 987,
    description:
      'Twenty-four richly pigmented colour pencils with a buttery 3.3mm core. Blends beautifully, layers without wax bloom, and the hexagonal barrel keeps them from rolling off the desk.',
    specs: [
      { label: 'Shades', value: '24 assorted' },
      { label: 'Core', value: '3.3 mm soft colour core' },
      { label: 'Wood', value: 'Easy-sharpen linden' },
      { label: 'Extras', value: 'Free sharpener inside' },
    ],
    colors: [{ name: '24 Shades', hex: '#7c3aed' }],
    image: '/products/colour-pencils.jpg',
    model: 'pencil',
    keywords: ['colour pencils', 'apsara', 'drawing', 'kids colouring', 'shading', 'art'],
    badge: 'Artist Pick',
    reviews: [
      { name: 'Devansh T.', rating: 5, date: 'Jul 2026', text: 'Pigmentation rivals pencils twice the price. Great for my design school sketching.' },
    ],
  },
  {
    id: 'camlin-sketchpens-12',
    name: 'Sketch Pens · 12 Shades',
    brand: 'Camlin',
    category: 'art',
    subcategory: 'Sketch Pens',
    price: 120,
    mrp: 150,
    rating: 4.4,
    reviewCount: 1543,
    description:
      'Twelve bold sketch pens with fibre tips that hold their shape. Washable, non-toxic ink — safe for young artists and brilliant on drawing books, charts and projects.',
    specs: [
      { label: 'Tip', value: 'Fibre bullet tip' },
      { label: 'Ink', value: 'Washable, non-toxic' },
      { label: 'Shades', value: '12 assorted' },
      { label: 'Cap', value: 'Ventilated safety cap' },
    ],
    colors: [{ name: '12 Shades', hex: '#0891b2' }],
    image: '/products/sketch-pens.jpg',
    model: 'marker',
    keywords: ['sketch pens', 'camlin', 'kids colours', 'project work', 'washable pens'],
    reviews: [
      { name: 'Farah L.', rating: 4, date: 'Jun 2026', text: 'Bought for my son\u2019s school projects. Bright colours, and actually washable from uniforms.' },
    ],
  },
  {
    id: 'doms-pastel-highlighters',
    name: 'Pastel Highlighters · Set of 4',
    brand: 'DOMS',
    category: 'art',
    subcategory: 'Highlighters',
    price: 160,
    mrp: 200,
    rating: 4.7,
    reviewCount: 2106,
    description:
      'Aesthetic pastel highlighters that are gentle on the eyes and perfect for notes, planners and study sessions. Chisel tip switches between 1mm and 4mm lines; ink doesn\u2019t bleed through thin pages.',
    specs: [
      { label: 'Tip', value: 'Chisel, 1–4 mm' },
      { label: 'Shades', value: 'Pastel pink, mint, lilac, peach' },
      { label: 'Ink', value: 'Water-based, bleed-proof' },
      { label: 'Pack', value: '4 highlighters' },
    ],
    colors: [
      { name: 'Pastel Set', hex: '#f9a8d4' },
      { name: 'Neon Set', hex: '#a3e635' },
    ],
    image: '/products/highlighters-pastel.jpg',
    model: 'highlighter',
    keywords: ['highlighter', 'pastel highlighter', 'doms', 'study', 'notes', 'aesthetic'],
    featured: true,
    badge: 'Trending',
    reviews: [
      { name: 'Ishita B.', rating: 5, date: 'Aug 2026', text: 'The pastel shades are exactly like the photos. My study notes finally look Pinterest-worthy.' },
    ],
  },
  {
    id: 'camlin-permanent-markers',
    name: 'Permanent Markers · Set of 4',
    brand: 'Camlin',
    category: 'art',
    subcategory: 'Markers',
    price: 140,
    mrp: 175,
    rating: 4.3,
    reviewCount: 766,
    description:
      'Bold, fade-proof permanent markers for boxes, labels, whiteboards and art. Bullet tip writes on paper, plastic, metal and glass. Xylene-free, low-odour ink.',
    specs: [
      { label: 'Tip', value: 'Bullet 2 mm' },
      { label: 'Ink', value: 'Alcohol-based, xylene free' },
      { label: 'Colours', value: 'Black ×2, blue, red' },
      { label: 'Surface', value: 'Multi-surface' },
    ],
    colors: [{ name: 'Assorted', hex: '#1c1913' }],
    image: '/products/markers-set.jpg',
    model: 'marker',
    keywords: ['marker', 'permanent marker', 'camlin', 'label marker', 'black marker'],
    reviews: [
      { name: 'Manoj V.', rating: 4, date: 'May 2026', text: 'We label everything in the warehouse with these. Ink survives sun and rain.' },
    ],
  },
  {
    id: 'casio-style-calc-mj12d',
    name: 'Desktop Calculator · 12 Digit',
    brand: 'Orbit',
    category: 'office',
    subcategory: 'Calculators',
    price: 349,
    mrp: 499,
    rating: 4.5,
    reviewCount: 1230,
    description:
      'A reliable 12-digit desktop calculator with large tilted display, dual power (solar + battery), and dedicated GST and check-and-correct keys — built for Indian shops and offices.',
    specs: [
      { label: 'Digits', value: '12 with comma markers' },
      { label: 'Power', value: 'Solar + AAA backup' },
      { label: 'Keys', value: 'GST, check & correct, 150 steps' },
      { label: 'Body', value: 'Shock-resistant ABS' },
    ],
    colors: [
      { name: 'Charcoal', hex: '#292524' },
      { name: 'Ivory', hex: '#e7e5e4' },
    ],
    image: '/products/calculator-desk.jpg',
    model: 'calculator',
    keywords: ['calculator', 'gst calculator', 'shop calculator', 'office', '12 digit'],
    featured: true,
    reviews: [
      { name: 'Ramesh G.', rating: 5, date: 'Jul 2026', text: 'GST keys save me an hour daily at the shop. Solid keys, clear display.' },
    ],
  },
  {
    id: 'doms-geometry-box',
    name: 'Geometry Box · Metal Case',
    brand: 'DOMS',
    category: 'school',
    subcategory: 'Geometry Boxes',
    price: 95,
    mrp: 120,
    rating: 4.4,
    reviewCount: 1822,
    description:
      'The complete geometry kit in a sturdy printed metal case: compass, divider, set squares, protractor, 15cm ruler, pencil, eraser and sharpener — everything maths class demands.',
    specs: [
      { label: 'Case', value: 'Printed metal box' },
      { label: 'Contents', value: '9 instruments' },
      { label: 'Compass', value: 'Self-centering, die-cast' },
      { label: 'Ruler', value: '15 cm transparent' },
    ],
    colors: [{ name: 'Assorted Prints', hex: '#2563eb' }],
    image: '/products/geometry-box.jpg',
    model: 'geometry',
    keywords: ['geometry box', 'compass', 'doms', 'maths instruments', 'school kit'],
    reviews: [
      { name: 'Tanvi H.', rating: 4, date: 'Jun 2026', text: 'The compass actually holds its setting, unlike cheap ones. Good case too.' },
    ],
  },
  {
    id: 'classmate-pencil-box-pop',
    name: 'Pop Pencil Box · Magnetic',
    brand: 'Classmate',
    category: 'school',
    subcategory: 'Pencil Boxes',
    price: 175,
    mrp: 220,
    rating: 4.3,
    reviewCount: 689,
    description:
      'A roomy magnetic pencil box with two compartments, built-in sharpener slot and a satisfying snap-shut lid. Bright, scratch-resistant prints kids love.',
    specs: [
      { label: 'Material', value: 'BPA-free ABS' },
      { label: 'Closure', value: 'Magnetic snap' },
      { label: 'Compartments', value: '2 + sharpener slot' },
      { label: 'Size', value: '22 × 7 × 3 cm' },
    ],
    colors: [
      { name: 'Sunset Orange', hex: '#e25822' },
      { name: 'Ocean Blue', hex: '#1d4ed8' },
    ],
    image: '/products/pencil-box.jpg',
    model: 'pencilbox',
    keywords: ['pencil box', 'pencil case', 'classmate', 'school box', 'magnetic box'],
    reviews: [
      { name: 'Nisha P.', rating: 4, date: 'Jul 2026', text: 'My son loves the snap. Survives daily drops from his desk.' },
    ],
  },
  {
    id: 'kangaro-style-stapler-hd10',
    name: 'Compact Stapler · No. 10',
    brand: 'DeskLine',
    category: 'office',
    subcategory: 'Staplers',
    price: 110,
    mrp: 140,
    rating: 4.2,
    reviewCount: 945,
    description:
      'A pocket-friendly metal stapler that punches through 20 sheets with one press. Chrome finish, rubberised base and a built-in staple remover — a desk drawer essential.',
    specs: [
      { label: 'Staples', value: 'No. 10' },
      { label: 'Capacity', value: '20 sheets (80 GSM)' },
      { label: 'Body', value: 'Chrome-plated steel' },
      { label: 'Extras', value: 'Box of 1000 staples included' },
    ],
    colors: [{ name: 'Chrome Black', hex: '#374151' }],
    image: '/products/stapler-desk.jpg',
    model: 'stapler',
    keywords: ['stapler', 'office stapler', 'staples', 'desk accessories'],
    reviews: [
      { name: 'Amit C.', rating: 4, date: 'May 2026', text: 'Small but mighty. The free staples box is a nice touch.' },
    ],
  },
  {
    id: 'camlin-drawing-book-a4',
    name: 'Drawing Book · A4, 36 Pages',
    brand: 'Camlin',
    category: 'art',
    subcategory: 'Drawing Books',
    price: 75,
    mrp: 95,
    rating: 4.6,
    reviewCount: 1320,
    description:
      'Thick 140 GSM cartridge paper that takes pencil, ink, watercolour and sketch pens without buckling. Wiro-bound so it lies perfectly flat from the first page to the last.',
    specs: [
      { label: 'Size', value: 'A4' },
      { label: 'Paper', value: '140 GSM cartridge' },
      { label: 'Pages', value: '36 (18 sheets)' },
      { label: 'Binding', value: 'Wiro, lies flat' },
    ],
    colors: [{ name: 'Kraft', hex: '#c9a06b' }],
    image: '/products/drawing-book.jpg',
    model: 'drawingbook',
    keywords: ['drawing book', 'sketchbook', 'camlin', 'art book', 'watercolour paper'],
    reviews: [
      { name: 'Zoya A.', rating: 5, date: 'Aug 2026', text: 'Paper quality surprised me — holds light watercolour washes without wrinkling.' },
    ],
  },
  {
    id: 'pilot-v5-style-roller',
    name: 'Liquid Ink Roller Pen · Set of 3',
    brand: 'WriteFlow',
    category: 'writing',
    subcategory: 'Roller Pens',
    price: 240,
    mrp: 300,
    rating: 4.7,
    reviewCount: 1518,
    description:
      'Liquid-ink roller pens with a precision 0.5mm needle tip and visible ink window. Crisp skip-free lines that dry fast — the left-hander\u2019s favourite.',
    specs: [
      { label: 'Tip', value: '0.5 mm needle' },
      { label: 'Ink', value: 'Liquid, quick dry' },
      { label: 'Window', value: 'Ink level indicator' },
      { label: 'Pack', value: '3 pens (blue ×2, black)' },
    ],
    colors: [
      { name: 'Blue', hex: '#1d4ed8' },
      { name: 'Black', hex: '#1c1913' },
    ],
    image: '/products/roller-pens.jpg',
    model: 'gelpen',
    keywords: ['roller pen', 'liquid ink pen', 'fine tip pen', 'left handed'],
    featured: true,
    reviews: [
      { name: 'Sameer Q.', rating: 5, date: 'Jul 2026', text: 'Beautifully crisp lines. I\u2019m left handed and these dry before my hand smudges them.' },
    ],
  },
  {
    id: 'moleskine-style-journal',
    name: 'Hardbound Journal · Dotted 240p',
    brand: 'KraftLab',
    category: 'premium',
    subcategory: 'Journals',
    price: 799,
    mrp: 1099,
    rating: 4.8,
    reviewCount: 342,
    description:
      'A journal you will keep for years. Lay-flat stitched binding, 100 GSM ivory dotted paper, elastic closure, ribbon marker and an expandable back pocket. Fountain-pen friendly.',
    specs: [
      { label: 'Paper', value: '100 GSM ivory, 5mm dot grid' },
      { label: 'Pages', value: '240' },
      { label: 'Cover', value: 'PU leather, hardbound' },
      { label: 'Extras', value: 'Elastic band, pocket, 2 ribbons' },
    ],
    colors: [
      { name: 'Tan', hex: '#a16207' },
      { name: 'Charcoal', hex: '#292524' },
      { name: 'Forest', hex: '#14532d' },
    ],
    image: '/products/journal-premium.jpg',
    model: 'diary',
    keywords: ['journal', 'diary', 'bullet journal', 'dotted notebook', 'premium journal'],
    featured: true,
    badge: 'Premium',
    reviews: [
      { name: 'Ritika S.', rating: 5, date: 'Aug 2026', text: 'Paper feels luxurious. My fountain pen glides with zero feathering. Worth every rupee.' },
    ],
  },
  {
    id: 'executive-gift-set',
    name: 'Executive Gift Set · Pen + Diary',
    brand: 'Sharma Select',
    category: 'premium',
    subcategory: 'Gift Sets',
    price: 999,
    mrp: 1499,
    rating: 4.9,
    reviewCount: 208,
    description:
      'Our signature gifting box: a weighted matte roller pen, a 192-page A5 diary with gilt edges, and a brass-finish bookmark — nested in a rigid keepsake box with magnetic lid.',
    specs: [
      { label: 'Contents', value: 'Roller pen, A5 diary, bookmark' },
      { label: 'Diary', value: '192 pages, 80 GSM, gilt edges' },
      { label: 'Box', value: 'Rigid, magnetic closure' },
      { label: 'Occasion', value: 'Corporate & festive gifting' },
    ],
    colors: [{ name: 'Noir', hex: '#1c1913' }],
    image: '/products/gift-set.jpg',
    model: 'giftset',
    keywords: ['gift set', 'corporate gift', 'pen diary set', 'diwali gift', 'premium gift'],
    featured: true,
    badge: 'Gift Pick',
    reviews: [
      { name: 'Corporate — Infosys', rating: 5, date: 'Jul 2026', text: 'Ordered 120 for client gifting. Packaging looked straight out of a luxury store.' },
    ],
  },
];

export const getProduct = (id: string) => PRODUCTS.find((p) => p.id === id);

export const productsByCategory = (cat: CategoryId) => PRODUCTS.filter((p) => p.category === cat);

export const FEATURED = PRODUCTS.filter((p) => p.featured);

/** Lightweight search scoring across name, brand, category, keywords */
export function searchProducts(query: string, limit = 8) {
  const q = query.trim().toLowerCase();
  if (!q) return [];
  const tokens = q.split(/\s+/);
  const scored = PRODUCTS.map((p) => {
    const hay = [p.name, p.brand, p.subcategory, p.category, ...p.keywords, ...p.colors.map((c) => c.name)]
      .join(' ')
      .toLowerCase();
    let score = 0;
    for (const t of tokens) {
      if (hay.includes(t)) score += 2;
      if (p.name.toLowerCase().includes(t)) score += 3;
      if (p.brand.toLowerCase() === t) score += 3;
      if (p.keywords.some((k) => k.startsWith(t))) score += 1;
    }
    return { p, score };
  });
  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score || b.p.rating - a.p.rating)
    .slice(0, limit)
    .map((s) => s.p);
}
