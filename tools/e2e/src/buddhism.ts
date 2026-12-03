// Buddhism, 200 BCE–1400 (Phase 3 step 3): the schools of the northwest and Sri Lanka, then East and
// Southeast Asia, from the Korean kingdoms to Japan, Tibet and the Tai kingdoms. Views as in
// expectations.ts.
import type { Check } from './expectations.ts';

const SOUTH_ASIA = '62,28,3.2';
const ASIA = '95,25,3';

export const BUDDHISM_CHECKS: Check[] = [
  {
    year: -199,
    view: SOUTH_ASIA,
    traditions: ['buddhism'],
    stays: [
      { entity: 'sarvastivada', places: ['gandhara', 'kashmir'], all: true },
      { entity: 'theravada', places: ['anuradhapura'] },
    ],
  },
  {
    year: 150,
    view: SOUTH_ASIA,
    traditions: ['buddhism'],
    stays: [{ entity: 'sarvastivada', places: ['kashmir'] }],
  },
  {
    year: 520,
    view: ASIA,
    traditions: ['buddhism'],
    stays: [
      { entity: 'mahayana', places: ['paekche', 'koguryo'], all: true },
      { entity: 'pure-land', places: ['xuanzhongsi'] },
      { entity: 'theravada', places: ['srikshetra'] },
    ],
  },
  {
    year: 700,
    view: ASIA,
    traditions: ['buddhism'],
    stays: [
      { entity: 'huayan', places: ['silla'] },
      { entity: 'vajrayana', places: ['nalanda'] },
      { entity: 'sarvastivada', places: ['kucha'] },
    ],
  },
  {
    year: 900,
    view: ASIA,
    traditions: ['buddhism'],
    stays: [
      { entity: 'tiantai', places: ['mount-hiei'] },
      { entity: 'shingon', places: ['mount-koya'] },
      { entity: 'chan-zen', places: ['silla'] },
      { entity: 'vajrayana', places: ['vikramasila'] },
    ],
  },
  {
    year: 1100,
    view: ASIA,
    traditions: ['buddhism'],
    stays: [
      { entity: 'tiantai', places: ['koryo'] },
      { entity: 'chan-zen', places: ['koryo'] },
      { entity: 'tibetan-buddhism', places: ['sakya'] },
    ],
  },
  {
    // Jōdo Shinshū's Kantō stay has no end, so it draws from its start through the window.
    year: 1300,
    view: ASIA,
    traditions: ['buddhism'],
    stays: [
      { entity: 'tibetan-buddhism', places: ['khanbaliq'] },
      { entity: 'theravada', places: ['sukhothai'] },
      { entity: 'chan-zen', places: ['kamakura'] },
      { entity: 'huayan', places: ['nara'] },
      { entity: 'jodo-shinshu', places: ['kanto'] },
    ],
  },
  {
    year: 1400,
    view: ASIA,
    traditions: ['buddhism'],
    stays: [
      { entity: 'tiantai', places: ['mount-hiei'] },
      { entity: 'theravada', places: ['chiang-mai', 'luang-prabang'], all: true },
    ],
  },
];

/** Buddhism's new records: the East Asian schools and their founders. */
export const BUDDHISM_RECORDS: string[] = [
  'tiantai',
  'huayan',
  'shingon',
  'nichiren-buddhism',
  'jodo-shinshu',
  'zhiyi',
  'fazang',
  'kukai',
  'nichiren',
  'shinran',
  'saicho',
  'bodhidharma',
];

/** Places added for Buddhism's stays. */
export const BUDDHISM_PLACES: string[] = [
  'dunhuang',
  'fujian',
  'gandhara',
  'kanto',
  'khanbaliq',
  'koguryo',
  'koryo',
  'kucha',
  'luang-prabang',
  'mount-hiei',
  'mount-koya',
  'mount-tiantai',
  'mount-wutai',
  'nara',
  'odantapuri',
  'paekche',
  'silla',
  'srivijaya',
  'thaton',
  'vietnam',
];
