import butterMurukkuImg from '../assets/product-butter-murukku.jpg'
import bananaChipsImg from '../assets/product-banana-chips.jpg'
import masalaCashewsImg from '../assets/product-masala-cashews.jpg'
import achappamImg from '../assets/product-achappam.jpg'
import keralaMixtureImg from '../assets/product-kerala-mixture.jpg'
import pakkavadaImg from '../assets/product-pakkavada.jpg'

export type ProductCategory = 'All' | 'Savoury Crunch' | 'Sweet Classics' | 'Roasted Nuts'

export interface ProductItem {
  id: string
  name: string
  category: Exclude<ProductCategory, 'All'>
  subtitle: string
  weight: string
  dietary: 'veg' | 'egg'
  image: string
  description: string
  tastingNotes: string[]
  bestWith: string
  profile: {
    crunch: number // 1-5
    spice: number // 1-5
    richness: number // 1-5
  }
  badge?: string
}

export interface CraftStep {
  step: string
  title: string
  detail: string
  metric: string
}

export interface MoodPairing {
  id: string
  mood: string
  timeLabel: string
  headline: string
  description: string
  drinkMatch: string
  productId: string
  whyItWorks: string
}

export interface TestimonialItem {
  id: string
  name: string
  role: string
  city: string
  productTried: string
  quote: string
}

export interface StockistEntry {
  city: string
  region: 'Kerala' | 'South India' | 'Coming Soon'
  status: string
  outlets: string
}

/**
 * DAIMEN CENTRALIZED CONTENT
 * --------------------------
 * Replace sample products, stories, pairings, stockists, and contact details
 * inside this single file whenever your final content is ready.
 */
export const siteData = {
  brand: {
    name: 'Daimen',
    fullName: 'Daimen Foods',
    tagline: 'Crafted to Be Rare. A Taste Worth Discovering.',
    location: 'Kerala, India',
    whatsappNumber: '919800000000', // Update with real WhatsApp number (no + sign)
    whatsappGreeting: 'Hi Daimen! I would love to know more about your products.',
    email: 'hello@daimenfoods.com',
    phone: '+91 98000 00000',
    salesEmail: 'sales@daimenfoods.com',
    instagram: 'https://instagram.com/',
    mapUrl: 'https://maps.google.com/?q=Kerala,India',
  },

  navLinks: [
    { label: 'Our Craft', href: '#craft' },
    { label: 'Collection', href: '#collection' },
    { label: 'Pairing Guide', href: '#pairing' },
    { label: 'Standards', href: '#standards' },
    { label: 'Voices', href: '#voices' },
    { label: 'Stockists', href: '#stockists' },
  ],

  hero: {
    eyebrow: 'Artisanal Food House · Kerala',
    headlineLine1: 'Crafted to be rare.',
    headlineLine2: 'A taste worth discovering.',
    description:
      'Small-batch savoury classics and roasted delicacies made with honest ingredients, patient preparation, and flavours designed to linger long after the last bite.',
    primaryCta: 'Explore the Collection',
    secondaryCta: 'Find Your Pairing',
    pillars: [
      { label: 'Small-Batch', detail: 'Freshly prepared in controlled runs' },
      { label: 'Clean Label', detail: 'No artificial colours or fillers' },
      { label: 'Sealed Aroma', detail: 'Locked in for peak crispness' },
    ],
  },

  valuesRibbon: [
    'Small-Batch Craft',
    'Whole Honest Ingredients',
    'Balanced House Spices',
    'Zero Artificial Colours',
    'Aroma-Lock Packaging',
    'Thoughtful Gifting',
  ],

  origin: {
    eyebrow: 'Philosophy & Craft',
    quote: 'Good food satisfies hunger. Rare craft turns an ordinary evening into a ritual worth repeating.',
    body: 'At Daimen, we focus on clarity of flavour over loud gimmicks. Every sample recipe in this preview reflects our approach — sourcing clean produce, tuning spice ratios with care, and packing right when the aroma peaks. Replace this narrative with your real founding story inside src/data/siteData.ts.',
    steps: [
      {
        step: '01',
        title: 'Thoughtful Sourcing',
        detail:
          'We begin with whole spices, fresh produce, and pantry staples chosen for natural aroma and texture rather than uniform shortcuts.',
        metric: 'Ingredient-first',
      },
      {
        step: '02',
        title: 'Measured Small Batches',
        detail:
          'Roasting, shaping, and seasoning happen in carefully watched batches so heat, salt, and spice balance stay true every time.',
        metric: 'Consistent craft',
      },
      {
        step: '03',
        title: 'Peak-Fresh Sealing',
        detail:
          'Packs are cooled and sealed promptly to preserve natural crunch and fresh-kitchen fragrance until you open the first bite.',
        metric: 'Aroma locked',
      },
    ] satisfies CraftStep[],
  },

  categories: ['All', 'Savoury Crunch', 'Sweet Classics', 'Roasted Nuts'] satisfies ProductCategory[],

  products: [
    {
      id: 'butter-murukku',
      name: 'Butter Murukku',
      category: 'Savoury Crunch',
      subtitle: 'Delicate golden spirals with cultured butter warmth',
      weight: '150 g',
      dietary: 'veg',
      image: butterMurukkuImg,
      description:
        'Sample description: Light, airy rice spirals gently enriched with butter for a crisp initial snap and soft melt-away finish.',
      tastingNotes: ['Buttery', 'Airy Crisp', 'Mild'],
      bestWith: 'Hot cardamom tea or filter coffee',
      profile: { crunch: 5, spice: 1, richness: 4 },
      badge: 'House Favourite',
    },
    {
      id: 'banana-chips',
      name: 'Spicy Banana Chips',
      category: 'Savoury Crunch',
      subtitle: 'Wafer-thin plantain crisps with gentle red chilli heat',
      weight: '175 g',
      dietary: 'veg',
      image: bananaChipsImg,
      description:
        'Sample description: Thinly sliced golden plantain cooked crisp and finished with warm spice dusting and sea salt.',
      tastingNotes: ['Zesty', 'Golden Crisp', 'Peppery'],
      bestWith: 'Iced lime soda or plain black tea',
      profile: { crunch: 5, spice: 3, richness: 2 },
      badge: 'New Drop',
    },
    {
      id: 'masala-cashews',
      name: 'Roasted Masala Cashews',
      category: 'Roasted Nuts',
      subtitle: 'Whole golden cashews tumbled in warm house masala',
      weight: '100 g',
      dietary: 'veg',
      image: masalaCashewsImg,
      description:
        'Sample description: Hand-graded whole cashews slow-roasted to bring out their natural sweetness, coated lightly in aromatic roasted spices.',
      tastingNotes: ['Nutty', 'Warm Spice', 'Savory'],
      bestWith: 'Evening gatherings & festive gifting hampers',
      profile: { crunch: 4, spice: 4, richness: 5 },
      badge: 'Gift Worthy',
    },
    {
      id: 'sweet-achappam',
      name: 'Classic Achappam',
      category: 'Sweet Classics',
      subtitle: 'Lace-patterned rose cookies touched with black sesame',
      weight: '150 g',
      dietary: 'egg',
      image: achappamImg,
      description:
        'Sample description: Nostalgic floral crisps crafted with balanced sweetness and toasted sesame notes for slow afternoon tea.',
      tastingNotes: ['Light Sweet', 'Toasted Sesame', 'Delicate'],
      bestWith: 'Warm ginger tea or milk coffee',
      profile: { crunch: 5, spice: 1, richness: 3 },
    },
    {
      id: 'kerala-mixture',
      name: 'Signature Mixture',
      category: 'Savoury Crunch',
      subtitle: 'Layered blend of fine sev, peanuts & crisp curry leaves',
      weight: '200 g',
      dietary: 'veg',
      image: keralaMixtureImg,
      description:
        'Sample description: A textured savoury medley uniting crispy boondi, roasted peanuts, fine sev, and aromatic fried curry leaves.',
      tastingNotes: ['Aromatic', 'Layered Crunch', 'Spiced'],
      bestWith: 'Rainy-day chai & shared conversations',
      profile: { crunch: 5, spice: 3, richness: 4 },
    },
    {
      id: 'garlic-pakkavada',
      name: 'Garlic Pakkavada',
      category: 'Savoury Crunch',
      subtitle: 'Ribbed crisp strips infused with roasted garlic aroma',
      weight: '150 g',
      dietary: 'veg',
      image: pakkavadaImg,
      description:
        'Sample description: Bold golden ribbons delivering an unmistakable savoury snap and lingering roasted garlic warmth.',
      tastingNotes: ['Garlicky', 'Firm Snap', 'Savory'],
      bestWith: 'Evening drinks & weekend movie bowls',
      profile: { crunch: 5, spice: 3, richness: 3 },
    },
  ] satisfies ProductItem[],

  moodPairings: [
    {
      id: 'chai',
      mood: 'Evening Chai',
      timeLabel: '5:00 PM Ritual',
      headline: 'Soft butter warmth meets spiced milk tea.',
      description:
        'A cup of fragrant cardamom tea calls for a delicate crunch that complements rather than overpowers the brew.',
      drinkMatch: 'Cardamom Masala Chai',
      productId: 'butter-murukku',
      whyItWorks:
        'The subtle butter richness rounds off brisk tea tannins while keeping every sip bright and comforting.',
    },
    {
      id: 'movie',
      mood: 'Movie Night',
      timeLabel: '9:00 PM Craving',
      headline: 'Bold texture and savoury garlic punch.',
      description:
        'Skip bland packaged puffs — pour a crisp sharing bowl with layered spice and a clean roasted finish.',
      drinkMatch: 'Chilled Citrus Fizz',
      productId: 'garlic-pakkavada',
      whyItWorks:
        'The firm snap and roasted garlic note stay exciting bite after bite alongside bright citrus refreshment.',
    },
    {
      id: 'gifting',
      mood: 'Thoughtful Gifting',
      timeLabel: 'Celebrations & Hosts',
      headline: 'Whole roasted cashews that feel unmistakably premium.',
      description:
        'Whether visiting family or building a festive hamper, elevated whole-nut classics always stand out.',
      drinkMatch: 'Dark Roast Coffee / Sparkling Tea',
      productId: 'masala-cashews',
      whyItWorks:
        'Creamy whole kernels dusted in warm house masala deliver an instant gourmet first impression.',
    },
    {
      id: 'desk',
      mood: 'Mid-Day Break',
      timeLabel: '3:30 PM Reset',
      headline: 'Light sweetness with a crisp nostalgic pause.',
      description:
        'When the afternoon slump arrives, a delicate sesame-kissed crunch lifts the mood without feeling heavy.',
      drinkMatch: 'Warm Ginger Black Tea',
      productId: 'sweet-achappam',
      whyItWorks:
        'Airy lace-thin sweetness pairs cleanly with spiced black tea for a quick five-minute reset.',
    },
  ] satisfies MoodPairing[],

  standards: {
    eyebrow: 'Why Daimen Feels Different',
    headline: 'Built around substance, not noise.',
    featureCard: {
      tag: 'Crafted in Small Runs',
      title: 'Tasted before it ever leaves the table.',
      description:
        'Rather than chasing volume, we protect flavour clarity through disciplined preparation, clean storage, and aroma-sealed packs.',
      image: keralaMixtureImg,
    },
    greenCard: {
      stat: '0%',
      title: 'Artificial Colours',
      description: 'Every golden hue comes naturally from real spices, grains, and attentive roasting.',
    },
    goldCard: {
      stat: '100%',
      title: 'Honest Pantry Staples',
      description: 'Simple, recognizable ingredients selected for taste you can feel confident sharing.',
    },
    lightCard: {
      title: 'Ready for Retail & Gifting',
      description:
        'Designed for neighbourhood shelves, specialty cafés, and custom festive hampers across India.',
    },
  },

  testimonials: [
    {
      id: 't-1',
      name: 'Arun Menon',
      role: 'Home Buyer',
      city: 'Kochi',
      productTried: 'Spicy Banana Chips',
      quote:
        'You can actually smell the freshness the second you open the pack. Thin, golden, and not overly greasy — a rare balance.',
    },
    {
      id: 't-2',
      name: 'Sneha Nair',
      role: 'Café Owner',
      city: 'Thrissur',
      productTried: 'Butter Murukku',
      quote:
        'We tested a sample box alongside evening chai and guests kept asking where the murukku came from. Elegant flavour.',
    },
    {
      id: 't-3',
      name: 'Rohan Kurian',
      role: 'Corporate Gifting',
      city: 'Kottayam',
      productTried: 'Roasted Masala Cashews',
      quote:
        'The masala cashews look and taste genuinely upscale — ideal for festive client hampers and family visits.',
    },
    {
      id: 't-4',
      name: 'Meera Krishnan',
      role: 'Tea Lover',
      city: 'Palakkad',
      productTried: 'Classic Achappam',
      quote:
        'Delicate crunch with just enough sweetness. Feels nostalgic yet noticeably cleaner than typical store packs.',
    },
  ] satisfies TestimonialItem[],

  stockists: [
    { city: 'Ernakulam / Kochi', region: 'Kerala', status: 'Available', outlets: '30+ partner stores' },
    { city: 'Kozhikode', region: 'Kerala', status: 'Available', outlets: '22+ partner stores' },
    { city: 'Thrissur', region: 'Kerala', status: 'Available', outlets: '18+ partner stores' },
    { city: 'Palakkad', region: 'Kerala', status: 'Available', outlets: '16+ partner stores' },
    { city: 'Thiruvananthapuram', region: 'Kerala', status: 'Available', outlets: '14+ partner stores' },
    { city: 'Kottayam', region: 'Kerala', status: 'Available', outlets: '9+ partner stores' },
    { city: 'Coimbatore', region: 'South India', status: 'Available', outlets: '12+ partner stores' },
    { city: 'Bengaluru', region: 'South India', status: 'Growing', outlets: '10+ partner stores' },
    { city: 'Dubai & Sharjah', region: 'Coming Soon', status: 'Launching', outlets: 'Export enquiries open' },
  ] satisfies StockistEntry[],
}
