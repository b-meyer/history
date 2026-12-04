// What the map must show, by year. Coverage is read from map.json, not from pixels: a tradition is
// coloured at a year when a stay drawn in its colour is inside the time window there.
import { BUDDHISM_CHECKS, BUDDHISM_PLACES, BUDDHISM_RECORDS } from './buddhism.ts';
import { CHRISTIANITY_CHECKS, CHRISTIANITY_PLACES, CHRISTIANITY_RECORDS } from './christianity.ts';
import { MANICHAEISM_CHECKS, MANICHAEISM_PLACES, MANICHAEISM_RECORDS } from './manichaeism.ts';

/** A view for the page check: "longitude,latitude,zoom", as the map's `v` parameter. */
type View = string;

export type Check = {
  /** Astronomical year (-449 is 450 BCE). */
  year: number;
  view: View;
  /** Tradition ids that must have at least one coloured stay in the window. */
  traditions: string[];
  /** Entities that must show at one of these places, or at all of them with `all`. */
  stays?: { entity: string; places: string[]; all?: true }[];
};

const MED: View = '20,37,4';
const LEVANT: View = '30,36,4';
const NEAR_EAST: View = '50,32,3.4';
const INDIA: View = '80,22,4';
const SOUTH_ASIA: View = '62,28,3.2';
const ASIA: View = '95,25,3';
const EUROPE: View = '10,48,4';
const PUNJAB: View = '75,30,5';

export const CHECKS: Check[] = [
  // Before the Common Era (history#37, #38).
  { year: -899, view: SOUTH_ASIA, traditions: ['hinduism'] },
  { year: -599, view: SOUTH_ASIA, traditions: ['hinduism'] },
  {
    year: -449,
    view: SOUTH_ASIA,
    traditions: ['hinduism', 'judaism', 'zoroastrianism', 'buddhism'],
  },
  {
    year: -249,
    view: SOUTH_ASIA,
    traditions: ['hinduism', 'judaism', 'zoroastrianism', 'buddhism', 'jainism'],
  },
  {
    year: -99,
    view: SOUTH_ASIA,
    traditions: ['hinduism', 'judaism', 'zoroastrianism', 'buddhism', 'jainism'],
  },
  // The Platonist corridor and the Mediterranean.
  { year: -379, view: MED, traditions: ['judaism'] },
  { year: 265, view: MED, traditions: ['judaism'] },
  { year: 450, view: LEVANT, traditions: ['christianity', 'judaism'] },
  { year: 600, view: LEVANT, traditions: ['christianity', 'islam', 'judaism'] },
  { year: 950, view: LEVANT, traditions: ['islam', 'judaism'] },
  { year: 1180, view: LEVANT, traditions: ['christianity', 'islam', 'judaism'] },
  { year: 1540, view: EUROPE, traditions: ['christianity'] },
  // South and East Asia.
  { year: 100, view: ASIA, traditions: ['buddhism'] },
  { year: 1000, view: INDIA, traditions: ['hinduism', 'buddhism'] },
  { year: 1520, view: INDIA, traditions: ['hinduism'] },
  // Sufism (history#35).
  {
    year: 800,
    view: NEAR_EAST,
    traditions: ['islam'],
    stays: [
      { entity: 'hasan-al-basri', places: ['basra'] },
      { entity: 'rabia', places: ['basra'] },
      { entity: 'sufism', places: ['basra', 'baghdad'], all: true },
    ],
  },
  {
    year: 850,
    view: NEAR_EAST,
    traditions: ['islam'],
    stays: [{ entity: 'junayd', places: ['baghdad'] }],
  },
  {
    year: 1230,
    view: NEAR_EAST,
    traditions: ['islam'],
    stays: [{ entity: 'ibn-arabi', places: ['murcia', 'mecca', 'damascus'], all: true }],
  },
  {
    year: 1250,
    view: NEAR_EAST,
    traditions: ['islam'],
    stays: [{ entity: 'rumi', places: ['konya'] }],
  },
  {
    year: 1500,
    view: NEAR_EAST,
    traditions: ['islam'],
    stays: [
      { entity: 'chishtiyya', places: ['fatehpur-sikri', 'delhi', 'ajmer'] },
      { entity: 'naqshbandiyya', places: ['herat', 'bukhara'] },
    ],
  },
  {
    year: 1700,
    view: PUNJAB,
    traditions: ['islam', 'hinduism', 'sikhi'],
    stays: [
      { entity: 'chishtiyya', places: ['fatehpur-sikri', 'ajmer', 'delhi'] },
      { entity: 'naqshbandiyya', places: ['delhi'] },
    ],
  },
  {
    year: 1900,
    view: PUNJAB,
    traditions: ['sikhi', 'islam'],
    stays: [
      { entity: 'qadiriyya', places: ['baghdad'] },
      { entity: 'shia', places: ['najaf'] },
      { entity: 'hanafi', places: ['constantinople'] },
      { entity: 'maliki', places: ['kairouan'] },
    ],
  },
  // Presence after the founding: open-ended stays run to the present.
  {
    year: 1800,
    view: NEAR_EAST,
    traditions: ['islam'],
    stays: [
      { entity: 'qadiriyya', places: ['baghdad'] },
      { entity: 'shia', places: ['najaf'] },
      { entity: 'hanafi', places: ['constantinople'] },
    ],
  },
  {
    year: 1600,
    view: ASIA,
    traditions: ['buddhism'],
    stays: [
      { entity: 'chan-zen', places: ['kyoto', 'kamakura'], all: true },
      { entity: 'pure-land', places: ['kyoto'] },
    ],
  },
  ...CHRISTIANITY_CHECKS,
  ...MANICHAEISM_CHECKS,
  ...BUDDHISM_CHECKS,
];

/**
 * Coverage the data doesn't have yet. Each must still be missing, so a change to it fails the run:
 * when one closes, move it into CHECKS.
 */
export const KNOWN_GAPS: { year: number; tradition?: string; entity?: string; why: string }[] = [
  { year: -899, tradition: 'judaism', why: 'Judaism has no stay before 515 BCE' },
  { year: -599, tradition: 'judaism', why: 'Judaism has no stay before 515 BCE' },
  { year: -449, tradition: 'jainism', why: 'Jainism has no stay before 300 BCE' },
  { year: 1500, entity: 'mevlevi', why: 'the Mevlevi order has no dated stay' },
  { year: 1700, entity: 'mevlevi', why: 'the Mevlevi order has no dated stay' },
];

/** Records each tradition's corridor added; each must be in map.json and have an /e/ page. */
export const RECORDS: string[] = [
  // Platonism
  'porphyry',
  'plotinus',
  // Before the Common Era
  'ashoka',
  'cyrus-decree',
  'cyrus-ii',
  'destruction-of-first-temple',
  'ezra',
  'first-buddhist-council',
  'israelite-religion',
  'judah-maccabee',
  'magi',
  'mahasamghika',
  'mahavira',
  'nirgranthas',
  'pharisees',
  'rigveda',
  'second-buddhist-council',
  'sthaviravada',
  'the-buddha',
  'theravada',
  'third-buddhist-council',
  'upanisads',
  'vedism-brahmanism',
  'zarathushtra',
  'jainism',
  'zoroastrianism',
  // Hinduism
  'vaisnavism',
  'sri-vaisnavism',
  'gaudiya-vaisnavism',
  'saivism',
  'saiva-siddhanta',
  'kashmir-saivism',
  'saktism',
  'advaita-vedanta',
  // Judaism
  'rabbinic-judaism',
  'sadducees',
  'essenes',
  'karaites',
  'kabbalah',
  'hasidism',
  'maimonides',
  'baal-shem-tov',
  'saadia-gaon',
  ...CHRISTIANITY_RECORDS,
  ...MANICHAEISM_RECORDS,
  ...BUDDHISM_RECORDS,
  // Islam and Sufism
  'islam',
  'sunni',
  'shia',
  'khawarij',
  'ismaili',
  'hanafi',
  'maliki',
  'shafii',
  'hanbali',
  'sufism',
  'qadiriyya',
  'chishtiyya',
  'naqshbandiyya',
  'mevlevi',
  'muhammad',
  'ali',
  'al-ghazali',
  'rumi',
  'ibn-arabi',
  'hasan-al-basri',
  'rabia',
  'junayd',
  // Sikhi
  'sikhi',
  'khalsa',
  'singh-sabha',
  'nanak',
  'arjan',
  'tegh-bahadur',
  'gobind-singh',
];

/** Places the corridors drew on; each must be in map.places and have an /e/ page. */
export const PLACES: string[] = [
  ...CHRISTIANITY_PLACES,
  ...MANICHAEISM_PLACES,
  ...BUDDHISM_PLACES,
  'metapontum',
  'anuradhapura',
  'babylon',
  'bethel',
  'elephantine',
  'mathura',
  'pasargadae',
  'persepolis',
  'rajgir',
  'samaria',
  'sanchi',
  'vaishali',
  'videha',
  'srirangam',
  'vrindavan',
  'puri',
  'navadvipa',
  'sringeri',
  'kanchipuram',
  'varanasi',
  'badrinath',
  'jerusalem',
  'qumran',
  'yavneh',
  'sura',
  'pumbedita',
  'fustat',
  'cordoba',
  'safed',
  'tiberias',
  'vilna',
  'mezhirich',
  'provence',
  'castile',
  'rome',
  'constantinople',
  'alexandria',
  'wittenberg',
  'geneva',
  'mecca',
  'medina',
  'basra',
  'baghdad',
  'damascus',
  'murcia',
  'konya',
  'delhi',
  'ajmer',
  'fatehpur-sikri',
  'herat',
  'bukhara',
  'amritsar',
  'anandpur',
];
