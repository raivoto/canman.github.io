import { CategoryL1 } from '../types';

export const CATEGORIES: CategoryL1[] = [
  {
    id: 'soe-ja-trikoopesu',
    name: 'Soe Pesu & Trikoopesu',
    subcategories: [
      { id: 'soe-pesu', name: 'Soe pesu & Termopesu' },
      { id: 'trikoopesu', name: 'Trikoopesu & Alusrõivad' },
    ],
  },
  {
    id: 'spordiroivad',
    name: 'Spordirõivad & Aktiivrõivad',
    subcategories: [
      { id: 'kompressioon-ja-jooks', name: 'Kompressioon & Funktsionaalpesu' },
      { id: 'treeningriided', name: 'Treeningriided & Retuusid' },
    ],
  },
  {
    id: 'oemblusteenused',
    name: 'Tootmine & Alltöövõtt',
    subcategories: [
      { id: 'seeriatootmine-ja-allhange', name: 'Seeriatootmine & Alltöövõtt' },
      { id: 'eritellimusoomblus', name: 'Eritellimusõmblus' },
      { id: 'tolmukotid-hulgi', name: 'Tolmukottide hulgitellimused' },
    ],
  },
  {
    id: 'koogitekstiil',
    name: 'Köögikomplektid & Tekstiil',
    subcategories: [
      { id: 'koogikomplektid', name: 'Pajalapid & Kindad' },
      { id: 'polled-ja-ratikud', name: 'Põlled & Rätikud' },
    ],
  },
  {
    id: 'kodutekstiil',
    name: 'Kodutekstiil & Kardinad',
    subcategories: [
      { id: 'voodipesukomplektid', name: 'Voodipesukomplektid' },
      { id: 'linad-ja-padjapuurid', name: 'Linad & Padjapüürid' },
      { id: 'laudlinad-ja-koogitekstiil', name: 'Laudlinad & Linikud' },
    ],
  },
];
