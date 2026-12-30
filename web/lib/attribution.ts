/** First-touch ad attribution persisted for 90 days, plus last-touch click IDs. */

export const ATTRIBUTION_STORAGE_KEY = 'dratlanta_attribution';
export const ATTRIBUTION_COOKIE = 'dratlanta_attribution';
export const ATTRIBUTION_TTL_MS = 90 * 24 * 60 * 60 * 1000;

export const CLICK_ID_KEYS = ['gclid', 'gbraid', 'wbraid', 'ttclid', 'fbclid', 'msclkid'] as const;
export const UTM_KEYS = ['utm_source', 'utm_medium', 'utm_campaign', 'utm_term', 'utm_content'] as const;
export const ATTRIBUTION_QUERY_KEYS = [...CLICK_ID_KEYS, ...UTM_KEYS, 'landing_page', 'referrer'] as const;

export type ClickIdKey = (typeof CLICK_ID_KEYS)[number];
export type UtmKey = (typeof UTM_KEYS)[number];
export type AttributionQueryKey = (typeof ATTRIBUTION_QUERY_KEYS)[number];

export type AttributionFields = Partial<Record<AttributionQueryKey, string>>;

export type AttributionState = {
  first: AttributionFields & { captured_at: number };
  lastClick: Partial<Record<ClickIdKey, string>> & { captured_at?: number };
};

const MAX_VALUE = 500;

function clean(value: string | null | undefined): string | undefined {
  if (!value) return undefined;
  const trimmed = value.trim().slice(0, MAX_VALUE);
  if (!trimmed || /[\u0000-\u001F\u007F]/.test(trimmed)) return undefined;
  return trimmed;
}

function readCookie(name: string): string | null {
  if (typeof document === 'undefined') return null;
  const parts = document.cookie.split(';');
  for (const part of parts) {
    const [rawKey, ...rest] = part.trim().split('=');
    if (rawKey === name) {
      try { return decodeURIComponent(rest.join('=')); } catch { return rest.join('='); }
    }
  }
  return null;
}

function writeCookie(name: string, value: string) {
  if (typeof document === 'undefined') return;
  const secure = window.location.protocol === 'https:' ? '; Secure' : '';
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; Max-Age=${Math.floor(ATTRIBUTION_TTL_MS / 1000)}; SameSite=Lax${secure}`;
}

function parseState(raw: string | null): AttributionState | null {
  if (!raw) return null;
  try {
    const parsed = JSON.parse(raw) as AttributionState;
    if (!parsed?.first || typeof parsed.first.captured_at !== 'number') return null;
    if (Date.now() - parsed.first.captured_at > ATTRIBUTION_TTL_MS) return null;
    return parsed;
  } catch {
    return null;
  }
}

export function readAttribution(): AttributionState | null {
  if (typeof window === 'undefined') return null;
  try {
    const fromStorage = parseState(window.localStorage.getItem(ATTRIBUTION_STORAGE_KEY));
    if (fromStorage) return fromStorage;
  } catch { /* private mode */ }
  return parseState(readCookie(ATTRIBUTION_COOKIE));
}

function persist(state: AttributionState) {
  const raw = JSON.stringify(state);
  try { window.localStorage.setItem(ATTRIBUTION_STORAGE_KEY, raw); } catch { /* private mode */ }
  writeCookie(ATTRIBUTION_COOKIE, raw);
}

function currentClickIds(params: URLSearchParams): Partial<Record<ClickIdKey, string>> {
  const out: Partial<Record<ClickIdKey, string>> = {};
  for (const key of CLICK_ID_KEYS) {
    const value = clean(params.get(key));
    if (value) out[key] = value;
  }
  return out;
}

function currentUtms(params: URLSearchParams): Partial<Record<UtmKey, string>> {
  const out: Partial<Record<UtmKey, string>> = {};
  for (const key of UTM_KEYS) {
    const value = clean(params.get(key));
    if (value) out[key] = value;
  }
  return out;
}

function externalReferrer(): string | undefined {
  const referrer = clean(document.referrer);
  if (!referrer) return undefined;
  try {
    if (new URL(referrer).origin === window.location.origin) return undefined;
  } catch { return referrer; }
  return referrer;
}

/** Capture URL click IDs / UTMs, landing path, and referrer. First touch is sticky for 90 days. */
export function captureAttribution(): AttributionState {
  const params = new URLSearchParams(window.location.search);
  const existing = readAttribution();
  const clickIds = currentClickIds(params);
  const now = Date.now();

  const first = existing?.first ?? {
    ...clickIds,
    ...currentUtms(params),
    landing_page: clean(window.location.pathname) || '/',
    referrer: externalReferrer(),
    captured_at: now,
  };

  const lastClick = Object.keys(clickIds).length
    ? { ...existing?.lastClick, ...clickIds, captured_at: now }
    : (existing?.lastClick ?? {});

  const state: AttributionState = { first, lastClick };
  persist(state);
  return state;
}

/** Values to append to the HighLevel iframe. UTMs / landing / referrer are first-touch; click IDs prefer last-touch. */
export function attributionQuery(): AttributionFields {
  const state = typeof window === 'undefined' ? null : (readAttribution() ?? captureAttribution());
  if (!state) return {};
  const out: AttributionFields = {};
  for (const key of UTM_KEYS) {
    const value = clean(state.first[key]);
    if (value) out[key] = value;
  }
  const landing = clean(state.first.landing_page);
  if (landing) out.landing_page = landing;
  const referrer = clean(state.first.referrer);
  if (referrer) out.referrer = referrer;
  for (const key of CLICK_ID_KEYS) {
    const value = clean(state.lastClick[key]) || clean(state.first[key]);
    if (value) out[key] = value;
  }
  return out;
}

export function withAttributionParams(baseUrl: string): string {
  const url = new URL(baseUrl);
  const values = attributionQuery();
  for (const [key, value] of Object.entries(values)) {
    if (value) url.searchParams.set(key, value);
  }
  return url.toString();
}
