export type VariantId = 'Orange' | 'Gray' | 'Black';

export interface ProductVariant {
  id: VariantId;
  label: string;
  image: string;
}

export const PRODUCT = {
  name: 'MORAE Headphone',
  tagline: 'The wireless calm redefined.',
  price: 259,
  priceFormatted: '$259.00',
  cartEmptyImage: 'https://framerusercontent.com/images/LwCg8zqlFN30D3DYCmYccNDYo.png?scale-down-to=512&width=594&height=594',
  variants: [
    {
      id: 'Orange',
      label: 'Orange',
      image: 'https://cdn.shopify.com/s/files/1/0833/9275/8095/files/orange_headphone.jpg?v=1763519435',
    },
    {
      id: 'Gray',
      label: 'Gray',
      image: 'https://cdn.shopify.com/s/files/1/0833/9275/8095/files/grey_headphone.jpg?v=1763519436',
    },
    {
      id: 'Black',
      label: 'Black',
      image: 'https://cdn.shopify.com/s/files/1/0833/9275/8095/files/black_headphone.jpg?v=1763519436',
    },
  ] satisfies ProductVariant[],
  quickSpecs: [
    { icon: 'battery', label: '40-Hour Battery Life' },
    { icon: 'anc', label: 'Active Noise Cancellation 2.0' },
    { icon: 'sound', label: 'Adaptive Sound Balance' },
  ] as const,
} as const;

export const TECHNICAL_SPECS = [
  {
    id: 'Design',
    title: 'Design',
    groups: [
      {
        heading: 'Headphones dimensions',
        rows: [
          { label: 'Height', value: '173.25 MM' },
          { label: 'Width', value: '75.0 MM' },
          { label: 'Depth', value: '188.14 MM' },
        ],
      },
      {
        heading: 'Headphones weight',
        rows: [{ label: 'Weight', value: '312 G' }],
      },
    ],
  },
  {
    id: 'Sound',
    title: 'Sound',
    groups: [
      {
        heading: 'Audio hardware',
        rows: [
          { label: 'Drivers', value: '40 MM DYNAMIC / 16 Ω' },
          { label: 'RF', value: '20 HZ – 40 KHZ' },
          { label: 'Diaphragm', value: 'PU' },
        ],
      },
    ],
  },
  {
    id: 'Battery',
    title: 'Battery',
    groups: [
      {
        heading: 'Power & charging',
        rows: [
          { label: 'Battery type', value: 'RECHARGEABLE LITHIUM-ION' },
          { label: 'Capacity', value: '1200 MAH' },
          { label: 'Charging', value: 'TYPE-C WIRED CHARGING-TO-FULL TIME 120 MINS' },
        ],
      },
    ],
  },
  {
    id: 'Noise Cancellation',
    title: 'Noise Cancellation',
    groups: [
      {
        heading: 'Adaptive ANC',
        rows: [
          { label: 'Technology', value: 'REAL-TIME ADAPTIVE ANC' },
          { label: 'Depth', value: 'UP TO 42 DB' },
        ],
      },
    ],
  },
] as const;

export const NAV_MENU_LINKS = [
  { label: 'Home', href: '#hero' },
  { label: 'About Us', href: '#morae-sound' },
  { label: 'Support', href: '#features' },
  { label: 'Terms', href: '#buy-now' },
  { label: '404', href: '#footer' },
] as const;

export const HERO_DATA = {
  videoUrl: 'https://framerusercontent.com/assets/iY1BCP5FyWY82MDYFCryWcgyBc.mp4',
  posterUrl: 'https://framerusercontent.com/images/mfDP7ms7UDYTKfFZVLEqUhsuY.png?width=1378&height=780',
  headline: 'Silence speaks louder when design refuses to explain itself.',
  scrollLabel: '[Scroll]',
  subcopy: 'In a world full of noise, silence became a choice.',
  ctaLabel: 'Buy Now',
  floatLeft: 'Designed to feel nothing — and that’s what makes it real.',
  floatRight: 'Distortion in clarity',
} as const;

export const HIGHLIGHTS_DATA = {
  eyebrow: 'Highlights',
  title: 'Transparent glass. Bold color. Pure experience.',
  description:
    'Focused details that showcase MORAE’s precision, material clarity, and intentional design.',
  footnote: '® No office. Global reach.',
  cards: [
    {
      id: 'clarity',
      caption: 'The Beauty of Clarity',
      image: 'https://framerusercontent.com/images/kFgORTWUAzRCUNIBJjiNILHS7s.jpg?width=1024&height=1024',
    },
    {
      id: 'shell',
      caption: 'Transparent Acoustic Shell',
      image: 'https://framerusercontent.com/images/bQHk75CFuU7vzdqEYEPLLU8uZF4.png?width=1728&height=2304',
    },
    {
      id: 'foam',
      caption: 'Ultra-Soft Memory Foam',
      image: 'https://framerusercontent.com/images/mcKpc36B3h8aeq2KyDwvu86o.jpg?width=1024&height=1024',
    },
  ],
} as const;

export const MORAE_SOUND_DATA = {
  eyebrow: 'MORAE Sound',
  statement:
    'Sound is not just heard — it moves through you. It breathes, it glows, it becomes part of who you are.',
} as const;

export const EDITORIAL_IMAGES_DATA = [
  {
    id: 'orange-studio',
    alt: 'Model wearing MORAE headphones in orange studio',
    image: 'https://framerusercontent.com/images/h9ZyECjIhhyZcA59c8A3K9x7A.jpg?width=1024&height=802',
    width: 557,
    height: 366,
  },
  {
    id: 'concrete-bw',
    alt: 'Model wearing MORAE headphones in concrete courtyard',
    image: 'https://framerusercontent.com/images/x2KHSYfCpMyTYFyni7NlmZazE.jpg?width=3371&height=2460',
    width: 362,
    height: 524,
  },
  {
    id: 'glowing-desk',
    alt: 'MORAE glowing translucent orange headphones on stone surface',
    image: 'https://framerusercontent.com/images/2kUSCbhbaJO8whXSrqk7sZ0tQ.png?width=2048&height=2048',
    width: 408,
    height: 604,
  },
] as const;

export const FEATURES_DATA = {
  heroBanner: {
    image: 'https://framerusercontent.com/images/qXyUnAMXZ6gpVZyxlFzA79Ts7Fg.jpg?width=2076&height=1024',
    alt: 'a man wearing headphone sitting on a cube chair',
  },
  items: [
    {
      index: '[1]',
      title: '/   Active Noise Cancellation Pro',
      description: 'Silence shaped, not forced. Blocks chaos, keeps the calm exactly where it belongs.',
      image: 'https://framerusercontent.com/images/ysr5pLyAsJmusgUtVIPaoDYiU.png?scale-down-to=2048&width=1728&height=2304',
      alt: 'Active Noise Cancellation Pro',
    },
    {
      index: '[2]',
      title: '/   Transparent Awareness Mode',
      description: 'When silence needs awareness. Hear the world blend softly with your sound.',
      image: 'https://framerusercontent.com/images/ROVwzYkZf83wY75USKEtSQXEjw.png?scale-down-to=2048&width=1728&height=2304',
      alt: 'Transparent Awareness Mode',
    },
    {
      index: '[3]',
      title: '/   40-Hour Extended Battery Life',
      description: 'Time bends quietly. Power that lasts long enough to forget it’s there.',
      image: 'https://framerusercontent.com/images/nuNEJifFnfrW8rI99vw7E5dgxk.png?width=2048&height=2048',
      alt: '40-Hour Extended Battery Life',
    },
    {
      index: '[4]',
      title: '/   Intuitive Touch Controls',
      description: 'No buttons. Just gestures. Smooth, natural, and quietly precise.',
      image: 'https://framerusercontent.com/images/qs3ficn1Ew7erAlmaFD2ApqAlUw.png?scale-down-to=2048&width=1728&height=2304',
      alt: 'Intuitive Touch Controls',
    },
    {
      index: '[5]',
      title: '/   Adaptive Smart Sound Balance',
      description: 'Every space has a tone. It learns and adjusts — always in tune with you.',
      image: 'https://framerusercontent.com/images/fMOCySHVgrqpuBciWRpDtoiYwRY.jpg?scale-down-to=2048&width=1728&height=2304',
      alt: 'Adaptive Smart Sound Balance',
    },
  ],
} as const;

export const VIDEO_SECTION_DATA = {
  videoUrl: 'https://framerusercontent.com/assets/h3iJyoJz4JVnXDvfJto7HyGi68.mp4',
  caption: 'Moments That Matter',
} as const;

export const TESTIMONIALS_DATA = {
  eyebrow: 'Testimonials',
  title: 'Hear it from those who listen deeply.',
  footnote: '/  Precision built. Ships globally.',
  row1: [
    { quote: 'It feels like the world finally learned to whisper.', author: '— Noah Patel' },
    { quote: 'Every note sounds personal, like it knows who’s listening.', author: '— Amira Collins' },
    { quote: 'I stopped checking the battery. It just never seems to die.', author: '— Lucas Meyer' },
    { quote: 'Touch feels natural — almost like the headphones read your mind.', author: '— Elena Rossi' },
    { quote: 'Noise cancellation so gentle, you forget it’s working.', author: '— David Kim' },
  ],
  row2: [
    { quote: 'You don’t realize how much chaos you carry until it takes it away.', author: '— Noah Alvarez' },
    { quote: 'Every touch, every pause — like it understands how I move and listen.', author: '— Mara Jensen' },
    { quote: 'The design doesn’t ask for attention, but it quietly owns the moment.', author: '— Daniel Krüger' },
    { quote: 'Not louder. Just clearer. It reminded me why I love music.', author: '— Aya Nakamura' },
    { quote: 'There’s something beautiful about how it disappears and lets the sound exist.', author: '— Ethan Morales' },
    { quote: 'Every sound has space to breathe — it’s like the world pauses just for the music.', author: '— Lena Hoffmann' },
  ],
} as const;

export const FOOTER_DATA = {
  brand: 'MORAE®',
  displayImage: 'https://framerusercontent.com/images/fW5fCdA3xQJj5ptc4pahcEU5mTE.png?scale-down-to=2048&width=3136&height=491',
  displayAlt: 'Build for quiet clarity',
  links: [
    { label: 'Home', href: '#hero' },
    { label: 'About', href: '#morae-sound' },
    { label: 'Support', href: '#features' },
    { label: 'Terms', href: '#buy-now' },
    { label: '404', href: '#footer' },
  ],
  socials: [
    { label: 'YOUTUBE', href: 'https://youtube.com' },
    { label: 'INSTAGRAM', href: 'https://instagram.com' },
    { label: 'X', href: 'https://x.com' },
    { label: 'FACEBOOK', href: 'https://facebook.com' },
  ],
} as const;
