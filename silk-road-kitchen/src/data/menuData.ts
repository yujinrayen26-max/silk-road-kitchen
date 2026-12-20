import { MenuItem } from './models';

// Mock data: no server in the first version (see specs/tech-stack.md)
export const MENU: MenuItem[] = [
  new MenuItem('plov', 'Plov', 'Plov', 55000, 60, 'Rice with lamb, carrots and chickpeas, cooked in a kazan.', require('../../assets/dishes/plov.png')),
  new MenuItem('achichuk', 'Achichuk salad', 'Salads', 18000, 10, 'Tomatoes, onion and chili, sliced thin.', require('../../assets/dishes/achichuk.png')),
  new MenuItem('olivier', 'Olivier salad', 'Salads', 22000, 10, 'Classic salad with potato, egg and chicken.', require('../../assets/dishes/olivier.png')),
  new MenuItem('lagman', 'Lagman', 'Mains', 48000, 25, 'Hand-pulled noodles in a rich beef and vegetable soup.', require('../../assets/dishes/lagman.png')),
  new MenuItem('manti', 'Manti', 'Mains', 45000, 40, 'Steamed dumplings with lamb and onion.', require('../../assets/dishes/manti.png')),
  new MenuItem('shashlik', 'Shashlik', 'Mains', 42000, 30, 'Grilled lamb skewers with onion.', require('../../assets/dishes/shashlik.png')),
  new MenuItem('samsa', 'Samsa', 'Mains', 15000, 20, 'Baked pastry with meat, fresh from the tandoor.', require('../../assets/dishes/samsa.png')),
  new MenuItem('tea', 'Green tea', 'Drinks', 10000, 5, 'A pot of green tea.', require('../../assets/dishes/tea.png')),
  new MenuItem('compote', 'Compote', 'Drinks', 12000, 5, 'Cold dried-fruit compote.', require('../../assets/dishes/compote.png')),
];

export const CATEGORIES = ['Plov', 'Salads', 'Mains', 'Drinks'] as const;
