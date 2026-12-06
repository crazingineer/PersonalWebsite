import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectRegion,
  GEO_IP_PROVIDERS,
  getExplicitRegionOverride,
  lookupGeoIpRegion,
  mapCountryCodeToRegion,
  parseRegionToken,
} from './regionDetection';

test('parseRegionToken recognizes Canada and India variants case-insensitively', () => {
  assert.equal(parseRegionToken('ca'), 'CA');
  assert.equal(parseRegionToken('CA'), 'CA');
  assert.equal(parseRegionToken('canada'), 'CA');
  assert.equal(parseRegionToken('NA'), 'CA');
  assert.equal(parseRegionToken('in'), 'IN');
  assert.equal(parseRegionToken('IN'), 'IN');
  assert.equal(parseRegionToken('India'), 'IN');
  assert.equal(parseRegionToken('  in  '), 'IN');
  assert.equal(parseRegionToken('uk'), null);
  assert.equal(parseRegionToken(''), null);
  assert.equal(parseRegionToken(null), null);
});

test('mapCountryCodeToRegion maps ISO-2 codes strictly and rejects malformed values', () => {
  assert.equal(mapCountryCodeToRegion('IN'), 'IN');
  assert.equal(mapCountryCodeToRegion('in'), 'IN');
  assert.equal(mapCountryCodeToRegion('CA'), 'CA');
  assert.equal(mapCountryCodeToRegion('US'), 'CA');
  assert.equal(mapCountryCodeToRegion('GB'), 'CA');
  assert.equal(mapCountryCodeToRegion(''), null);
  assert.equal(mapCountryCodeToRegion('IND'), null);
  assert.equal(mapCountryCodeToRegion('12'), null);
  assert.equal(mapCountryCodeToRegion(null), null);
});

test('explicit query parameters (?region=, ?market=, ?loc=) take top precedence', () => {
  assert.equal(
    detectRegion({
      search: '?region=in',
      storedRegion: 'CA',
      cachedGeoRegion: 'CA',
      timeZone: 'America/Toronto',
      languages: ['en-CA'],
      timezoneOffsetMinutes: 300,
    }),
    'IN',
  );

  assert.equal(
    detectRegion({
      search: '?region=ca',
      storedRegion: 'IN',
      cachedGeoRegion: 'IN',
      timeZone: 'Asia/Kolkata',
      languages: ['en-IN'],
      timezoneOffsetMinutes: -330,
    }),
    'CA',
  );

  assert.equal(
    detectRegion({
      search: '?market=india',
      timeZone: 'America/Vancouver',
    }),
    'IN',
  );

  assert.equal(
    detectRegion({
      search: '?loc=canada',
      timeZone: 'Asia/Kolkata',
    }),
    'CA',
  );
});

test('hash routes (#/in, #/ca) override stored preferences and browser signals', () => {
  assert.equal(
    detectRegion({
      hash: '#/in',
      storedRegion: 'CA',
      timeZone: 'America/Toronto',
    }),
    'IN',
  );

  assert.equal(
    detectRegion({
      hash: '#/ca',
      storedRegion: 'IN',
      timeZone: 'Asia/Kolkata',
    }),
    'CA',
  );
});

test('stored preference overrides geo-IP and browser timezone when URL does not specify region', () => {
  assert.equal(
    detectRegion({
      storedRegion: 'IN',
      cachedGeoRegion: 'CA',
      timeZone: 'America/Toronto',
    }),
    'IN',
  );

  assert.equal(
    detectRegion({
      storedRegion: 'CA',
      cachedGeoRegion: 'IN',
      timeZone: 'Asia/Kolkata',
    }),
    'CA',
  );
});

test('Geo-IP overrides Indian browser locale/timezone when visitor IP is actually in Canada', () => {
  assert.equal(
    detectRegion({
      cachedGeoRegion: 'CA',
      timeZone: 'Asia/Kolkata',
      languages: ['en-IN', 'hi'],
      timezoneOffsetMinutes: -330,
    }),
    'CA',
  );

  assert.equal(
    detectRegion({
      cachedGeoRegion: 'IN',
      timeZone: 'America/Toronto',
      languages: ['en-CA'],
      timezoneOffsetMinutes: 300,
    }),
    'IN',
  );
});

test('getExplicitRegionOverride distinguishes manual/URL overrides from auto-detection', () => {
  assert.equal(getExplicitRegionOverride({ search: '?region=ca' }), 'CA');
  assert.equal(getExplicitRegionOverride({ hash: '#/in' }), 'IN');
  assert.equal(getExplicitRegionOverride({ storedRegion: 'IN' }), 'IN');
  assert.equal(getExplicitRegionOverride({}), null);
});

test('IANA timezone accurately routes Indian and Canadian visitors as fallback', () => {
  assert.equal(detectRegion({ timeZone: 'Asia/Kolkata' }), 'IN');
  assert.equal(detectRegion({ timeZone: 'Asia/Calcutta' }), 'IN');
  assert.equal(detectRegion({ timeZone: 'America/Toronto' }), 'CA');
  assert.equal(detectRegion({ timeZone: 'America/Vancouver' }), 'CA');
  assert.equal(detectRegion({ timeZone: 'America/Edmonton' }), 'CA');
  assert.equal(detectRegion({ timeZone: 'Canada/Eastern' }), 'CA');
});

test('browser locale detects region when timezone is generic or unavailable', () => {
  assert.equal(detectRegion({ timeZone: 'UTC', languages: ['en-IN'] }), 'IN');
  assert.equal(detectRegion({ timeZone: 'UTC', languages: ['hi'] }), 'IN');
  assert.equal(detectRegion({ timeZone: 'UTC', languages: ['en-CA'] }), 'CA');
  assert.equal(detectRegion({ timeZone: 'UTC', languages: ['fr-CA'] }), 'CA');
});

test('UTC offset fallback resolves IST (-330) to IN and Americas offsets to CA', () => {
  assert.equal(detectRegion({ timeZone: '', languages: [], timezoneOffsetMinutes: -330 }), 'IN');
  assert.equal(detectRegion({ timeZone: '', languages: [], timezoneOffsetMinutes: 300 }), 'CA');
  assert.equal(detectRegion({ timeZone: '', languages: [], timezoneOffsetMinutes: 480 }), 'CA');
});

test('defaults safely to CA when no regional signals are available', () => {
  assert.equal(detectRegion({}), 'CA');
});

test('GEO_IP_PROVIDERS only use HTTPS endpoints without embedded API keys', () => {
  assert.equal(GEO_IP_PROVIDERS.length, 3);
  for (const provider of GEO_IP_PROVIDERS) {
    assert.ok(provider.url.startsWith('https://'), `${provider.name} must use HTTPS`);
    assert.doesNotMatch(provider.url, /key=|token=|apikey=/i);
  }
});

test('lookupGeoIpRegion uses primary GeoJS provider when available', async () => {
  const called: string[] = [];
  const mockFetch = (async (input: string | URL | Request) => {
    const url = String(input);
    called.push(url);
    return new Response(JSON.stringify({ country: 'CA', name: 'Canada' }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' },
    });
  }) as typeof fetch;

  const region = await lookupGeoIpRegion({ fetchImpl: mockFetch, timeoutMs: 500 });
  assert.equal(region, 'CA');
  assert.equal(called.length, 1);
  assert.equal(called[0], 'https://get.geojs.io/v1/ip/country.json');
});

test('lookupGeoIpRegion falls back through country.is and ipwho.is when earlier providers fail', async () => {
  const called: string[] = [];
  const mockFetch = (async (input: string | URL | Request) => {
    const url = String(input);
    called.push(url);
    if (url.includes('geojs.io')) {
      throw new Error('Blocked by extension');
    }
    if (url.includes('country.is')) {
      return new Response('Rate limited', { status: 429 });
    }
    if (url.includes('ipwho.is')) {
      return new Response(JSON.stringify({ success: true, country_code: 'IN' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    return new Response('{}', { status: 404 });
  }) as typeof fetch;

  const region = await lookupGeoIpRegion({ fetchImpl: mockFetch, timeoutMs: 500 });
  assert.equal(region, 'IN');
  assert.equal(called.length, 3);
});

test('lookupGeoIpRegion ignores ipwho.is error payloads and returns null when all providers fail', async () => {
  const mockFetch = (async (input: string | URL | Request) => {
    const url = String(input);
    if (url.includes('ipwho.is')) {
      return new Response(JSON.stringify({ success: false, message: 'quota exceeded' }), {
        status: 200,
        headers: { 'Content-Type': 'application/json' },
      });
    }
    throw new Error('Network unreachable');
  }) as typeof fetch;

  const region = await lookupGeoIpRegion({ fetchImpl: mockFetch, timeoutMs: 500 });
  assert.equal(region, null);
});
