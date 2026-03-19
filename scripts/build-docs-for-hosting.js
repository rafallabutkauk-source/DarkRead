/**
 * Generuje hostowalne HTML: polityka, regulamin, strona główna z linkami.
 * Uruchom: npm run build:docs
 * Wynik: docs/public/index.html, privacy-policy.html, terms-of-use.html
 */
const fs = require('fs');
const path = require('path');

const ROOT = path.join(__dirname, '..');
const DOCS = path.join(ROOT, 'docs');
const OUT = path.join(DOCS, 'public');

function escapeHtml(s) {
  return String(s)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

function mdLineToHtml(line) {
  const t = line.trim();
  if (!t) return '';
  if (t.startsWith('## ')) return '<h2>' + escapeHtml(t.slice(3)) + '</h2>';
  if (t.startsWith('### ')) return '<h3>' + escapeHtml(t.slice(4)) + '</h3>';
  if (t.startsWith('- ')) return '<li>' + inlineMd(t.slice(2)) + '</li>';
  if (t === '---') return '<hr/>';
  return '<p>' + inlineMd(t) + '</p>';
}

function inlineMd(s) {
  return escapeHtml(s).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
}

function mdToHtml(md, title) {
  const lines = md.split(/\r?\n/);
  const parts = [];
  let inList = false;
  for (const line of lines) {
    const html = mdLineToHtml(line);
    if (html.startsWith('<li>')) {
      if (!inList) {
        parts.push('<ul>');
        inList = true;
      }
      parts.push(html);
    } else {
      if (inList) {
        parts.push('</ul>');
        inList = false;
      }
      if (html) parts.push(html);
    }
  }
  if (inList) parts.push('</ul>');
  const body = parts.join('\n');
  const accent = '#e85d4c';
  const bg = '#07070c';
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <meta name="theme-color" content="${bg}"/>
  <title>${escapeHtml(title)} – Dark Read</title>
  <style>
    body { font-family: system-ui, -apple-system, sans-serif; max-width: 720px; margin: 0 auto; padding: 28px 20px 48px; line-height: 1.55; color: #1a1a1a; background: #fafafa; }
    h1 { font-size: 1.6rem; margin-top: 0; }
    h2 { font-size: 1.2rem; margin-top: 1.75em; color: #111; }
    h3 { font-size: 1.05rem; margin-top: 1.1em; }
    hr { margin: 2em 0; border: none; border-top: 1px solid #ddd; }
    ul { margin: 0.5em 0; padding-left: 1.35em; }
    a { color: ${accent}; font-weight: 500; }
    .doc-nav { margin-bottom: 2em; font-size: 0.9rem; }
    .doc-nav a { margin-right: 1rem; }
  </style>
</head>
<body>
  <nav class="doc-nav"><a href="index.html">← Dark Read (home)</a><a href="privacy-policy.html">Privacy</a><a href="terms-of-use.html">Terms</a></nav>
  <h1>${escapeHtml(title)}</h1>
  <p><strong>Dark Read</strong> · App legal documents</p>
  <hr/>
${body}
  <hr/>
  <p style="font-size:0.85rem;color:#666"><a href="index.html">Index</a> · These pages are for Google Play and user transparency.</p>
</body>
</html>`;
}

function indexHtml() {
  const bg = '#07070c';
  const accent = '#e85d4c';
  const gold = '#c9a84c';
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <meta name="theme-color" content="${bg}"/>
  <meta name="description" content="Dark Read – legal documents and policy links for the mobile app."/>
  <title>Dark Read – Legal & policy</title>
  <style>
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100vh; font-family: system-ui, -apple-system, sans-serif; background: ${bg}; color: #f4f2ed; padding: 32px 20px 48px; line-height: 1.5; }
    .wrap { max-width: 520px; margin: 0 auto; }
    .mark { width: 48px; height: 48px; background: ${accent}; border-radius: 12px; transform: rotate(45deg); margin-bottom: 20px; }
    h1 { font-size: 1.75rem; font-weight: 600; letter-spacing: -0.02em; margin: 0 0 8px; }
    .sub { color: #9898ac; font-size: 1rem; margin-bottom: 32px; }
    .card { background: #12121c; border: 1px solid rgba(255,255,255,0.08); border-radius: 16px; padding: 20px 22px; margin-bottom: 16px; }
    .card h2 { font-size: 0.72rem; text-transform: uppercase; letter-spacing: 0.12em; color: ${gold}; margin: 0 0 14px; font-weight: 700; }
    a.btn { display: block; padding: 14px 18px; background: ${accent}; color: #fff; text-decoration: none; border-radius: 12px; font-weight: 600; text-align: center; margin-bottom: 10px; }
    a.btn:hover { filter: brightness(1.08); }
    a.link { color: ${accent}; text-decoration: none; font-weight: 500; display: inline-block; margin-top: 8px; }
    a.link:hover { text-decoration: underline; }
    .muted { font-size: 0.85rem; color: #6b6b7e; margin-top: 28px; padding-top: 24px; border-top: 1px solid rgba(255,255,255,0.06); }
    code { font-size: 0.8rem; background: #1e1e2a; padding: 2px 8px; border-radius: 6px; color: #c9a84c; }
  </style>
</head>
<body>
  <div class="wrap">
    <div class="mark" aria-hidden="true"></div>
    <h1>Dark Read</h1>
    <p class="sub">Legal documents for the mobile app (Google Play & transparency).</p>

    <div class="card">
      <h2>Play Console – wymagane linki</h2>
      <a class="btn" href="privacy-policy.html">Privacy Policy →</a>
      <a class="btn" href="terms-of-use.html" style="background:#1e1e2a;border:1px solid rgba(255,255,255,0.12);">Terms of Use →</a>
      <p style="margin:14px 0 0;font-size:0.88rem;color:#9898ac">Wklej w Play Console → App content → Privacy policy: pełny URL do <code>privacy-policy.html</code></p>
    </div>

    <div class="card">
      <h2>Hosting</h2>
      <p style="margin:0;font-size:0.92rem;color:#ccc">Ten folder (<code>docs/public</code>) wrzuć na GitHub Pages, Netlify lub Cloudflare Pages. Po deployu zastąp poniższe przykładowe adresy swoim URL.</p>
      <p class="muted" style="border:0;margin-top:16px;padding:0">
        Przykład: <code>https://YOUR_USER.github.io/DarkRead/privacy-policy.html</code>
      </p>
    </div>

    <p class="muted">Generated by <code>npm run build:docs</code> · Do not edit HTML here by hand — edit <code>docs/*.md</code> and rebuild.</p>
  </div>
</body>
</html>`;
}

if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

const privacyMd = fs.readFileSync(path.join(DOCS, 'PRIVACY_POLICY.md'), 'utf8');
const termsMd = fs.readFileSync(path.join(DOCS, 'TERMS_OF_USE.md'), 'utf8');

fs.writeFileSync(path.join(OUT, 'index.html'), indexHtml(), 'utf8');
fs.writeFileSync(path.join(OUT, 'privacy-policy.html'), mdToHtml(privacyMd, 'Privacy Policy'), 'utf8');
fs.writeFileSync(path.join(OUT, 'terms-of-use.html'), mdToHtml(termsMd, 'Terms of Use'), 'utf8');

console.log('[OK] docs/public/index.html');
console.log('[OK] docs/public/privacy-policy.html');
console.log('[OK] docs/public/terms-of-use.html');
console.log('Deploy: wrzuć cały folder docs/public na Pages / Netlify / Cloudflare.');
