import { Product } from './types';

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Ethereal Diamond Solitaire',
    price: 1250,
    category: 'Ring',
    material: 'Gold',
    image: 'https://picsum.photos/id/106/800/800', // Abstract light/soft
    description: 'A timeless 18k gold band crowned with a brilliant-cut solitaire diamond. Perfect for marking life\'s most precious moments.',
    bestseller: true,
  },
  {
    id: '2',
    name: 'Lunar Pearl Drop',
    price: 450,
    category: 'Earrings',
    material: 'Silver',
    image: 'https://picsum.photos/id/111/800/800', // Vintage car styling but good texture
    description: 'Freshwater pearls suspended from delicate sterling silver chains. Elegant movement with every turn of the head.',
  },
  {
    id: '3',
    name: 'Golden Hour Chain',
    price: 890,
    category: 'Necklace',
    material: 'Gold',
    image: 'https://picsum.photos/id/152/800/800', // Floral/purple pattern
    description: 'A heavy woven gold chain that captures the warmth of the sunset. Statement piece that works day or night.',
    bestseller: true,
  },
  {
    id: '4',
    name: 'Rose Quartz Signet',
    price: 320,
    category: 'Ring',
    material: 'Rose Gold',
    image: 'https://picsum.photos/id/118/800/800',
    description: 'A modern take on the classic signet ring, featuring a soft pink rose quartz set in brushed rose gold.',
  },
  {
    id: '5',
    name: 'Celestial Cuff',
    price: 550,
    category: 'Bracelet',
    material: 'Gold',
    image: 'https://picsum.photos/id/146/800/800',
    description: 'Hammered gold finish with scattered diamond stars. An open cuff design for adjustable comfort.',
  },
  {
    id: '6',
    name: 'Midnight Sapphire Pendant',
    price: 1400,
    category: 'Necklace',
    material: 'Silver',
    image: 'https://picsum.photos/id/129/800/800',
    description: 'A deep blue sapphire surrounded by a halo of pave diamonds, suspended on a platinum chain.',
    bestseller: true,
  },
  {
    id: '7',
    name: 'Infinity Link Bracelet',
    price: 680,
    category: 'Bracelet',
    material: 'Rose Gold',
    image: 'https://picsum.photos/id/230/800/800',
    description: 'Interlocking rose gold loops symbolizing eternal connection. Polished to a high shine.',
  },
  {
    id: '8',
    name: 'Emerald Tear Drops',
    price: 920,
    category: 'Earrings',
    material: 'Gold',
    image: 'https://picsum.photos/id/211/800/800',
    description: 'Vibrant Colombian emeralds cut in a pear shape, set in 14k yellow gold bezels.',
  },
];

export const CATEGORIES = ['All', 'Ring', 'Necklace', 'Earrings', 'Bracelet'];
