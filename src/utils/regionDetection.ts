import { RegionCode } from '../types';

export const REGION_STORAGE_KEY = 'sy_portfolio_region';
export const GEO_IP_CACHE_KEY = 'sy_portfolio_geoip_cache';
const GEO_IP_CACHE_TTL_MS = 6 * 60 * 60 * 1000; // 6 hours per browser session
const DEFAULT_GEO_IP_TIMEOUT_MS = 2500;

const INDIA_TIMEZONES = new Set([
  'Asia/Kolkata',
  'Asia/Calcutta',
]);

const CANADA_TIMEZONE_PREFIXES = [
  'America/Toronto',
  'America/Vancouver',
  'America/Edmonton',
  'America/Winnipeg',
  'America/Halifax',
  'America/St_Johns',
  'America/Regina',
  'America/Moncton',
  'America/Montreal',
  'America/Whitehorse',
  'America/Yellowknife',
  'America/Iqaluit',
  'America/Thunder_Bay',
  'America/Nipigon',
  'America/Rainy_River',
  'America/Glace_Bay',
  'America/Goose_Bay',
  'America/Swift_Current',
  'America/Dawson',
  'America/Dawson_Creek',
  'America/Fort_Nelson',
  'America/Cambridge_Bay',
  'America/Rankin_Inlet',
  'America/Resolute',
  'America/Atikokan',
  'America/Blanc-Sablon',
  'America/Creston',
  'America/Inuvik',
  'America/Pangnirtung',
  'Canada/',
];

export interface RegionDetectionInput {
  search?: string;
  hash?: string;
  storedRegion?: string | null;
  cachedGeoRegion?: string | null;
  timeZone?: string;
  languages?: readonly string[];
  timezoneOffsetMinutes?: number;
}

export interface GeoIpProvider {
  name: string;
  url: string;
  extractCountryCode: (payload: unknown) => string | null;
}

function readStringField(payload: unknown, key: string): string | null {
  if (!payload || typeof payload !== 'object') return null;
  const value = (payload as Record<string, unknown>)[key];
  return typeof value === 'string' && value.trim().length > 0 ? value.trim() : null;
}

/**
 * Free, zero-API-key, HTTPS + CORS-enabled Geo-IP providers compatible with static GitHub Pages.
 * Ordered by reliability and rate-limit generosity.
 */
export const GEO_IP_PROVIDERS: readonly GeoIpProvider[] = [
  {
    name: 'geojs',
    url: 'https://get.geojs.io/v1/ip/country.json',
    extractCountryCode: (payload) => readStringField(payload, 'country'),
  },
  {
    name: 'country.is',
    url: 'https://api.country.is/',
    extractCountryCode: (payload) => readStringField(payload, 'country'),
  },
  {
    name: 'ipwho.is',
    url: 'https://ipwho.is/',
    extractCountryCode: (payload) => {
      if (payload && typeof payload === 'object' && (payload as Record<string, unknown>).success === false) {
        return null;
      }
      return readStringField(payload, 'country_code');
    },
  },
];

export function parseRegionToken(raw: string | null | undefined): RegionCode | null {
  if (!raw) return null;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'ca' || normalized === 'canada' || normalized === 'na') {
    return 'CA';
  }
  if (normalized === 'in' || normalized === 'india') {
    return 'IN';
  }
  return null;
}

/**
 * Maps an ISO 3166-1 alpha-2 country code from Geo-IP into one of the two portfolio editions.
 * Visitors physically located in India receive 'IN'; visitors in Canada or other international
 * markets receive 'CA'. Returns null for malformed/empty country codes.
 */
export function mapCountryCodeToRegion(countryCode: string | null | undefined): RegionCode | null {
  if (!countryCode) return null;
  const normalized = countryCode.trim().toUpperCase();
  if (!/^[A-Z]{2}$/.test(normalized)) {
    return null;
  }
  return normalized === 'IN' ? 'IN' : 'CA';
}

/**
 * Returns the region if the visitor supplied an explicit URL override (?region=, #/ca, #/in)
 * or previously saved a manual preference in localStorage. When non-null, Geo-IP must NOT override it.
 */
export function getExplicitRegionOverride(
  input: Pick<RegionDetectionInput, 'search' | 'hash' | 'storedRegion'>,
): RegionCode | null {
  // 1. Explicit URL query param (?region=ca or ?region=in) takes top priority
  if (input.search) {
    try {
      const params = new URLSearchParams(input.search);
      const fromQuery = parseRegionToken(params.get('region') || params.get('market') || params.get('loc'));
      if (fromQuery) return fromQuery;
    } catch {
      // Ignore malformed query string
    }
  }

  // 2. Explicit hash prefix (#/ca or #/in)
  if (input.hash) {
    const cleanHash = input.hash.replace(/^#\/?/, '').split(/[?#]/)[0];
    const fromHash = parseRegionToken(cleanHash);
    if (fromHash) return fromHash;
  }

  // 3. Previously selected manual preference
  return parseRegionToken(input.storedRegion);
}

export function detectRegion(input: RegionDetectionInput): RegionCode {
  // 1-3. Explicit URL override or manual user choice
  const explicit = getExplicitRegionOverride(input);
  if (explicit) return explicit;

  // 4. Cached Geo-IP result from current session (beats locale/timezone heuristics)
  const fromGeoCache = parseRegionToken(input.cachedGeoRegion);
  if (fromGeoCache) return fromGeoCache;

  // 5. Browser IANA Timezone (instant fallback before/without Geo-IP)
  const tz = input.timeZone || '';
  if (INDIA_TIMEZONES.has(tz)) {
    return 'IN';
  }
  if (CANADA_TIMEZONE_PREFIXES.some((prefix) => tz === prefix || tz.startsWith(prefix))) {
    return 'CA';
  }

  // 6. Browser Locale preferences
  const langs = input.languages || [];
  for (const lang of langs) {
    const lower = lang.toLowerCase();
    if (lower.endsWith('-in') || lower === 'hi' || lower === 'mr' || lower === 'ta' || lower === 'te' || lower === 'kn') {
      return 'IN';
    }
    if (lower.endsWith('-ca')) {
      return 'CA';
    }
  }

  // 7. UTC offset fallback (-330 minutes = UTC+5:30 IST; positive offsets >= 180 = Americas)
  if (typeof input.timezoneOffsetMinutes === 'number') {
    if (input.timezoneOffsetMinutes === -330) {
      return 'IN';
    }
    if (input.timezoneOffsetMinutes >= 180 && input.timezoneOffsetMinutes <= 540) {
      return 'CA';
    }
  }

  // Default to Canada/North America for international visitors
  return 'CA';
}

function readCachedGeoRegion(): RegionCode | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.sessionStorage.getItem(GEO_IP_CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as { region?: string; timestamp?: number };
    if (
      typeof parsed.timestamp === 'number' &&
      Date.now() - parsed.timestamp < GEO_IP_CACHE_TTL_MS
    ) {
      return parseRegionToken(parsed.region);
    }
  } catch {
    // Ignore storage or JSON errors
  }
  return null;
}

function writeCachedGeoRegion(region: RegionCode): void {
  if (typeof window === 'undefined') return;
  try {
    window.sessionStorage.setItem(
      GEO_IP_CACHE_KEY,
      JSON.stringify({ region, timestamp: Date.now() }),
    );
  } catch {
    // Ignore storage restrictions
  }
}

export function hasBrowserRegionOverride(): boolean {
  if (typeof window === 'undefined') return false;
  let storedRegion: string | null = null;
  try {
    storedRegion = window.localStorage.getItem(REGION_STORAGE_KEY);
  } catch {
    storedRegion = null;
  }
  return (
    getExplicitRegionOverride({
      search: window.location.search,
      hash: window.location.hash,
      storedRegion,
    }) !== null
  );
}

export function detectBrowserRegion(): RegionCode {
  if (typeof window === 'undefined') return 'CA';

  let storedRegion: string | null = null;
  try {
    storedRegion = window.localStorage.getItem(REGION_STORAGE_KEY);
  } catch {
    storedRegion = null;
  }

  let timeZone = '';
  try {
    timeZone = Intl.DateTimeFormat().resolvedOptions().timeZone || '';
  } catch {
    timeZone = '';
  }

  const languages =
    typeof navigator !== 'undefined'
      ? navigator.languages && navigator.languages.length > 0
        ? navigator.languages
        : navigator.language
          ? [navigator.language]
          : []
      : [];

  return detectRegion({
    search: window.location.search,
    hash: window.location.hash,
    storedRegion,
    cachedGeoRegion: readCachedGeoRegion(),
    timeZone,
    languages,
    timezoneOffsetMinutes: new Date().getTimezoneOffset(),
  });
}

export interface GeoIpLookupOptions {
  fetchImpl?: typeof fetch;
  providers?: readonly GeoIpProvider[];
  timeoutMs?: number;
  signal?: AbortSignal;
}

/**
 * Queries free, no-API-key Geo-IP endpoints in order until one returns a valid ISO-2 country code.
 * Fails silently and returns null if all providers fail, timeout, or are blocked by privacy extensions.
 */
export async function lookupGeoIpRegion(
  options: GeoIpLookupOptions = {},
): Promise<RegionCode | null> {
  const fetchFn = options.fetchImpl ?? (typeof fetch === 'function' ? fetch : undefined);
  if (!fetchFn) return null;

  const providers = options.providers ?? GEO_IP_PROVIDERS;
  const timeoutMs = options.timeoutMs ?? DEFAULT_GEO_IP_TIMEOUT_MS;

  for (const provider of providers) {
    if (options.signal?.aborted) return null;

    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    const onExternalAbort = () => controller.abort();
    options.signal?.addEventListener('abort', onExternalAbort, { once: true });

    try {
      const response = await fetchFn(provider.url, {
        method: 'GET',
        headers: { Accept: 'application/json' },
        signal: controller.signal,
      });

      if (!response.ok) continue;

      const payload: unknown = await response.json();
      const countryCode = provider.extractCountryCode(payload);
      const mapped = mapCountryCodeToRegion(countryCode);
      if (mapped) {
        return mapped;
      }
    } catch {
      // Try next provider on timeout, network failure, or CORS/ad-blocker block
    } finally {
      clearTimeout(timer);
      options.signal?.removeEventListener('abort', onExternalAbort);
    }
  }

  return null;
}

/**
 * Browser entry point: checks session cache first, then queries free Geo-IP providers.
 * Skips network calls entirely when an explicit URL param or manual user override is present.
 */
export async function resolveBrowserGeoIpRegion(
  signal?: AbortSignal,
): Promise<RegionCode | null> {
  if (typeof window === 'undefined') return null;
  if (hasBrowserRegionOverride()) return null;

  const cached = readCachedGeoRegion();
  if (cached) return cached;

  const resolved = await lookupGeoIpRegion({ signal });
  if (resolved) {
    writeCachedGeoRegion(resolved);
  }
  return resolved;
}

export function persistRegionChoice(region: RegionCode): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(REGION_STORAGE_KEY, region);
  } catch {
    // Ignore storage quota / privacy mode restrictions
  }
  try {
    const url = new URL(window.location.href);
    url.searchParams.set('region', region.toLowerCase());
    window.history.replaceState({}, '', url.toString());
  } catch {
    // Ignore history API restrictions in sandboxed frames
  }
}

export function buildRegionShareUrl(region: RegionCode): string {
  if (typeof window === 'undefined') return `?region=${region.toLowerCase()}`;
  const url = new URL(window.location.href);
  url.searchParams.set('region', region.toLowerCase());
  url.hash = '';
  return url.toString();
}
