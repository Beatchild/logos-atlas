import type { CanonMode, EngineMode, LensId, Locale, ThemeMode } from "./types";

export interface AtlasUrlState {
  node?: string;
  lens?: LensId;
  canon?: CanonMode;
  lang?: Locale;
  theme?: ThemeMode;
  engine?: EngineMode;
  from?: string;
  to?: string;
}

const VALID_LENSES = new Set<LensId>(["atlas", "debates", "reading", "artifacts", "studio"]);

export function parseAtlasUrlParams(search: string): AtlasUrlState {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search);
  const out: AtlasUrlState = {};

  const node = params.get("node")?.trim();
  if (node) out.node = node;

  const lens = params.get("lens")?.trim() as LensId | null;
  if (lens && VALID_LENSES.has(lens)) out.lens = lens;

  const canon = params.get("canon")?.trim();
  if (canon === "77") out.canon = 77;
  else if (canon === "66") out.canon = 66;

  const lang = params.get("lang")?.trim();
  if (lang === "ka" || lang === "en") out.lang = lang;

  const theme = params.get("theme")?.trim();
  if (theme === "dark" || theme === "light") out.theme = theme;

  const engine = params.get("engine")?.trim();
  if (engine === "circos" || engine === "bible66" || engine === "cosmos") out.engine = engine;

  const from = params.get("from")?.trim();
  const to = params.get("to")?.trim();
  if (from && to) {
    out.from = from;
    out.to = to;
  }

  return out;
}

export function buildAtlasUrlQuery(state: AtlasUrlState): string {
  const params = new URLSearchParams();
  if (state.node) params.set("node", state.node);
  if (state.lens && state.lens !== "atlas") params.set("lens", state.lens);
  if (state.canon && state.canon !== 77) params.set("canon", String(state.canon));
  if (state.lang && state.lang !== "ka") params.set("lang", state.lang);
  if (state.theme && state.theme !== "dark") params.set("theme", state.theme);
  if (state.engine && state.engine !== "circos") params.set("engine", state.engine);
  if (state.from && state.to) {
    params.set("from", state.from);
    params.set("to", state.to);
  }
  const str = params.toString();
  return str ? `?${str}` : "";
}
