/**
 * Generuje hostowalne HTML z docs/PRIVACY_POLICY.md i docs/TERMS_OF_USE.md.
 * Uruchom: npm run build:docs
 * Wynik: docs/public/privacy-policy.html, docs/public/terms-of-use.html
 * Te pliki wgraj na GitHub Pages / Netlify / dowolny host i podaj URL w Play Console.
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
  return `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8"/>
  <meta name="viewport" content="width=device-width, initial-scale=1"/>
  <title>${escapeHtml(title)} – Dark Read</title>
  <style>
    body { font-family: system-ui, sans-serif; max-width: 720px; margin: 0 auto; padding: 24px; line-height: 1.5; color: #111; background: #fff; }
    h1 { font-size: 1.5rem; }
    h2 { font-size: 1.25rem; margin-top: 1.5em; }
    h3 { font-size: 1.1rem; margin-top: 1em; }
    hr { margin: 2em 0; border: none; border-top: 1px solid #ccc; }
    ul { margin: 0.5em 0; padding-left: 1.5em; }
    a { color: #09090c; }
  </style>
</head>
<body>
  <h1>${escapeHtml(title)}</h1>
  <p><strong>Dark Read</strong> · Last updated 2025</p>
  <hr/>
${body}
</body>
</html>`;
}

if (!fs.existsSync(OUT)) fs.mkdirSync(OUT, { recursive: true });

const privacyMd = fs.readFileSync(path.join(DOCS, 'PRIVACY_POLICY.md'), 'utf8');
const termsMd = fs.readFileSync(path.join(DOCS, 'TERMS_OF_USE.md'), 'utf8');

fs.writeFileSync(path.join(OUT, 'privacy-policy.html'), mdToHtml(privacyMd, 'Privacy Policy'), 'utf8');
fs.writeFileSync(path.join(OUT, 'terms-of-use.html'), mdToHtml(termsMd, 'Terms of Use'), 'utf8');

console.log('[OK] docs/public/privacy-policy.html');
console.log('[OK] docs/public/terms-of-use.html');
console.log('Wgraj folder docs/public/ na GitHub Pages / Netlify / inny host i podaj URL polityki w Play Console.');
