/** Sprawdza że docs/public jest gotowy do hostowania. Uruchamiane przez npm run host:prep */
const fs = require('fs');
const path = require('path');
const OUT = path.join(__dirname, '..', 'docs', 'public');
const need = ['index.html', 'privacy-policy.html', 'terms-of-use.html'];
let ok = true;
for (const f of need) {
  const p = path.join(OUT, f);
  if (!fs.existsSync(p)) {
    console.error('[FAIL] Brak:', p);
    ok = false;
  } else {
    console.log('[OK]', f);
  }
}
if (!ok) process.exit(1);
console.log('Folder docs/public gotowy do wgrania na Netlify / Pages / Cloudflare.');
