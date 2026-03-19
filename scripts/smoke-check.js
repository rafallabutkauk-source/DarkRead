/**
 * Smoke check – weryfikacja, że kluczowe moduły ładują się bez błędów.
 * Uruchom: node scripts/smoke-check.js
 * Nie zastępuje testów manualnych na urządzeniu/emulatorze.
 */
const path = require('path');

function check(name, fn) {
  try {
    fn();
    console.log('[OK]', name);
    return true;
  } catch (e) {
    console.error('[FAIL]', name, e.message);
    return false;
  }
}

let ok = 0, fail = 0;

// Sprawdzenie że kluczowe pliki istnieją i konfiguracja jest czytelna
check('app.json', () => {
  const app = require(path.join(__dirname, '../app.json'));
  if (!app.expo || !app.expo.android?.package) throw new Error('android.package missing');
});

check('package.json', () => {
  const pkg = require(path.join(__dirname, '../package.json'));
  if (!pkg.dependencies?.expo) throw new Error('expo missing');
});

// i18n jest w TypeScript – w Node bez ts-node nie ładujemy. Sprawdzamy tylko istnienie pliku.
const fs = require('fs');
check('assets exist', () => {
  const assets = path.join(__dirname, '../assets');
  if (!fs.existsSync(path.join(assets, 'icon.png'))) throw new Error('icon.png missing');
  if (!fs.existsSync(path.join(assets, 'splash-icon.png'))) throw new Error('splash-icon.png missing');
});

check('docs for Play', () => {
  const docs = path.join(__dirname, '../docs');
  ['PRIVACY_POLICY.md', 'TERMS_OF_USE.md', 'GOOGLE_PLAY_CHECKLIST.md', 'MANUAL_TEST_SCENARIOS.md', 'STORE_LISTING.md', 'HUMAN_TESTING_GUIDE.md', 'TEST_RUN_RECORD.md'].forEach(f => {
    if (!fs.existsSync(path.join(docs, f))) throw new Error(f + ' missing');
  });
});

check('src entry and i18n exist', () => {
  const src = path.join(__dirname, '..');
  if (!fs.existsSync(path.join(src, 'App.tsx'))) throw new Error('App.tsx missing');
  if (!fs.existsSync(path.join(src, 'src/i18n/strings.ts'))) throw new Error('strings.ts missing');
});

console.log('\nSmoke check zakończony. Uruchom: npm start, potem na telefonie/emulatorze przejdź scenariusze z docs/MANUAL_TEST_SCENARIOS.md');
