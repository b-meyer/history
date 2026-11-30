import { DEFAULT_WINDOW, isVisible } from 'map/timeFilter';

/** The parts of public/data/map.json the checks read (graph's MapData). */
export type MapJson = {
  places: Record<string, { name: string; coords: [number, number] }>;
  entities: { id: string; type: string; name: string; color?: string }[];
  stays: { entity: string; place: string; color?: string; start: number; end: number }[];
};

/** Places an entity shows at in year t, under the map's default window. */
export function shownAt(map: MapJson, entity: string, t: number): string[] {
  return map.stays
    .filter((stay) => stay.entity === entity && isVisible(stay, t, DEFAULT_WINDOW))
    .map((stay) => stay.place);
}

/**
 * Whether a tradition is coloured in year t: some stay drawn in the tradition entity's colour is in
 * the window. A school draws in its tradition's colour (graph's colorOf), so this counts its schools.
 */
export function coloured(map: MapJson, tradition: string, t: number): boolean {
  const color = map.entities.find((entity) => entity.id === tradition)?.color?.toLowerCase();
  if (color === undefined) return false;
  return map.stays.some(
    (stay) => stay.color?.toLowerCase() === color && isVisible(stay, t, DEFAULT_WINDOW),
  );
}
