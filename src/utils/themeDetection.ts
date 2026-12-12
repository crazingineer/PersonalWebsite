export type ThemeMode = 'light' | 'dark';

export const THEME_STORAGE_KEY = 'sy_theme_preference';

export interface ThemeDetectionSignals {
  search?: string;
  storedPreference?: string | null;
  localHour: number;
}

export function parseThemeToken(value: string | null | undefined): ThemeMode | null {
  if (!value) return null;
  const normalized = value.trim().toLowerCase();
  if (normalized === 'dark' || normalized === 'night') return 'dark';
  if (normalized === 'light' || normalized === 'day') return 'light';
  return null;
}

/**
 * Resolves automatic theme from the visitor's local 24-hour clock:
 * - Daytime (06:00–17:59): 'light'
 * - Evening / Night (18:00–05:59): 'dark'
 */
export function resolveThemeForHour(localHour: number): ThemeMode {
  const normalizedHour = ((Math.floor(localHour) % 24) + 24) % 24;
  return normalizedHour >= 6 && normalizedHour < 18 ? 'light' : 'dark';
}

export function detectInitialTheme(signals: ThemeDetectionSignals): ThemeMode {
  if (signals.search) {
    try {
      const params = new URLSearchParams(signals.search);
      const fromUrl = parseThemeToken(params.get('theme'));
      if (fromUrl) return fromUrl;
    } catch {
      // Ignore malformed search strings
    }
  }

  const fromStorage = parseThemeToken(signals.storedPreference);
  if (fromStorage) return fromStorage;

  return resolveThemeForHour(signals.localHour);
}

export function detectBrowserTheme(): ThemeMode {
  if (typeof window === 'undefined') return 'light';

  let stored: string | null = null;
  try {
    stored = window.localStorage.getItem(THEME_STORAGE_KEY);
  } catch {
    // Storage may be unavailable in restricted frames
  }

  return detectInitialTheme({
    search: window.location.search,
    storedPreference: stored,
    localHour: new Date().getHours(),
  });
}

export function persistThemeChoice(theme: ThemeMode): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(THEME_STORAGE_KEY, theme);
  } catch {
    // Ignore storage quota / privacy errors
  }
}

export function applyDocumentTheme(theme: ThemeMode): void {
  if (typeof document === 'undefined') return;
  document.documentElement.classList.toggle('dark', theme === 'dark');
  document.documentElement.dataset.theme = theme;
}
