// Map coverage from map.json: which traditions and stays the slider shows at each check year.
import { expect, test } from '@playwright/test';
import { formatYearParam } from 'map/url';
import { coloured, shownAt, type MapJson } from './coverage.ts';
import { CHECKS, KNOWN_GAPS, PLACES, RECORDS } from './expectations.ts';

const loaded: { map?: MapJson } = {};

/** map.json as beforeAll fetched it. */
function mapJson(): MapJson {
  if (loaded.map === undefined) throw new Error('map.json was not loaded');
  return loaded.map;
}

test.beforeAll(async ({ request }) => {
  const response = await request.get('/data/map.json');
  expect(response.ok()).toBe(true);
  loaded.map = (await response.json()) as MapJson;
});

for (const check of CHECKS) {
  test(`coverage at ${formatYearParam(check.year)}`, () => {
    const map = mapJson();
    for (const tradition of check.traditions) {
      expect.soft(coloured(map, tradition, check.year), `${tradition} coloured`).toBe(true);
    }
    for (const { entity, places, all } of check.stays ?? []) {
      const shown = shownAt(map, entity, check.year);
      const hit = places.filter((place) => shown.includes(place));
      const ok = all === true ? hit.length === places.length : hit.length > 0;
      expect
        .soft(ok, `${entity} at ${all === true ? 'all of' : 'one of'} ${places.join(', ')}`)
        .toBe(true);
    }
  });
}

for (const gap of KNOWN_GAPS) {
  const what = gap.tradition ?? gap.entity ?? '';
  test(`known gap: ${what} at ${formatYearParam(gap.year)}`, () => {
    const map = mapJson();
    const present =
      gap.tradition === undefined
        ? shownAt(map, what, gap.year).length > 0
        : coloured(map, gap.tradition, gap.year);
    expect(present, `${gap.why}; now covered, so move it from KNOWN_GAPS into CHECKS`).toBe(false);
  });
}

test('records and places are in map.json', () => {
  const map = mapJson();
  const ids = new Set(map.entities.map((entity) => entity.id));
  expect(RECORDS.filter((id) => !ids.has(id))).toEqual([]);
  expect(PLACES.filter((id) => !(id in map.places))).toEqual([]);
});
