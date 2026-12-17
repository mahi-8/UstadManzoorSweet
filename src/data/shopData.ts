export type ProductCategory = 'Signature Sweets' | 'Nashta & Snacks' | 'Event & Gift Boxes';

export interface PackOption {
  id: string;
  label: string;
  weightOrUnit: string;
  pricePkr: number | null;
  priceNote: string;
}

export interface ProductItem {
  id: string;
  name: string;
  urduSubtitle?: string;
  category: ProductCategory;
  description: string;
  image: string;
  imageAlt: string;
  imageAttribution: string;
  availability: 'Prepared in Fresh Batches' | 'Daily Morning & Evening' | 'Advance Order via WhatsApp';
  verificationNote: string;
  isSignature?: boolean;
  packs: PackOption[];
}

export interface VerifiedTestimonial {
  id: string;
  quote: string;
  source: string;
  context: string;
  ratingLabel?: string;
}

export interface ShopSettings {
  shopName: string;
  whatsappNumber: string;
  workingHours: string;
  gulabJamunPricePerKg: number | null;
  deliveryNote: string;
}

export const DEFAULT_SHOP_SETTINGS: ShopSettings = {
  shopName: 'Ustad Manzoor Sweet & Bakers',
  whatsappNumber: '',
  workingHours: 'Daytime through Evening (until fresh batches sell out) — confirm live batch timing on WhatsApp',
  gulabJamunPricePerKg: null,
  deliveryNote: 'Walk-in takeaway at Machli Bazaar; local Bahawalpur delivery availability & rider charges confirmed on WhatsApp.',
};

export const HERO_MEDIA = {
  src: '/src/assets/images/hero_gulab_jamun_1795374166267.jpg',
  alt: 'Freshly prepared hot Gulab Jamun in warm cardamom sugar syrup inside a traditional brass platter',
  attribution: 'Representative studio photography · Replace with genuine Machli Bazaar shop photos',
};

export const CRAFT_MEDIA = {
  src: '/src/assets/images/craft_machli_bazaar_1795374167960.jpg',
  alt: 'Traditional Pakistani sweet maker simmering fresh golden-brown Gulab Jamun in a heavy iron karahi',
  attribution: 'Representative documentary photography · Replace with genuine shop kitchen photos',
};

export const MACRO_MEDIA = {
  src: '/src/assets/images/gulab_jamun_macro_1795374676648.jpg',
  alt: 'Halved hot Gulab Jamun revealing soft golden interior soaked in warm cardamom syrup',
  attribution: 'Representative macro photography · Replace with genuine shop photo',
};

export const HERO_GALLERY = [
  {
    id: 'thaal',
    label: 'Hot Brass Thaal',
    src: '/src/assets/images/hero_gulab_jamun_1795374166267.jpg',
    alt: 'Steaming hot Gulab Jamun served in a hammered brass platter',
  },
  {
    id: 'macro',
    label: 'Soft Syrup Interior',
    src: '/src/assets/images/gulab_jamun_macro_1795374676648.jpg',
    alt: 'Close-up of soft golden Gulab Jamun soaked in warm syrup',
  },
  {
    id: 'karahi',
    label: 'Fresh Karahi Batch',
    src: '/src/assets/images/craft_machli_bazaar_1795374167960.jpg',
    alt: 'Confectioner preparing fresh hot Gulab Jamun in an iron karahi',
  },
  {
    id: 'box',
    label: 'Takeaway Box',
    src: '/src/assets/images/product_gulab_jamun_box_1795374167071.jpg',
    alt: 'Cream and gold takeaway box filled with fresh Gulab Jamun',
  },
];

export const PRODUCTS_CATALOG: ProductItem[] = [
  {
    id: 'signature-gulab-jamun',
    name: 'Signature Hot Gulab Jamun',
    urduSubtitle: 'گرما گرم گلاب جامن',
    category: 'Signature Sweets',
    description:
      'Our celebrated Machli Bazaar specialty since 1987. Prepared in small fresh batches for a melt-in-mouth soft center soaked in warm syrup.',
    image: '/src/assets/images/product_gulab_jamun_box_1795374167071.jpg',
    imageAlt: 'Freshly prepared Pakistani Gulab Jamun packed in a cream and gold sweet box with a brass spoon',
    imageAttribution: 'Representative studio photo',
    availability: 'Prepared in Fresh Batches',
    verificationNote: 'Verified signature item · Live per-kg rate confirmed on WhatsApp',
    isSignature: true,
    packs: [
      { id: 'gj-250g', label: '250g Box', weightOrUnit: '250g', pricePkr: null, priceNote: 'Rate confirmed on WhatsApp' },
      { id: 'gj-500g', label: '500g Box', weightOrUnit: '500g', pricePkr: null, priceNote: 'Rate confirmed on WhatsApp' },
      { id: 'gj-1kg', label: '1 kg Pack', weightOrUnit: '1 kg', pricePkr: null, priceNote: 'Rate confirmed on WhatsApp' },
      { id: 'gj-2kg', label: '2 kg Family Pack', weightOrUnit: '2 kg', pricePkr: null, priceNote: 'Rate confirmed on WhatsApp' },
    ],
  },
  {
    id: 'desi-ghee-malai-wala',
    name: 'Desi Ghee Malai Wala',
    urduSubtitle: 'دیسی گھی ملائی والا',
    category: 'Nashta & Snacks',
    description:
      'Rich traditional morning preparation recorded on Ustad Manzoor’s Bahawalpur menu. Served fresh while morning stock lasts.',
    image: '/src/assets/images/product_nashta_malai_1795374167000.jpg',
    imageAlt: 'Traditional Desi Ghee Malai bowl served alongside flaky kachori and warm chapati',
    imageAttribution: 'Representative nashta photo',
    availability: 'Daily Morning & Evening',
    verificationNote: 'Foodpanda Bahawalpur reference (~PKR 3,500) · Confirm live rate',
    packs: [
      { id: 'dg-full', label: 'Standard Order', weightOrUnit: 'Full', pricePkr: 3500, priceNote: 'Cached Foodpanda ref · Confirm live rate' },
    ],
  },
  {
    id: 'kata-lamba',
    name: 'Kata Lamba',
    urduSubtitle: 'کٹا لمبا',
    category: 'Nashta & Snacks',
    description:
      'Golden flaky traditional sweet bakery snack featured alongside our signature sweets on Ustad Manzoor’s Bahawalpur listing.',
    image: '/src/assets/images/product_kata_lamba_1795374676726.jpg',
    imageAlt: 'Golden flaky traditional Kata Lamba biscuits arranged on a hammered brass plate',
    imageAttribution: 'Representative studio photo',
    availability: 'Daily Morning & Evening',
    verificationNote: 'Foodpanda Bahawalpur reference (~PKR 150) · Confirm live rate',
    packs: [
      { id: 'kl-single', label: 'Standard Portion', weightOrUnit: '1 pack', pricePkr: 150, priceNote: 'Cached Foodpanda ref · Confirm live rate' },
    ],
  },
  {
    id: 'kachori-namkeen',
    name: 'Kachori Namkeen',
    urduSubtitle: 'نمکین کچوری',
    category: 'Nashta & Snacks',
    description:
      'Crisp, puffed savory kachori prepared fresh for Old City breakfast shoppers and evening tea takeaway.',
    image: '/src/assets/images/product_kachori_platters_1795374679341.jpg',
    imageAlt: 'Freshly fried golden puffed Namkeen Kachori in a traditional woven basket',
    imageAttribution: 'Representative nashta photo',
    availability: 'Daily Morning & Evening',
    verificationNote: 'Foodpanda Bahawalpur reference (~PKR 50) · Confirm live rate',
    packs: [
      { id: 'kn-1pc', label: '1 Piece', weightOrUnit: '1 pc', pricePkr: 50, priceNote: 'Cached Foodpanda ref · Confirm live rate' },
      { id: 'kn-4pc', label: '4 Pieces Pack', weightOrUnit: '4 pcs', pricePkr: 200, priceNote: 'Cached Foodpanda ref · Confirm live rate' },
    ],
  },
  {
    id: 'fresh-chapati',
    name: 'Fresh Chapati',
    urduSubtitle: 'تازہ چپاتی',
    category: 'Nashta & Snacks',
    description:
      'Warm soft traditional chapati listed as a fresh accompaniment to morning nashta orders.',
    image: '/src/assets/images/product_chapati_fresh_1795374677892.jpg',
    imageAlt: 'Freshly baked warm Pakistani chapatis stacked on linen in a woven basket',
    imageAttribution: 'Representative food photo',
    availability: 'Daily Morning & Evening',
    verificationNote: 'Foodpanda Bahawalpur reference (~PKR 14) · Confirm live rate',
    packs: [
      { id: 'ch-1pc', label: '1 Chapati', weightOrUnit: '1 pc', pricePkr: 14, priceNote: 'Cached Foodpanda ref · Confirm live rate' },
      { id: 'ch-5pc', label: '5 Chapatis', weightOrUnit: '5 pcs', pricePkr: 70, priceNote: 'Cached Foodpanda ref · Confirm live rate' },
    ],
  },
  {
    id: 'event-gift-box',
    name: 'Custom Family & Event Gulab Jamun Box',
    urduSubtitle: 'شادی اور تقریب کے اسپیشل باکس',
    category: 'Event & Gift Boxes',
    description:
      'Pre-booked hot Gulab Jamun trays and travel-friendly gift boxes for family gatherings, Eid, weddings, and visitors traveling out of Bahawalpur.',
    image: '/src/assets/images/hero_gulab_jamun_1795374166267.jpg',
    imageAlt: 'Freshly prepared Gulab Jamun garnished with pistachios and rose petals for festive gatherings',
    imageAttribution: 'Representative studio photo',
    availability: 'Advance Order via WhatsApp',
    verificationNote: 'Custom advance booking · Price & batch timing confirmed on WhatsApp',
    packs: [
      { id: 'ev-3kg', label: '3 kg Gathering Pack', weightOrUnit: '3 kg', pricePkr: null, priceNote: 'Custom quote on WhatsApp' },
      { id: 'ev-5kg', label: '5 kg Event Tray', weightOrUnit: '5 kg', pricePkr: null, priceNote: 'Custom quote on WhatsApp' },
    ],
  },
];

export const VERIFIED_TESTIMONIALS: VerifiedTestimonial[] = [
  {
    id: 'foodpanda-review',
    quote: '“Gulab jamun bahut majedar the inke.”',
    source: 'Verified Foodpanda Bahawalpur Customer Review',
    context: 'Highlighted on Foodpanda Bahawalpur (4.5–4.6/5 storefront rating)',
    ratingLabel: 'Foodpanda Verified Feedback',
  },
  {
    id: 'initial-research-rating',
    quote: 'Rated 4.5 out of 5 across 45 local customer reviews, consistently praised for freshly prepared, hot Gulab Jamun served straight from the Machli Bazaar kitchen.',
    source: 'Bahawalpur Customer Rating Summary',
    context: '4.5 / 5 Rating · 45 Verified Reviews',
    ratingLabel: '4.5 / 5 Local Rating',
  },
  {
    id: 'documentary-consensus',
    quote: 'Operating since 1987 near Chhatha Masjid in Machli Bazaar, travelers and Bahawalpur locals seek out Ustad Manzoor for soft, syrup-soaked Gulab Jamun packed fresh to take home.',
    source: 'Local Culinary Documentaries & Food Vlogs',
    context: 'Old City Heritage Landmark · Since 1987',
    ratingLabel: 'Heritage Recognition',
  },
];

export const BAHAWALPUR_AREAS = [
  'Self Pickup — Machli Bazaar (Near Chhatha Masjid)',
  'Old City / Sarafa Bazaar / Farid Gate',
  'Circular Road & Victoria Hospital Area',
  'Model Town A / B / C',
  'Satellite Town & One Unit Chowk',
  'Cantt / Fawara Chowk / Fauji Basti',
  'University Chowk / Baghdad-ul-Jadid Campus Area',
  'Other Area in Bahawalpur (Specify Below)',
];

export const PHOTOGRAPHY_STRATEGY = {
  intro:
    'Until genuine shop photographs are supplied by Ustad Manzoor Sweet & Bakers, all visuals on this website are clearly labeled as representative placeholder imagery. Replacing them with authentic shots of your fresh Machli Bazaar batches will immediately boost customer trust and WhatsApp conversions.',
  methods: [
    {
      title: '01. Hire a Local Bahawalpur Food Photographer (Best for Hero & Packaging)',
      detail:
        'Book a half-day shoot (2–3 hours) with a local Bahawalpur commercial or wedding photographer right during your morning fresh-batch window. Capture 15–20 crisp photos: steaming karahi batches, close-up syrup sheen on Gulab Jamun, packed takeaway boxes, and a wide storefront shot showing the Machli Bazaar landmark.',
    },
    {
      title: '02. Shop Owner Smartphone Shooting Guide (Zero-Cost Daily Method)',
      detail:
        'Any modern smartphone can capture mouth-watering food photos if you follow four rules: (1) Shoot beside natural morning daylight near the shop entrance — turn off harsh overhead fluorescent bulbs; (2) Wipe the lens clean; (3) Plate hot Gulab Jamun in a clean brass or white ceramic bowl at a 45° angle rather than harsh top-down flash; (4) Shoot within 60 seconds of lifting from warm syrup so steam and glossy texture stay visible.',
    },
    {
      title: '03. Transparent Placeholder Labeling (While Building)',
      detail:
        'Never pass off generic stock photography as your actual storefront. Every temporary studio visual on this site carries a discreet caption noting it is representative imagery until real Machli Bazaar photos are uploaded.',
    },
  ],
  gulabJamunShotList: [
    'Hero Shot: Steaming batch of hot Gulab Jamun glistening in warm syrup inside a brass thaal (16:9 horizontal).',
    'Texture Macro: One Gulab Jamun gently halved with a spoon to show the soft, evenly cooked interior and syrup absorption.',
    'Takeaway Pack Shot: Open 500g and 1 kg takeaway boxes lined cleanly beside a clean shop label so customers know what arrives.',
    'Craft & Heritage Shot: Master confectioner stirring the simmering iron karahi in the Machli Bazaar kitchen.',
  ],
};

export const GOOGLE_MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/search/?api=1&query=Ustad+Manzoor+Gulab+Jamun+Machli+Bazaar+Bahawalpur+Pakistan';

export function loadShopSettings(): ShopSettings {
  try {
    const raw = localStorage.getItem('ustad_manzoor_settings_v1');
    if (!raw) return DEFAULT_SHOP_SETTINGS;
    return { ...DEFAULT_SHOP_SETTINGS, ...JSON.parse(raw) };
  } catch {
    return DEFAULT_SHOP_SETTINGS;
  }
}

export function saveShopSettings(settings: ShopSettings): void {
  try {
    localStorage.setItem('ustad_manzoor_settings_v1', JSON.stringify(settings));
  } catch {
    // Ignore storage quota errors cleanly
  }
}

export function sanitizeWhatsappNumber(raw: string): string {
  const digits = raw.replace(/\D/g, '');
  if (!digits) return '';
  if (digits.startsWith('03') && digits.length === 11) {
    return '92' + digits.slice(1);
  }
  return digits;
}

export function formatPkr(amount: number): string {
  return `PKR ${amount.toLocaleString('en-PK')}`;
}
