export type GalleryPhoto = {
  id: string;
  hash: string;
  src: string;
  alt: string;
  title: string;
  blurb: string;
  span?: 'wide' | 'tall';
  /** His age in whole months when the photo was taken; null = not yet dated. */
  ageMonths: number | null;
  /** 'camera' = from the photo's own capture date; 'inferred' = from what the photo shows (e.g. a milestone cake). */
  dateSource: 'camera' | 'inferred' | null;
};

export const HERO_PHOTO: GalleryPhoto = {
  id: 'eight-months',
  ageMonths: 8,
  dateSource: 'inferred',
  hash: 'eb2fc3c03fcf7dda19201f118a0df39a',
  src: '/images/eight-months.png',
  title: 'Eight-month studio set',
  alt: 'Trayaksh celebrating eight months with a styled milestone cake and soft studio lighting',
  blurb: 'Styled milestone portrait with props and warm natural light.',
};

/** Curated gallery: unbranded clothing first (what casting wants to see), branded lifestyle frames after. */
export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: 'tummy-time',
    ageMonths: 5,
    dateSource: 'camera',
    hash: '9c873b814c92784d49324375d7c24b68',
    src: '/images/tummy-time.png',
    title: 'Morning tummy time',
    alt: 'Trayaksh smiling during tummy time on a patterned blanket',
    blurb: 'Bright candid expression for parenting brands.',
  },
  {
    id: 'bed-smile-grey-hoodie',
    ageMonths: 3,
    dateSource: 'camera',
    hash: 'b8a3485f19649a13f80f02aead15eb16',
    src: '/images/bed-smile-grey-hoodie.png',
    title: 'Bedtime smile',
    alt: 'Trayaksh smiling on a white bed in a grey and cream hoodie set',
    blurb: 'Soft morning light and joyful expression.',
  },
  {
    id: 'playpen-peekaboo',
    ageMonths: 6,
    dateSource: 'camera',
    hash: 'ce8f4a398cc2dfeac808a60b4fd09711',
    src: '/images/playpen-peekaboo.png',
    title: 'Playpen peek-a-boo',
    alt: 'Trayaksh smiling in a playpen with a peek-a-boo book',
    blurb: 'Playful at-home moment with colourful toys.',
  },
  {
    id: 'home-lifestyle',
    ageMonths: 6,
    dateSource: 'camera',
    hash: 'd54f496597fe59f6caf825061e4c2a71',
    src: '/images/home-lifestyle.png',
    title: 'At-home candid',
    alt: 'Trayaksh at home with a guardian in soft window light',
    blurb: 'Domestic setting with natural interaction.',
  },
  {
    id: 'traditional-yellow-kurta',
    ageMonths: 4,
    dateSource: 'inferred',
    hash: '27c299241a11572b977550ff9642f939',
    src: '/images/traditional-yellow-kurta.png',
    title: 'Traditional celebration',
    alt: 'Trayaksh in a yellow floral kurta at an outdoor festive event',
    blurb: 'Cultural celebration styling with vibrant colour.',
  },
  {
    id: 'coastal-lifestyle',
    ageMonths: 6,
    dateSource: 'inferred',
    hash: '8629075201023608fadd6ea1de301f7d',
    src: '/images/coastal-lifestyle.png',
    title: 'Coastal family lifestyle',
    alt: 'Trayaksh held at a coastal viewpoint overlooking the sea',
    blurb: 'Seaside backdrop with guardian-led framing.',
  },
  {
    id: 'family-pebble-beach',
    ageMonths: null,
    dateSource: null,
    hash: '1e26e9e35c4cd24417b95b6b5ae6088d',
    src: '/images/family-pebble-beach.png',
    title: 'Pebble beach family day',
    alt: 'Trayaksh with family on a pebble beach in a GAP hoodie',
    blurb: 'Coastal family portrait in bright daylight.',
  },
  {
    id: 'family-celebration',
    ageMonths: 5,
    dateSource: 'camera',
    hash: '4a7e97948f7da1cfb5b43004d3e9c15a',
    src: '/images/family-celebration.png',
    title: 'Family celebration',
    alt: 'Trayaksh with family gathered around a celebration cake indoors',
    blurb: 'Warm indoor group moment.',
    span: 'wide',
  },
  {
    id: 'hastings-editorial',
    ageMonths: 6,
    dateSource: 'camera',
    hash: '8c850d98ac6a89298b9715306dbeba4f',
    src: '/images/hastings-editorial.png',
    title: 'Hastings coastal editorial',
    alt: 'Trayaksh laughing outdoors in a GAP hoodie at Hastings Contemporary',
    blurb: 'Location-led storytelling with authentic joy.',
    span: 'wide',
  },
  {
    id: 'tommy-hilfiger-sofa',
    ageMonths: null,
    dateSource: null,
    hash: 'f1e03afc83f9ce264e826d47d002b725',
    src: '/images/tommy-hilfiger-sofa.png',
    title: 'Tommy Hilfiger loungewear',
    alt: 'Trayaksh seated on a sofa wearing a navy Tommy Hilfiger sweatshirt',
    blurb: 'Relaxed seated pose with clear logo visibility.',
    span: 'tall',
  },
  {
    id: 'outdoor-puffer',
    ageMonths: null,
    dateSource: null,
    hash: '845bad4655eb3ff4997013e7b3660033',
    src: '/images/outdoor-puffer.png',
    title: 'Cold-weather outerwear',
    alt: 'Trayaksh in a blue Adidas puffer jacket outdoors on a sunny day',
    blurb: 'Daylight outerwear with strong colour blocking.',
  },
  {
    id: 'car-seat-adidas',
    ageMonths: null,
    dateSource: null,
    hash: 'c5d197f5fbadbd349ed0c2fd9b24704b',
    src: '/images/car-seat-adidas.png',
    title: 'Car seat candid',
    alt: 'Trayaksh smiling in a car seat wearing Adidas tracksuit with plush toy',
    blurb: 'Travel-ready lifestyle frame with natural smile.',
  },
  {
    id: 'formal-blazer-portrait',
    ageMonths: 6,
    dateSource: 'camera',
    hash: '3975eb64b60830e47be8e5aae619c128',
    src: '/images/formal-blazer-portrait.png',
    title: 'Formal day portrait',
    alt: 'Trayaksh held by a guardian in formal attire outdoors',
    blurb: 'Event-ready framing with playful expression.',
  },
  {
    id: 'birthday-candid',
    ageMonths: 7,
    dateSource: 'inferred',
    hash: 'cedd4264e1579e6734a5d7430366c371',
    src: '/images/birthday-candid.png',
    title: 'Birthday milestone candid',
    alt: 'Trayaksh reaching toward a birthday cake with a number seven candle',
    blurb: 'In-motion celebration energy.',
  },
  {
    id: 'bear-hoodie-north-face',
    ageMonths: null,
    dateSource: null,
    hash: 'e873e237b0692b9cb8c222b7397c62c5',
    src: '/images/bear-hoodie-north-face.png',
    title: 'Bear hoodie moment',
    alt: 'Trayaksh smiling in a fuzzy bear-eared hoodie held against a brick wall',
    blurb: 'Cosy outerwear with warm candid smile.',
  },
  {
    id: 'adidas-portrait-indoor',
    ageMonths: null,
    dateSource: null,
    hash: 'bc3837094db13af40054342270e7c5c0',
    src: '/images/adidas-portrait-indoor.png',
    title: 'Adidas tracksuit portrait',
    alt: 'Trayaksh in a light blue Adidas sweatshirt indoors',
    blurb: 'Close portrait with clear brand marks.',
  },
];

export function uniqueByHash(photos: GalleryPhoto[]): GalleryPhoto[] {
  const seen = new Set<string>();
  return photos.filter((photo) => {
    if (seen.has(photo.hash)) return false;
    seen.add(photo.hash);
    return true;
  });
}
