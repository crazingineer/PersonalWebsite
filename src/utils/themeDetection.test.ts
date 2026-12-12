import test from 'node:test';
import assert from 'node:assert/strict';
import {
  detectInitialTheme,
  parseThemeToken,
  resolveThemeForHour,
} from './themeDetection';

test('resolveThemeForHour picks light during daytime (06:00–17:59) and dark at night (18:00–05:59)', () => {
  assert.equal(resolveThemeForHour(0), 'dark');
  assert.equal(resolveThemeForHour(5), 'dark');
  assert.equal(resolveThemeForHour(6), 'light');
  assert.equal(resolveThemeForHour(12), 'light');
  assert.equal(resolveThemeForHour(17), 'light');
  assert.equal(resolveThemeForHour(18), 'dark');
  assert.equal(resolveThemeForHour(23), 'dark');
});

test('parseThemeToken normalizes dark/light tokens safely', () => {
  assert.equal(parseThemeToken('dark'), 'dark');
  assert.equal(parseThemeToken('NIGHT'), 'dark');
  assert.equal(parseThemeToken('light'), 'light');
  assert.equal(parseThemeToken('Day'), 'light');
  assert.equal(parseThemeToken('invalid'), null);
});

test('detectInitialTheme respects URL > stored preference > visitor local hour', () => {
  assert.equal(
    detectInitialTheme({ search: '?theme=dark', storedPreference: 'light', localHour: 11 }),
    'dark',
  );
  assert.equal(
    detectInitialTheme({ search: '?theme=light', storedPreference: 'dark', localHour: 22 }),
    'light',
  );
  assert.equal(
    detectInitialTheme({ search: '', storedPreference: 'light', localHour: 22 }),
    'light',
  );
  assert.equal(
    detectInitialTheme({ search: '', storedPreference: null, localHour: 20 }),
    'dark',
  );
  assert.equal(
    detectInitialTheme({ search: '', storedPreference: null, localHour: 10 }),
    'light',
  );
});
