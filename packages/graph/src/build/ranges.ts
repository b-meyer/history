// Year ranges for drawing claims on the map: missing ends filled, open ends resolved.
import { parseEdtf, PRESENT_YEAR, type YearBounds } from '../dates.ts';
import type { Graph } from '../load.ts';

export type Range = { start: number; end: number };
export type Bounds = { start: number | null; end: number | null };

/** Fills a missing end from the other one; null when neither is known. */
export function closed({ start, end }: Bounds): Range | null {
  if (start === null && end === null) return null;
  return { start: start ?? end ?? 0, end: end ?? start ?? 0 };
}

/** Each entity's closing year: the latest end of its dated `closed` claims. */
export type Closings = Map<string, number>;

export function closingsOf(graph: Graph): Closings {
  const closings: Closings = new Map();
  for (const [id, entity] of graph.entities) {
    for (const claim of entity.claims) {
      if (claim.predicate !== 'closed' || claim.when === undefined) continue;
      const bounds = parseEdtf(claim.when);
      const end = bounds === null ? null : closed(bounds)?.end;
      if (end === undefined || end === null) continue;
      closings.set(id, Math.max(end, closings.get(id) ?? end));
    }
  }
  return closings;
}

/**
 * A claim's dated range. An open end (`1282/..`) runs to the subject's closing year, else to
 * the present; every other missing end is filled from the other one, as `closed` does.
 */
export function rangeOf(bounds: YearBounds, subject: string, closings: Closings): Range | null {
  if (bounds.openEnd && bounds.start !== null) {
    const end = closings.get(subject) ?? PRESENT_YEAR;
    return { start: bounds.start, end: Math.max(bounds.start, end) };
  }
  return closed(bounds);
}
