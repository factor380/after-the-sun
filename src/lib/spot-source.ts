/**
 * First-touch attribution for a new spot.
 *
 * The browser stores a short token set. The server accepts only that same
 * shape. A full URL, a query string, or an address is never kept.
 */

export const SPOT_SOURCE_STORAGE_KEY = "ats-spot-source";
export const SPOT_SOURCE_MAX_LENGTH = 100;
export const SPOT_SOURCE_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

const SOURCE_TOKEN = /^[a-z0-9._-]+$/;
const SOURCE_KEYS = [
  "utm_source",
  "utm_medium",
  "utm_campaign",
  "referrer_host",
] as const;

export type SpotSourceKey = (typeof SOURCE_KEYS)[number];

export type SpotSourceFields = {
  utm_source: string | null;
  utm_medium: string | null;
  utm_campaign: string | null;
  referrer_host: string | null;
};

export type StoredSpotSource = SpotSourceFields & { ts: number };

export type SourceTouch = {
  search: string;
  referrer: string;
  currentHost: string;
  now: number;
};

/** Lowercase, trim, cut to 100 characters, then keep only `[a-z0-9._-]`. */
export function sanitizeSourceToken(value: unknown): string | null {
  if (typeof value !== "string") return null;
  const normalized = value.trim().toLowerCase().slice(0, SPOT_SOURCE_MAX_LENGTH);
  if (!SOURCE_TOKEN.test(normalized)) return null;
  return normalized;
}

/**
 * One stored field. `null` means empty. `undefined` means the value is
 * present and not a token, so the whole source must be dropped.
 */
function readSourceField(value: unknown): string | null | undefined {
  if (value == null) return null;
  if (typeof value !== "string") return undefined;
  if (value.trim() === "") return null;
  return sanitizeSourceToken(value) ?? undefined;
}

function emptySource(): SpotSourceFields {
  return {
    utm_source: null,
    utm_medium: null,
    utm_campaign: null,
    referrer_host: null,
  };
}

function hasSourceValue(source: SpotSourceFields): boolean {
  return SOURCE_KEYS.some((key) => source[key] !== null);
}

/**
 * Strict read of a create-request `source` object.
 * An invalid field drops the whole object. The spot itself still validates.
 */
export function readSpotSource(value: unknown): SpotSourceFields | undefined {
  if (!value || typeof value !== "object" || Array.isArray(value)) return undefined;
  const record = value as Record<string, unknown>;
  const source = emptySource();
  for (const key of SOURCE_KEYS) {
    const field = readSourceField(record[key]);
    if (field === undefined) return undefined;
    source[key] = field;
  }
  if (source.referrer_host && isAuthRedirectHost(source.referrer_host)) {
    source.referrer_host = null;
  }
  return hasSourceValue(source) ? source : undefined;
}

/**
 * Sign-in hosts. `accounts.google.com`, a country accounts host such as
 * `accounts.google.co.il`, and the YouTube cookie bounce `accounts.youtube.com`.
 * Search hosts (`www.google.com`, `www.google.co.il`) do not match.
 */
const GOOGLE_SIGN_IN_HOST =
  /^accounts\.google\.(?:[a-z]{2}|com(?:\.[a-z]{2})?|co\.[a-z]{2})$/;

/**
 * Hostname of `NEXT_PUBLIC_SUPABASE_URL`.
 * Direct property access so the client bundle inlines the public URL.
 */
function configuredSupabaseAuthHost(): string | null {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  if (typeof supabaseUrl !== "string" || supabaseUrl.trim() === "") return null;
  try {
    return sanitizeSourceToken(new URL(supabaseUrl).hostname);
  } catch {
    return null;
  }
}

/**
 * True when this host is part of the Google sign-in return, not a visit.
 * The account page starts that navigation, and redirects keep its origin as
 * `document.referrer`. The project auth host is the other hop.
 */
function isAuthRedirectHost(host: string): boolean {
  if (host === "accounts.youtube.com" || GOOGLE_SIGN_IN_HOST.test(host)) return true;
  const supabaseHost = configuredSupabaseAuthHost();
  return supabaseHost !== null && host === supabaseHost;
}

/**
 * Hostname of another site, or null. The path and query are discarded.
 * Google sign-in hosts and this project's Supabase auth host are null.
 * A search referrer such as www.google.com is kept.
 */
export function externalReferrerHost(referrer: string, currentHost: string): string | null {
  if (!referrer) return null;
  let hostname = "";
  try {
    hostname = new URL(referrer).hostname;
  } catch {
    return null;
  }
  const host = sanitizeSourceToken(hostname);
  if (!host) return null;
  const current = sanitizeSourceToken(currentHost.split(":")[0] ?? "");
  if (current && host === current) return null;
  if (isAuthRedirectHost(host)) return null;
  return host;
}

/** What this page load would store if nothing was saved yet. */
export function sourceFromLanding(touch: SourceTouch): StoredSpotSource | null {
  const params = new URLSearchParams(
    touch.search.startsWith("?") ? touch.search.slice(1) : touch.search,
  );
  let sawUtm = false;
  const source = emptySource();
  for (const [key, value] of params) {
    const name = key.toLowerCase();
    if (!name.startsWith("utm_")) continue;
    sawUtm = true;
    if (name !== "utm_source" && name !== "utm_medium" && name !== "utm_campaign") continue;
    if (source[name]) continue;
    source[name] = sanitizeSourceToken(value);
  }
  const referrerHost = externalReferrerHost(touch.referrer, touch.currentHost);
  if (!sawUtm && !referrerHost) return null;
  if (referrerHost) source.referrer_host = referrerHost;
  if (!hasSourceValue(source)) return null;
  return { ...source, ts: touch.now };
}

export function parseStoredSpotSource(raw: string | null): StoredSpotSource | null {
  if (!raw) return null;
  let parsed: unknown;
  try {
    parsed = JSON.parse(raw);
  } catch {
    return null;
  }
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) return null;
  const record = parsed as Record<string, unknown>;
  if (typeof record.ts !== "number" || !Number.isFinite(record.ts)) return null;
  const source = readSpotSource({
    utm_source: record.utm_source ?? null,
    utm_medium: record.utm_medium ?? null,
    utm_campaign: record.utm_campaign ?? null,
    referrer_host: record.referrer_host ?? null,
  });
  if (!source) return null;
  return { ...source, ts: record.ts };
}

/**
 * The value to write, or null when storage must stay as it is.
 * A record younger than 30 days is never replaced.
 */
export function nextStoredSource(
  existingRaw: string | null,
  touch: SourceTouch,
): StoredSpotSource | null {
  const existing = parseStoredSpotSource(existingRaw);
  if (existing && touch.now - existing.ts < SPOT_SOURCE_MAX_AGE_MS) return null;
  return sourceFromLanding(touch);
}

export function captureFirstTouchSource(input?: {
  storage?: Pick<Storage, "getItem" | "setItem"> | null;
  search?: string;
  referrer?: string;
  currentHost?: string;
  now?: number;
}): void {
  const storage =
    input?.storage === undefined
      ? typeof localStorage === "undefined"
        ? null
        : localStorage
      : input.storage;
  if (!storage) return;

  const search = input?.search ?? (typeof window === "undefined" ? "" : window.location.search);
  const referrer = input?.referrer ?? (typeof document === "undefined" ? "" : document.referrer);
  const currentHost =
    input?.currentHost ?? (typeof window === "undefined" ? "" : window.location.hostname);
  const now = input?.now ?? Date.now();

  try {
    const next = nextStoredSource(storage.getItem(SPOT_SOURCE_STORAGE_KEY), {
      search,
      referrer,
      currentHost,
      now,
    });
    if (!next) return;
    storage.setItem(SPOT_SOURCE_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // A blocked or full store must not break the page. The spot still saves.
  }
}

/** Fields to send with create. Expired rows are still sent until a new touch replaces them. */
export function readSpotSourceForSubmit(
  storage?: Pick<Storage, "getItem"> | null,
): SpotSourceFields | undefined {
  const store =
    storage === undefined
      ? typeof localStorage === "undefined"
        ? null
        : localStorage
      : storage;
  if (!store) return undefined;
  try {
    const stored = parseStoredSpotSource(store.getItem(SPOT_SOURCE_STORAGE_KEY));
    if (!stored) return undefined;
    return {
      utm_source: stored.utm_source,
      utm_medium: stored.utm_medium,
      utm_campaign: stored.utm_campaign,
      referrer_host: stored.referrer_host,
    };
  } catch {
    return undefined;
  }
}

/** Admin line: `facebook / group / hiking-israel-20261209`, or `google.com`. */
export function formatAdminSpotSource(source: {
  sourceUtmSource?: string | null;
  sourceUtmMedium?: string | null;
  sourceUtmCampaign?: string | null;
  sourceReferrerHost?: string | null;
}): string | null {
  const parts = [
    source.sourceUtmSource,
    source.sourceUtmMedium,
    source.sourceUtmCampaign,
  ].flatMap((value) => {
    const token = sanitizeSourceToken(value);
    return token ? [token] : [];
  });
  if (parts.length > 0) return parts.join(" / ");
  return sanitizeSourceToken(source.sourceReferrerHost);
}
