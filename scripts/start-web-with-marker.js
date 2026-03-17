#!/usr/bin/env node
/**
 * Uruchamia Expo web i po wykryciu gotowości (lub po timeout) wypisuje marker
 * DARKREAD_PREVIEW_READY, żeby VS Code/Cursor mógł otworzyć Simple Browser.
 * Działa na Windows i Unix.
 */
const { spawn } = require('child_process');
const READY_MARKER = 'DARKREAD_PREVIEW_READY';
const FALLBACK_SEC = 18;

const child = spawn('npm', ['run', 'web'], {
  shell: true,
  stdio: ['ignore', 'pipe', 'pipe'],
  cwd: process.cwd(),
});

let ready = false;
function markReady() {
  if (ready) return;
  ready = true;
  console.log(READY_MARKER);
}

// Expo często wypisuje "Web is waiting on http://localhost:8081" lub "Bundled"
const readyPatterns = [
  /localhost:8081/i,
  /Web is waiting/i,
  /Bundling complete/i,
  /Bundled/i,
  /Compiled successfully/i,
];

function onData(data) {
  const line = (data && data.toString()) || '';
  if (readyPatterns.some((p) => p.test(line))) markReady();
}

child.stdout.on('data', onData);
child.stderr.on('data', onData);

// Fallback: po FALLBACK_SEC sekundach i tak oznacz jako gotowe (serwer zwykle już działa)
const t = setTimeout(() => {
  markReady();
}, FALLBACK_SEC * 1000);

child.on('exit', (code) => {
  clearTimeout(t);
  process.exit(code != null ? code : 0);
});

child.on('error', (err) => {
  clearTimeout(t);
  console.error(err);
  process.exit(1);
});
