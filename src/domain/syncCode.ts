export const SYNC_STORAGE_KEYS = [
  "logos-atlas-bible-plan-v1",
  "logos-atlas-bible-notes-v1",
  "logos-atlas-courses-v1",
  "logos-atlas-quiz-best-v1",
  "logos_atlas_notebook_v1",
  "logos_atlas_bible_heatmap_v1",
  "logos_atlas_srs_v1",
  "logos_atlas_quote_arena_best_v1",
] as const;

export interface LogosSyncPayload {
  v: 9;
  ts: number;
  data: Record<string, string>;
}

const PREFIX = "LOGOS9-";

function utf8ToBase64(str: string): string {
  const bytes = new TextEncoder().encode(str);
  let binary = "";
  for (let i = 0; i < bytes.length; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToUtf8(b64: string): string {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

/** Encodes a study state object into a compact, passwordless, UTF-8 safe sync code. */
export function encodeSyncCode(data: Record<string, string>): string {
  const payload: LogosSyncPayload = {
    v: 9,
    ts: Date.now(),
    data,
  };
  return `${PREFIX}${utf8ToBase64(JSON.stringify(payload))}`;
}

/** Decodes a LOGOS9 sync code; returns null if malformed or untrusted. */
export function decodeSyncCode(code: string): LogosSyncPayload | null {
  try {
    const trimmed = code.trim();
    if (!trimmed.startsWith(PREFIX)) return null;
    const raw = base64ToUtf8(trimmed.slice(PREFIX.length));
    const parsed = JSON.parse(raw) as LogosSyncPayload;
    if (
      !parsed ||
      parsed.v !== 9 ||
      typeof parsed.data !== "object" ||
      parsed.data === null ||
      Array.isArray(parsed.data)
    ) {
      return null;
    }
    const allowed = new Set<string>(SYNC_STORAGE_KEYS);
    const cleanData: Record<string, string> = {};
    for (const [k, v] of Object.entries(parsed.data)) {
      if (allowed.has(k) && typeof v === "string") {
        cleanData[k] = v;
      }
    }
    return { v: 9, ts: Number(parsed.ts) || Date.now(), data: cleanData };
  } catch {
    return null;
  }
}

export function collectLocalStudyState(): Record<string, string> {
  const out: Record<string, string> = {};
  if (typeof window === "undefined") return out;
  for (const key of SYNC_STORAGE_KEYS) {
    try {
      const val = localStorage.getItem(key);
      if (val !== null) out[key] = val;
    } catch {
      // Ignore storage access errors
    }
  }
  return out;
}

export function applyLocalStudyState(data: Record<string, string>): number {
  if (typeof window === "undefined") return 0;
  let applied = 0;
  for (const [key, val] of Object.entries(data)) {
    try {
      localStorage.setItem(key, val);
      applied++;
    } catch {
      // Ignore
    }
  }
  return applied;
}
