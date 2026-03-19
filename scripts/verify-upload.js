/**
 * Weryfikacja przed uploadem: typecheck, lint, test, smoke, expo-doctor.
 * Uruchom: npm run verify:upload
 */
const { execSync } = require('child_process');
const path = require('path');

const root = path.join(__dirname, '..');
const opts = { cwd: root, stdio: 'inherit', shell: true };

function run(name, cmd) {
  try {
    execSync(cmd, opts);
    console.log('[PASS]', name);
    return true;
  } catch {
    console.error('[FAIL]', name);
    return false;
  }
}

console.log('--- Dark Read: weryfikacja przed uploadem ---\n');
const ok =
  run('TypeScript', 'npm run typecheck') &&
  run('ESLint', 'npm run lint') &&
  run('Jest', 'npm test') &&
  run('Smoke', 'npm run smoke') &&
  run('Expo Doctor', 'npx expo-doctor');

console.log('');
if (ok) {
  console.log('Wszystkie sprawdzenia OK. Następny krok: npm run build:production lub workflow EAS Android.');
  process.exit(0);
} else {
  console.log('Napraw błędy powyżej przed buildem AAB.');
  process.exit(1);
}
