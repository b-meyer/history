// Manichaeism, 240–1000+ (Phase 3 step 2): the church spreading from Mesopotamia west to Carthage and
// Rome and east to the Turfan oasis and Tang China. Views as in expectations.ts.
import type { Check } from './expectations.ts';

const MED = '20,37,4';
const NEAR_EAST = '50,32,3.4';
const ASIA = '95,25,3';

export const MANICHAEISM_CHECKS: Check[] = [
  {
    year: 280,
    view: NEAR_EAST,
    traditions: ['manichaeism'],
    stays: [{ entity: 'manichaean-church', places: ['seleucia-ctesiphon'] }],
  },
  {
    year: 378,
    view: MED,
    traditions: ['manichaeism'],
    stays: [{ entity: 'manichaean-church', places: ['carthage', 'rome'], all: true }],
  },
  {
    year: 820,
    view: ASIA,
    traditions: ['manichaeism'],
    stays: [{ entity: 'manichaean-church', places: ['kocho', 'chang-an'], all: true }],
  },
  {
    year: 1020,
    view: ASIA,
    traditions: ['manichaeism'],
    stays: [{ entity: 'manichaean-church', places: ['kocho', 'quanzhou'], all: true }],
  },
];

/** Manichaeism's records: the tradition, its church and its founder. */
export const MANICHAEISM_RECORDS: string[] = ['manichaeism', 'manichaean-church', 'mani'];

/** Places added for Manichaeism's stays. */
export const MANICHAEISM_PLACES: string[] = [
  'kocho',
  'chang-an',
  'luoyang',
  'quanzhou',
  'gundeshapur',
];
