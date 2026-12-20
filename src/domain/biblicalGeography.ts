import {
  BIBLICAL_JOURNEYS,
  BIBLICAL_PLACES,
  type BiblicalGeoRegion,
  type BiblicalJourney,
  type BiblicalPlace,
} from "@/data/knowledge/biblical-geography-atlas";

const PLACE_BY_ID = new Map<string, BiblicalPlace>(
  BIBLICAL_PLACES.map((p) => [p.id, p])
);

const JOURNEY_BY_ID = new Map<string, BiblicalJourney>(
  BIBLICAL_JOURNEYS.map((j) => [j.id, j])
);

export function getBiblicalPlace(id: string): BiblicalPlace | undefined {
  return PLACE_BY_ID.get(id);
}

export function getBiblicalJourney(id: string): BiblicalJourney | undefined {
  return JOURNEY_BY_ID.get(id);
}

export function getPlacesForJourney(journeyId: string): BiblicalPlace[] {
  const journey = JOURNEY_BY_ID.get(journeyId);
  if (!journey) return [];
  return journey.stops
    .map((s) => PLACE_BY_ID.get(s.placeId))
    .filter((p): p is BiblicalPlace => Boolean(p));
}

export function filterBiblicalPlaces(options: {
  region?: BiblicalGeoRegion | "ALL";
  query?: string;
} = {}): BiblicalPlace[] {
  const { region = "ALL", query = "" } = options;
  const q = query.trim().toLowerCase();
  return BIBLICAL_PLACES.filter((p) => {
    if (region !== "ALL" && p.region !== region) return false;
    if (!q) return true;
    return [p.nameKa, p.nameEn, p.modernKa, p.modernEn, p.summaryKa, p.summaryEn]
      .join(" ")
      .toLowerCase()
      .includes(q);
  });
}

export function getBiblicalGeographyStats() {
  const totalStops = BIBLICAL_JOURNEYS.reduce((acc, j) => acc + j.stops.length, 0);
  return {
    totalJourneys: BIBLICAL_JOURNEYS.length,
    totalPlaces: BIBLICAL_PLACES.length,
    totalStops,
  };
}
