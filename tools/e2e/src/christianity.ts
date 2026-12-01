// Christianity's streams, 100–1700 (Phase 3 step 1): the Early Church before Chalcedon, the eastern
// churches, and the Reformation's split by 1600. Views as in expectations.ts.
import type { Check } from './expectations.ts';

const MED = '20,37,4';
const NEAR_EAST = '50,32,3.4';
const EUROPE = '10,48,4';

export const CHRISTIANITY_CHECKS: Check[] = [
  {
    year: 200,
    view: MED,
    traditions: ['christianity'],
    stays: [{ entity: 'early-church', places: ['rome', 'alexandria'], all: true }],
  },
  {
    year: 300,
    view: MED,
    traditions: ['christianity'],
    stays: [{ entity: 'early-church', places: ['rome', 'alexandria', 'jerusalem'], all: true }],
  },
  {
    year: 790,
    view: NEAR_EAST,
    traditions: ['christianity'],
    stays: [
      { entity: 'church-of-the-east', places: ['baghdad'] },
      { entity: 'coptic-orthodoxy', places: ['alexandria'] },
    ],
  },
  {
    year: 1510,
    view: NEAR_EAST,
    traditions: ['christianity'],
    stays: [{ entity: 'armenian-apostolic', places: ['etchmiadzin', 'sis'], all: true }],
  },
  {
    year: 1610,
    view: EUROPE,
    traditions: ['christianity'],
    stays: [
      { entity: 'anglicanism', places: ['canterbury'] },
      { entity: 'roman-catholicism', places: ['rome'] },
    ],
  },
];

/** Christianity's records: the tradition, its schools and the people its pages link. */
export const CHRISTIANITY_RECORDS: string[] = [
  'christianity',
  'eastern-orthodoxy',
  'roman-catholicism',
  'oriental-orthodoxy',
  'church-of-the-east',
  'lutheranism',
  'reformed',
  'anglicanism',
  'early-church',
  'coptic-orthodoxy',
  'armenian-apostolic',
  'syrian-orthodoxy',
  'paul',
  'origen',
  'augustine',
  'martin-luther',
  'john-calvin',
];

/** Places added for Christianity's stays. */
export const CHRISTIANITY_PLACES: string[] = [
  'sis',
  'ephesus',
  'corinth',
  'thessalonica',
  'novgorod',
  'malabar',
  'mount-athos',
];
