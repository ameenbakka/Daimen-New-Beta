import butterMurukkuImg from '../assets/product-butter-murukku.jpg'
import bananaChipsImg from '../assets/product-banana-chips.jpg'
import masalaCashewsImg from '../assets/product-masala-cashews.jpg'
import achappamImg from '../assets/product-achappam.jpg'
import keralaMixtureImg from '../assets/product-kerala-mixture.jpg'
import pakkavadaImg from '../assets/product-pakkavada.jpg'

export interface ProductItem {
  id: string
  name: string
  tagline: string
  weight: string
  dietary: 'veg' | 'egg'
  cardBg: string
  image: string
  description: string
  sampleNote?: string
}

export interface PromiseItem {
  number: string
  title: string
  description: string
  dotColor: string
}

export interface ReelItem {
  id: string
  title: string
  caption: string
  duration: string
  image: string
  url: string
}

export interface ReviewItem {
  id: string
  name: string
  location: string
  rating: number
  quote: string
  avatarColor: string
}

export interface CityEntry {
  name: string
  shops: string
  region: 'kerala' | 'neighbour' | 'international'
}

/**
 * CENTRALIZED SITE DATA
 * ---------------------
 * Update your brand story, products, reviews, store locations, and contact
 * details in this single file whenever your final content is ready.
 */
export const siteData = {
  brand: {
    name: 'Daimen',
    tagline: 'Crafted to Be Rare. A Taste Worth Discovering.',
    companyName: 'Daimen Foods',
    establishedYear: 'EST. 2024',
    originCity: 'Kerala',
    heroBadge: 'CRAFTED WITH PASSION · DAIMEN FOODS',
    heroHeadlineLead: 'Taste Craft',
    heroHeadlineAccent: 'worth discovering.',
    heroSubtitle:
      'Small-batch flavour crafted for everyday cravings — honest ingredients, unforgettable crunch, and zero shortcuts.',
    purityCallouts: [
      'NO MAIDA',
      'NO ARTIFICIAL COLOUR',
      'NO ADDED PRESERVATIVES',
    ],
    whatsappNumber: '919800000000', // Replace with your actual WhatsApp number (with country code, no +)
    whatsappPrefill: 'Hi Daimen! I would like to know more about your products.',
    email: 'hello@daimenfoods.com',
    phone: '+91 98000 00000',
    website: 'daimenfoods.com',
    address: 'Daimen Foods, Kerala, India',
    mapEmbedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d125432.6836220144!2d76.578916!3d10.78673!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3ba86dfa087d31ad%3A0xf542d6eb7a870a56!2sPalakkad%2C%20Kerala!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin',
    social: {
      instagram: 'https://instagram.com/',
      facebook: 'https://facebook.com/',
      youtube: 'https://youtube.com/',
    },
  },

  navLinks: [
    { label: 'Home', href: '#hero' },
    { label: 'Our Story', href: '#story' },
    { label: 'Products', href: '#products' },
    { label: 'The Promise', href: '#promise' },
    { label: 'Highlights', href: '#reels' },
    { label: 'Reviews', href: '#reviews' },
    { label: 'Find Us', href: '#store-locator' },
    { label: "Let's Talk", href: '#contact' },
  ],

  story: {
    eyebrow: 'OUR STORY',
    headlineBefore: 'Honest flavour,',
    headlineAccent: 'crafted rare',
    headlineAfter: 'every single batch.',
    paragraphs: [
      'Daimen started with one simple belief: food deserves real ingredients, careful craft, and bold flavour you actually remember. Every recipe is thoughtfully tested so each bite delivers freshness you can taste immediately.',
      'This is sample brand copy — swap in your founding journey, milestones, and kitchen story anytime directly inside src/data/siteData.ts.',
    ],
    stats: [
      { value: '100%', label: 'QUALITY CHECKED' },
      { value: '6+', label: 'SAMPLE PRODUCTS' },
      { value: '1', label: 'SIGNATURE CRAFT' },
    ],
  },

  productsHeading: {
    eyebrow: 'DISCOVER OUR RANGE WITH',
    headlineHighlight: 'NO',
    headlineRest: 'shortcuts. All the flavour.',
    blurb:
      'Six sample creations to preview your catalogue layout. Replace product names, photos, weights, and descriptions whenever your real lineup is ready.',
  },

  products: [
    {
      id: 'butter-murukku',
      name: 'Butter Murukku',
      tagline: 'Crisp buttery melt',
      weight: '150 g',
      dietary: 'veg',
      cardBg: '#39b54a',
      image: butterMurukkuImg,
      description:
        'Sample product description: Light, airy golden rice spirals whipped with rich butter for an effortless melt-in-the-mouth crunch.',
    },
    {
      id: 'banana-chips',
      name: 'Spicy Banana Chips',
      tagline: 'Thin, bold & zesty',
      weight: '175 g',
      dietary: 'veg',
      cardBg: '#f5b700',
      image: bananaChipsImg,
      description:
        'Sample product description: Crisp wafer-thin plantain rounds kissed with warm red chilli and sea salt.',
    },
    {
      id: 'masala-cashews',
      name: 'Roasted Masala Cashews',
      tagline: 'Spiced golden roast',
      weight: '100 g',
      dietary: 'veg',
      cardBg: '#e94b4b',
      image: masalaCashewsImg,
      description:
        'Sample product description: Whole crunchy cashews slow-roasted and tossed in our signature warming spice blend.',
    },
    {
      id: 'sweet-achappam',
      name: 'Classic Achappam',
      tagline: 'Light floral crunch',
      weight: '150 g',
      dietary: 'egg',
      cardBg: '#0ea5e9',
      image: achappamImg,
      description:
        'Sample product description: Traditional golden rose cookies dusted with sesame seeds for an irresistible tea-time bite.',
    },
    {
      id: 'kerala-mixture',
      name: 'Signature Mixture',
      tagline: 'Crunchy tea-time classic',
      weight: '200 g',
      dietary: 'veg',
      cardBg: '#f97316',
      image: keralaMixtureImg,
      description:
        'Sample product description: A vibrant medley of crispy sev, roasted peanuts, spiced boondi, and fragrant curry leaves.',
    },
    {
      id: 'garlic-pakkavada',
      name: 'Garlic Pakkavada',
      tagline: 'Savory ribbon snap',
      weight: '150 g',
      dietary: 'veg',
      cardBg: '#ec4899',
      image: pakkavadaImg,
      description:
        'Sample product description: Crispy flat ribbed strips infused with roasted garlic aroma and balanced spice.',
    },
  ] satisfies ProductItem[],

  promiseHeading: {
    eyebrow: 'THE DAIMEN PROMISE',
    headline: 'Five things we refuse to compromise on.',
  },

  promises: [
    {
      number: '01',
      title: 'Careful Sourcing',
      description:
        'Hand-picked raw ingredients selected for aroma, natural taste, and consistent batch quality.',
      dotColor: '#e94b4b',
    },
    {
      number: '02',
      title: 'Purity First',
      description:
        'Clean recipes crafted without artificial colours, shortcuts, or unnecessary fillers.',
      dotColor: '#feca07',
    },
    {
      number: '03',
      title: 'Freshly Packed',
      description:
        'Sealed right after preparation so the crunch, texture, and aroma stay locked in longer.',
      dotColor: '#18b4a5',
    },
    {
      number: '04',
      title: 'Bold Craft',
      description:
        'Traditional inspiration paired with modern kitchen hygiene and thoughtful flavour tweaks.',
      dotColor: '#223976',
    },
    {
      number: '05',
      title: 'Made to Share',
      description:
        'Everyday favourites designed to elevate tea times, gifting hampers, and family moments.',
      dotColor: '#f97316',
    },
  ] satisfies PromiseItem[],

  reelsHeading: {
    eyebrow: 'HIGHLIGHTS & REELS',
    headline: 'Watch the craft up close.',
    subtitle:
      'Sample video cards — link your Instagram Reels or YouTube Shorts right here whenever they go live.',
  },

  reels: [
    {
      id: 'reel-1',
      title: 'Golden Crunch Drop',
      caption: 'Fresh batch straight off the line — crispy, warm & ready to pack.',
      duration: '0:24',
      image: bananaChipsImg,
      url: 'https://instagram.com/',
    },
    {
      id: 'reel-2',
      title: 'Inside the Roast',
      caption: 'Whole cashews tossed in aromatic house-blended masala.',
      duration: '0:19',
      image: masalaCashewsImg,
      url: 'https://instagram.com/',
    },
    {
      id: 'reel-3',
      title: 'Tea-Time Pairing',
      caption: 'Butter Murukku + hot chai — the undefeated evening combo.',
      duration: '0:31',
      image: butterMurukkuImg,
      url: 'https://instagram.com/',
    },
  ] satisfies ReelItem[],

  reviewsHeading: {
    eyebrow: 'WORD OF MOUTH',
    headline: 'What food lovers say about Daimen.',
  },

  reviews: [
    {
      id: 'rev-1',
      name: 'Arun Menon',
      location: 'Kochi',
      rating: 5,
      quote:
        'Clean crunch and fresh oil aroma right from opening the pack. The Banana Chips vanished in ten minutes!',
      avatarColor: '#223976',
    },
    {
      id: 'rev-2',
      name: 'Sneha Nair',
      location: 'Thrissur',
      rating: 5,
      quote:
        'Butter Murukku actually melts nicely without feeling heavy. Sample text — replace with real customer quotes.',
      avatarColor: '#e94b4b',
    },
    {
      id: 'rev-3',
      name: 'Faisal Rahman',
      location: 'Kozhikode',
      rating: 5,
      quote:
        'Loved the cracked pepper hit on the Tapioca Chips. Tastes honest and well-balanced, not overly salty.',
      avatarColor: '#18b4a5',
    },
    {
      id: 'rev-4',
      name: 'Meera Krishnan',
      location: 'Palakkad',
      rating: 5,
      quote:
        'Packed neatly and stayed super crisp even after a week. Our family favourite for evening tea.',
      avatarColor: '#d97706',
    },
    {
      id: 'rev-5',
      name: 'Rohan Kurian',
      location: 'Kottayam',
      rating: 5,
      quote:
        'The Roasted Masala Cashews feel genuinely premium — great for gifting and house parties.',
      avatarColor: '#4f46e5',
    },
    {
      id: 'rev-6',
      name: 'Divya Pillai',
      location: 'Thiruvananthapuram',
      rating: 5,
      quote:
        'Crisp Achappam and nostalgic Mixture flavours. Excited to see what Daimen launches next!',
      avatarColor: '#059669',
    },
    {
      id: 'rev-7',
      name: 'Nithin Jose',
      location: 'Kannur',
      rating: 5,
      quote:
        'Fresh garlic aroma on the Pakkavada and zero artificial aftertaste. Definitely reordering.',
      avatarColor: '#223976',
    },
    {
      id: 'rev-8',
      name: 'Ananya Varma',
      location: 'Coimbatore',
      rating: 5,
      quote:
        'Every pack looks thoughtful and tastes homemade. Really impressed with the consistency.',
      avatarColor: '#e94b4b',
    },
    {
      id: 'rev-9',
      name: 'Sajeev Kumar',
      location: 'Ernakulam',
      rating: 5,
      quote:
        'Simple, honest snacks done properly. The Jaggery Banana Bites hit just the right sweet note.',
      avatarColor: '#18b4a5',
    },
  ] satisfies ReviewItem[],

  storeLocator: {
    eyebrow: 'STORE LOCATOR',
    headlineBefore: 'Find Daimen',
    headlineAccent: 'near you.',
    description:
      'Sample coverage list — update these cities, shop counts, and stockist details once your distribution network is ready.',
    internationalBadges: [
      { code: 'IN', label: 'India' },
      { code: 'AE', label: 'UAE (Soon)' },
    ],
    stats: [
      { value: '120+', label: 'SAMPLE SHOPS' },
      { value: '8', label: 'KERALA DISTRICTS' },
      { value: '3', label: 'NEIGHBOUR CITIES' },
    ],
    cities: [
      { name: 'Ernakulam (Kochi)', shops: '30+ shops', region: 'kerala' },
      { name: 'Kozhikode', shops: '22+ shops', region: 'kerala' },
      { name: 'Thrissur', shops: '18+ shops', region: 'kerala' },
      { name: 'Palakkad', shops: '16+ shops', region: 'kerala' },
      { name: 'Thiruvananthapuram', shops: '14+ shops', region: 'kerala' },
      { name: 'Kottayam', shops: '9+ shops', region: 'kerala' },
      { name: 'Kannur', shops: '7+ shops', region: 'kerala' },
      { name: 'Malappuram', shops: '6+ shops', region: 'kerala' },
      { name: 'Coimbatore', shops: '12+ shops', region: 'neighbour' },
      { name: 'Mangaluru', shops: '8+ shops', region: 'neighbour' },
      { name: 'Bengaluru', shops: '10+ shops', region: 'neighbour' },
      { name: 'Dubai', shops: 'Coming soon', region: 'international' },
      { name: 'Sharjah', shops: 'Coming soon', region: 'international' },
    ] satisfies CityEntry[],
  },

  contact: {
    headline: 'Craving something rare?',
    description:
      'Reach out for retail partnerships, bulk orders, gifting boxes, or general enquiries — our team is just a message away.',
    ctaLabel: 'Talk to our team',
    cards: [
      {
        badge: 'Brand',
        title: 'Daimen Foods',
        subtitle: 'Crafted to Be Rare. A Taste Worth Discovering.',
        email: 'hello@daimenfoods.com',
        phone: '+91 98000 00000',
        website: 'daimenfoods.com',
      },
      {
        badge: 'Enquiries',
        title: 'Wholesale & Gifting',
        subtitle: 'Supermarkets, cafés, events & custom hampers.',
        email: 'sales@daimenfoods.com',
        phone: '+91 98000 00001',
        location: 'Kerala, India (Sample Address)',
      },
      {
        badge: 'Distribution',
        title: 'Partner With Us',
        subtitle: 'Interested in stocking Daimen in your city?',
        email: 'partners@daimenfoods.com',
        phone: '+91 98000 00002',
        location: 'Pan-India & Export Enquiries',
      },
    ],
  },
}
