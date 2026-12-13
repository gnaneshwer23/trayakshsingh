// Discounted complete sets. Each is a Stripe Payment Link whose metadata site_id
// matches a key in private/bundles.json, which lists the books the buyer receives.
// "value" is what the same books cost bought one by one.
export interface Bundle {
  id: string;
  name: string;
  count: number;
  price: number;
  value: number;
  blurb: string;
  covers: string[]; // product ids whose covers are fanned on the card
  prefix: string; // product ids in this set start with this ('' = every printable)
  href: string;
}

export const BUNDLES: Bundle[] = [
  {
    id: 'fy-complete',
    name: 'TRAYAKSH: The First Year, Complete Edition',
    count: 3,
    price: 9.99,
    value: 15.97,
    blurb: 'For parents: all three books in one PDF. The pregnancy, the first year, and the toolkit of guides and trackers.',
    covers: ['fy-before-him', 'fy-complete', 'fy-first-year'],
    prefix: 'fy-',
    href: 'https://buy.stripe.com/6oU00caS03ATf506dKb7y1T',
  },
  {
    id: 'bundle-milestones',
    name: 'Big Moments: complete set',
    count: 38,
    price: 24.99,
    value: 132.62,
    blurb: 'Every milestone picture book: potty, teeth, nursery, a new baby, the dentist and more.',
    covers: ['bm-1', 'bm-2', 'bm-3'],
    prefix: 'bm-',
    href: 'https://buy.stripe.com/bJe3coaS03AT4qmfOkb7y1P',
  },
  {
    id: 'bundle-stories',
    name: 'Story Books: complete set',
    count: 20,
    price: 14.99,
    value: 69.8,
    blurb: 'All 20 first picture stories with simple, repeating words to read aloud.',
    covers: ['story-1', 'story-2', 'story-3'],
    prefix: 'story-',
    href: 'https://buy.stripe.com/7sY9AMgckc7pf50cC8b7y1Q',
  },
  {
    id: 'bundle-colouring',
    name: 'My First Colouring Book: complete set',
    count: 51,
    price: 19.99,
    value: 152.49,
    blurb: 'All 51 colouring books, big bold pictures with extra-thick lines, in A4 and US Letter.',
    covers: ['colour-1', 'colour-2', 'colour-3'],
    prefix: 'colour-',
    href: 'https://buy.stripe.com/aFa6oA3py9ZhaOK0Tqb7y1R',
  },
  {
    id: 'bundle-little-hands',
    name: 'Little Hands Colouring Club: complete set',
    count: 8,
    price: 12.99,
    value: 27.92,
    blurb: 'All 8 cosy themed colouring books for ages 3–8: capybaras, axolotls, space, dinosaurs, towns and the sea.',
    covers: ['lh-1', 'lh-7', 'lh-8'],
    prefix: 'lh-',
    href: 'https://buy.stripe.com/6oU8wIaS07R91eagSob7y26',
  },
  {
    id: 'bundle-everything',
    name: 'The Whole Shelf',
    count: 121,
    price: 49.99,
    value: 406.79,
    blurb: 'Every children’s printable in the shop: milestones, stories, both colouring series and baby learning.',
    covers: ['bm-1', 'story-1', 'colour-1'],
    prefix: '',
    href: 'https://buy.stripe.com/cNi5kwaS0dbt4qm7hOb7y1S',
  },
];

export const gbp = (n: number) => `£${n.toFixed(2)}`;
export const saving = (b: Bundle) => Math.floor((1 - b.price / b.value) * 100);

/** The series set a printable belongs to (not The Whole Shelf), if any. */
export function setFor(productId: string): Bundle | undefined {
  return BUNDLES.find((b) => b.prefix && b.id !== productId && productId.startsWith(b.prefix));
}
