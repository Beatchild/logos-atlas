import type { AtlasNode } from "@/domain/types";
import { NODE_STORY_PROFILES } from "@/data/knowledge/node-stories";

export interface ResolvedNodeStory {
  isHandcrafted: boolean;
  whoStory: string;
  bigIdea: string;
  whyToday: string;
  funFact: string;
  termExplained?: string;
}

export function resolveNodeStory(
  node: AtlasNode,
  lang: "ka" | "en",
  incomingCount: number,
  outgoingCount: number
): ResolvedNodeStory {
  const custom = NODE_STORY_PROFILES[node.id];
  if (custom) {
    return {
      isHandcrafted: true,
      ...custom[lang],
    };
  }

  const loc = node[lang];
  if (lang === "ka") {
    return {
      isHandcrafted: false,
      whoStory: `${loc.name} (${node.year}, ${node.geo.ka}) — ${loc.subtitle}. ${loc.essence}`,
      bigIdea: loc.connections,
      whyToday: `${loc.tradition} ისტორიული და ფილოსოფიური თვალსაზრისით: ${loc.secular}`,
      funFact:
        incomingCount + outgoingCount > 0
          ? `ატლასში „${loc.shortName}“ პირდაპირ უკავშირდება ${incomingCount + outgoingCount} სხვა მოაზროვნესა და წიგნს სხვადასხვა საუკუნიდან — დააჭირე ქვემოთ ნებისმიერ ბარათს, რომ გაჰყვე იდეის მოგზაურობას.`
          : `ეს კვანძი ქმნის მნიშვნელოვან რგოლს 3,500-წლიანი აზროვნების რუკაზე (${node.geo.ka}).`,
      termExplained: loc.sources || undefined,
    };
  }

  return {
    isHandcrafted: false,
    whoStory: `${loc.name} (${node.year}, ${node.geo.en}) — ${loc.subtitle}. ${loc.essence}`,
    bigIdea: loc.connections,
    whyToday: `${loc.tradition} From a historical and philosophical lens: ${loc.secular}`,
    funFact:
      incomingCount + outgoingCount > 0
        ? `In this Atlas, ${loc.shortName} connects directly to ${incomingCount + outgoingCount} other thinkers and texts across centuries — click any link below to follow the trail.`
        : `A vital landmark on this 3,500-year map of human thought (${node.geo.en}).`,
    termExplained: loc.sources || undefined,
  };
}
