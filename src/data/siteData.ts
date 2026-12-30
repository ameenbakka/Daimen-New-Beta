import babyMurukkuImg from '../assets/daimen-baby-murukku-round.jpg'
import thattaMasalaImg from '../assets/daimen-thatta-masala-chips.jpg'
import tomatoTrianglesImg from '../assets/daimen-tomato-triangles.jpg'
import keralaMixtureImg from '../assets/daimen-kerala-hot-mixture.jpg'
import bananaChipsImg from '../assets/daimen-banana-chips.jpg'
import pakkavadaImg from '../assets/daimen-pakkavada.jpg'

export type SnackCategory =
  | 'All Products'
  | 'Chips & Crisps'
  | 'Murukku'
  | 'Spicy & Masala'
  | 'Tea-Time'

export interface SnackItem {
  id: string
  name: string
  categoryLabel: string
  filterGroups: Exclude<SnackCategory, 'All Products'>[]
  badge: string
  cardBg: string
  image: string
  shortDesc: string
  fullDesc: string
  crunchLevel: number
  spiceKick: number
  ingredients: string
  bestPairedWith: string
}

export interface MoodItem {
  id: string
  emoji: string
  label: string
  title: string
  note: string
  snackIds: string[]
}

export interface FaqItem {
  id: string
  question: string
  answer: string
}

export const siteData = {
  brand: {
    name: 'Daimen',
    tagline: 'Crafted to Be Rare. A Taste Worth Discovering.',
    companyLegal: 'MERQANTO VENTURES LLP',
    gstin: '32ACGFM9069B1ZA',
    address: '15/60 Aduvadi House, WMO Road, Vythiri, Muttil, Wayanad, Kerala, 673122',
    phoneDisplay: '+91 70124 14138',
    whatsappNumber: '917012414138',
    email: 'merqnatoventuresllp@gmail.com',
    certLine: 'FSSAI Certified • MSME Registered • DGFT Registered',
    instagram:
      'https://www.instagram.com/daimen_foods_official?knvt=azJuYjY3ejRkbGt3&utm_source=qr',
    facebook: 'https://facebook.com/',
  },

  navLinks: [
    { label: 'Products', href: '#snacks' },
    { label: 'About Us', href: '#about' },
    { label: 'Our Process', href: '#process' },
    { label: 'FAQs', href: '#faq' },
    { label: 'Enquire', href: '#wholesale' },
  ],

  heroStageCards: [
    { snackId: 'banana-chips', sticker: 'Crowd Fav ⭐' },
    { snackId: 'kerala-mixture', sticker: 'Chaya Partner ☕' },
    { snackId: 'thatta-masala-chips', sticker: 'Spicy Hit 🔥' },
  ],

  tickerItems: [
    'BANANA CHIPS',
    'THATTA MASALA CHIPS',
    'KERALA HOT MIXTURE',
    'BABY MURUKKU ROUND',
    'PAKKAVADA',
    'TOMATO TRIANGLES',
    'RICE — COMING SOON',
    'OILS — COMING SOON',
  ],

  categories: [
    'All Products',
    'Chips & Crisps',
    'Murukku',
    'Spicy & Masala',
    'Tea-Time',
  ] satisfies SnackCategory[],

  snacks: [
    {
      id: 'banana-chips',
      name: 'Banana Chips',
      categoryLabel: 'Chips & Crisps',
      filterGroups: ['Chips & Crisps', 'Tea-Time'],
      badge: '⭐ Bestseller',
      cardBg: '#FFF3A3',
      image: bananaChipsImg,
      shortDesc: 'Classic golden Kerala nendran banana rounds crisped light and lightly salted.',
      fullDesc:
        'Thinly sliced from hand-picked Kerala nendran plantains and cooked in small fresh batches for a bright golden colour and crisp snap. Packed ready-to-eat for everyday family munching and chaya time.',
      crunchLevel: 96,
      spiceKick: 12,
      ingredients: 'Fresh Kerala Nendran banana, pure cooking oil, turmeric, rock salt.',
      bestPairedWith: 'Hot black chaya, morning coffee, or traditional Kerala sadya.',
    },
    {
      id: 'thatta-masala-chips',
      name: 'Thatta Masala Chips',
      categoryLabel: 'Chips & Masala',
      filterGroups: ['Chips & Crisps', 'Spicy & Masala'],
      badge: '🔥 Spicy Hit',
      cardBg: '#FFD7C7',
      image: thattaMasalaImg,
      shortDesc: 'Crunchy golden rice-flour discs seasoned with aromatic Wayanad-style spices.',
      fullDesc:
        'Traditional crisp flat rice discs blended with sesame, garlic, cumin, and gentle red chilli heat. Firm, airy, and deeply savoury from the first bite to the last crumb.',
      crunchLevel: 95,
      spiceKick: 66,
      ingredients: 'Rice flour, roasted Bengal gram, red chilli, cumin, sesame seeds, curry leaves, salt.',
      bestPairedWith: 'Evening milk tea, road trips, and crunchy lunch sides.',
    },
    {
      id: 'kerala-mixture',
      name: 'Kerala Hot Mixture',
      categoryLabel: 'Spicy & Mix',
      filterGroups: ['Spicy & Masala', 'Tea-Time'],
      badge: '☕ Tea Fav',
      cardBg: '#FFE2B8',
      image: keralaMixtureImg,
      shortDesc: 'A fiery savoury medley of crisp sev, roasted peanuts, boondi, and curry leaves.',
      fullDesc:
        'Our signature spicy mixture unites fine golden sev, crunchy peanuts, crispy boondi pearls, and fragrant fried curry leaves tossed evenly in warm house spices.',
      crunchLevel: 94,
      spiceKick: 72,
      ingredients: 'Gram flour, rice flour, roasted peanuts, boondi, curry leaves, garlic, red chilli, salt.',
      bestPairedWith: 'Steaming 4 PM chaya and lively weekend conversations.',
    },
    {
      id: 'baby-murukku-round',
      name: 'Baby Murukku Round',
      categoryLabel: 'Murukku',
      filterGroups: ['Murukku', 'Tea-Time'],
      badge: '🌀 Bite-Size',
      cardBg: '#D6ECFF',
      image: babyMurukkuImg,
      shortDesc: 'Playful mini golden spiral murukku rings with airy crunch and subtle spice.',
      fullDesc:
        'Bite-sized traditional Kerala murukku rings made from real rice flour and urad dal, spun crisp so every handful delivers a satisfying snap without heavy oiliness.',
      crunchLevel: 96,
      spiceKick: 18,
      ingredients: 'Rice flour, urad dal flour, sesame seeds, cumin, asafoetida, pure cooking oil, salt.',
      bestPairedWith: 'Filter coffee, kids’ snack boxes, and long drives.',
    },
    {
      id: 'pakkavada',
      name: 'Pakkavada',
      categoryLabel: 'Spicy & Crispy',
      filterGroups: ['Spicy & Masala', 'Murukku'],
      badge: '💥 Extra Crisp',
      cardBg: '#C8F7E4',
      image: pakkavadaImg,
      shortDesc: 'Ribbed flat golden ribbons bursting with savoury roasted spice and snap.',
      fullDesc:
        'Authentic Kerala ribbon pakkavada crafted extra thin and serrated for maximum crunch. Balanced heat and warm aroma make it an instant crowd favourite for bowls and sharing.',
      crunchLevel: 98,
      spiceKick: 58,
      ingredients: 'Gram flour, rice flour, red chilli powder, garlic, cumin, asafoetida, salt.',
      bestPairedWith: 'Late-night movies, iced lime soda, and festive snack platters.',
    },
    {
      id: 'tomato-triangles',
      name: 'Tomato Triangles',
      categoryLabel: 'Chips & Tangy',
      filterGroups: ['Chips & Crisps', 'Tea-Time'],
      badge: '🍅 Tangy Pop',
      cardBg: '#FFD6E6',
      image: tomatoTrianglesImg,
      shortDesc: 'Ridged golden triangle crisps coated in a vibrant tangy tomato seasoning.',
      fullDesc:
        'Light, crispy ridged triangle bites tossed with zesty sun-ripened tomato notes and gentle spice. Fun to crunch straight from the pack for kids and adults alike.',
      crunchLevel: 95,
      spiceKick: 38,
      ingredients: 'Rice flour, corn & cereal flour, tomato seasoning, paprika, cumin, rock salt.',
      bestPairedWith: 'Chilled juices, movie marathons, and playful evening breaks.',
    },
  ] satisfies SnackItem[],

  stats: [
    { value: '7+', label: 'Signature Snacks' },
    { value: '100%', label: 'Real Kerala Grains' },
    { value: '0%', label: 'Maida & Preservatives' },
    { value: 'Fresh', label: 'Small-Batch Sealed' },
  ],

  bentoCards: [
    {
      title: 'Real Grains, Zero Maida',
      description:
        'Honest rice flour, gram flour, and hand-picked Kerala Nendran bananas — no sneaky fillers.',
      bgClass: 'bg-[#dbeafe]',
      icon: 'leaf',
    },
    {
      title: 'Small-Batch Crunch',
      description:
        'Slow-crafted to lock in airy crispness and rich aroma until the very last chip in the bag.',
      bgClass: 'bg-[#ffe0d6]',
      icon: 'star',
    },
    {
      title: 'Zero Preservatives',
      description:
        'No artificial colours or harsh additives. Sealed tight in our vibrant stay-fresh pouches.',
      bgClass: 'bg-[#c8f7e4]',
      icon: 'check',
    },
    {
      title: 'Proudly Keralam',
      description:
        'Inspired by backwaters, festivals, and childhood bakery jars — reimagined with bold colour.',
      bgClass: 'bg-white',
      icon: 'boat',
    },
  ],

  about: {
    eyebrow: 'About Daimen',
    headline: 'A Kerala Food Products House Built on Honest Quality.',
    paragraphs: [
      'Daimen is the food products brand of MERQANTO VENTURES LLP, headquartered in the lush hills of Vythiri, Wayanad, Kerala, with its operations based in Nilambur, Malappuram, Kerala.',
      "Inspired by Kerala's rich culinary heritage and natural food traditions, Daimen is committed to sourcing and delivering authentic food products that meet modern household expectations.",
      'Our product range includes traditional Kerala snacks, carefully selected rice varieties, and quality cooking oils. Each product reflects our commitment to genuine ingredients, hygienic processing, premium packaging, and consistent quality.',
    ],
    highlights: [
      {
        label: 'Available Today',
        title: 'Traditional Ready-to-Eat Snacks',
        detail:
          'Banana Chips, Thatta Masala Chips, Kerala Hot Mixture, Baby Murukku Round, Pakkavada & Tomato Triangles.',
        bg: '#fff3a3',
      },
      {
        label: 'Upcoming Launch',
        title: 'Premium Rice Varieties',
        detail:
          'Carefully selected, hygienically packed grains bringing authentic Kerala meal quality home.',
        bg: '#d6f4ff',
      },
      {
        label: 'Upcoming Launch',
        title: 'Pure Cooking Oils',
        detail:
          'Clean, wholesome cooking oils crafted to preserve natural aroma and everyday wellness.',
        bg: '#c8f7e4',
      },
    ],
  },

  processSteps: [
    {
      step: '01',
      title: 'Carefully Sourced',
      description:
        'Sun-ripened Nendran bananas, quality rice, pulses, and fragrant curry leaves picked fresh from trusted farms.',
      bg: '#fff3a3',
      icon: 'leaf',
    },
    {
      step: '02',
      title: 'Ground & Sliced',
      description:
        'Clean hygienic preparation — stone-ground flour for murukku spirals and wafer-thin slicing for chips.',
      bg: '#d6f4ff',
      icon: 'mill',
    },
    {
      step: '03',
      title: 'Small-Batch Fry',
      description:
        'Cooked in fresh batches and tossed while warm with signature house-blended Kerala spices for bold flavour.',
      bg: '#ffe0d6',
      icon: 'flame',
    },
    {
      step: '04',
      title: 'Stay-Fresh Seal',
      description:
        'Immediately sealed inside moisture-lock Daimen pouches so every crunch sounds crisp till the last bite.',
      bg: '#c8f7e4',
      icon: 'pouch',
    },
  ],

  certifications: [
    { label: 'FSSAI Certified', dot: '#16a34a' },
    { label: 'MSME Registered', dot: '#143a8f' },
    { label: 'DGFT Registered', dot: '#ffda00' },
    { label: '100% Vegetarian', dot: '#00b87a' },
    { label: 'Product of India 🇮🇳', dot: '#ff5a36' },
  ],

  moods: [
    {
      id: 'rainy',
      emoji: '☕',
      label: 'Rainy Evening',
      title: 'Chaya + Loud Crunch!',
      note: 'Warm spice and golden plantain crisps built for monsoon afternoons.',
      snackIds: ['kerala-mixture', 'banana-chips'],
    },
    {
      id: 'road',
      emoji: '🚗',
      label: 'Road Trip',
      title: 'Easy-Share Travel Buddies',
      note: 'Clean, bite-sized snacks that keep everyone happy mile after mile.',
      snackIds: ['baby-murukku-round', 'tomato-triangles'],
    },
    {
      id: 'night',
      emoji: '🌙',
      label: 'Late Night',
      title: 'Bold Spice Craving Fix',
      note: 'Crispy Thatta Masala discs and serrated Pakkavada for midnight munching.',
      snackIds: ['thatta-masala-chips', 'pakkavada'],
    },
    {
      id: 'feast',
      emoji: '🎉',
      label: 'Family Feast',
      title: 'Crowd-Pleasing Spread',
      note: 'Tangy, crisp, and nostalgic favourites everyone reaches for first.',
      snackIds: ['tomato-triangles', 'banana-chips'],
    },
  ] satisfies MoodItem[],

  faqs: [
    {
      id: 'faq-1',
      question: 'Is Daimen only a snacks brand?',
      answer:
        'No! Daimen is a broader food products company. While our current launch features six ready-to-eat Kerala snacks, we are actively preparing upcoming staple lines including premium Rice and pure Oils.',
    },
    {
      id: 'faq-2',
      question: 'Do Daimen products contain maida or artificial preservatives?',
      answer:
        'No! Our snacks are prepared with real Kerala grains, quality flours, and natural spices — zero maida and no added artificial preservatives or colours.',
    },
    {
      id: 'faq-3',
      question: 'How can I place a wholesale or store partnership enquiry?',
      answer:
        'Simply fill out the Partnership Form below or reach our Wayanad team directly on WhatsApp at +91 70124 14138.',
    },
    {
      id: 'faq-4',
      question: 'Are your products certified and packed fresh?',
      answer:
        'Yes — MERQANTO VENTURES LLP is FSSAI Certified, MSME Registered, and DGFT Registered. Every batch is sealed promptly to preserve fresh crunch and aroma.',
    },
  ] satisfies FaqItem[],
}
