"use client";

export type AtlasEventName =
  | "cover_enter"
  | "atlas_node_inspect"
  | "atlas_shortest_path"
  | "atlas_knockout_toggle"
  | "bible66_book_select"
  | "crossref_lookup"
  | "ai_researcher_ask"
  | "export_trigger"
  | "share_action";

export type AtlasEventProps = Record<string, string | number | boolean | undefined>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: AtlasEventProps }) => void;
    dataLayer?: Array<Record<string, unknown>>;
    __LOGOS_ATLAS_EVENTS__?: Array<{ event: AtlasEventName; props?: AtlasEventProps; ts: number }>;
  }
}

/**
 * Privacy-first event emitter supporting Plausible Analytics, GA4 dataLayer (Consent Mode v2 friendly),
 * and an in-memory debug ring buffer (zero cookies, zero PII).
 */
export function trackEvent(event: AtlasEventName, props?: AtlasEventProps): void {
  if (typeof window === "undefined") return;

  try {
    if (typeof window.plausible === "function") {
      window.plausible(event, props ? { props } : undefined);
    }

    if (Array.isArray(window.dataLayer)) {
      window.dataLayer.push({
        event,
        ...props,
      });
    }

    if (!Array.isArray(window.__LOGOS_ATLAS_EVENTS__)) {
      window.__LOGOS_ATLAS_EVENTS__ = [];
    }
    window.__LOGOS_ATLAS_EVENTS__.push({ event, props, ts: Date.now() });
    if (window.__LOGOS_ATLAS_EVENTS__.length > 100) {
      window.__LOGOS_ATLAS_EVENTS__.shift();
    }
  } catch {
    // Never block UX on telemetry errors
  }
}
