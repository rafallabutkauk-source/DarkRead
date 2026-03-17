/**
 * Weryfikacja przed uploadem do Google Play: typecheck, smoke, expo-doctor.
 * Uruchom: npm run verify:upload
 * Exit 0 = wszystko OK; 1 = coś nie przeszło.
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
  } catch (e) {
    console.error('[FAIL]', name);
    return false;
  }
}

console.log('--- Dark Read: weryfikacja przed uploadem ---\n');
const a = run('TypeScript', 'npm run typecheck');
const b = run('Smoke', 'npm run smoke');
const c = run('Expo Doctor', 'npx expo-doctor');

console.log('');
if (a && b && c) {
  console.log('Wszystkie sprawdzenia OK. Możesz budować AAB: npm run build:production');
  process.exit(0);
} else {
  console.log('Napraw błędy powyżej przed buildem AAB.');
  process.exit(1);
}
