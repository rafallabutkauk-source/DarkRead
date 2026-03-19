/**
 * Pełna weryfikacja + dokumenty hostowane. Bez logowania Google/EAS.
 * Uruchom: npm run ship
 */
const { execSync } = require('child_process');
const path = require('path');
const root = path.join(__dirname, '..');
const run = (label, cmd) => {
  console.log(`\n━━ ${label} ━━`);
  try {
    execSync(cmd, { cwd: root, stdio: 'inherit', shell: true });
    return true;
  } catch {
    console.error(`[FAIL] ${label}`);
    return false;
  }
};

console.log('Dark Read — ship (wszystko co da się zrobić lokalnie)\n');

const steps = [
  ['Prettier (write)', 'npm run format'],
  ['TypeScript', 'npm run typecheck'],
  ['ESLint', 'npm run lint'],
  ['Jest', 'npm test'],
  ['Dokumenty prawne (docs/public)', 'npm run host:prep'],
  ['Smoke', 'npm run smoke'],
  ['Expo Doctor', 'npx expo-doctor'],
];

let ok = true;
for (const [label, cmd] of steps) {
  if (!run(label, cmd)) ok = false;
}

console.log('\n' + (ok ? '✓ SHIP OK — push main → Pages; build: workflow EAS lub eas build lokalnie' : '✗ Napraw powyżej'));
process.exit(ok ? 0 : 1);
