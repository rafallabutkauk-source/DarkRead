# Changelog

Format based on [Keep a Changelog](https://keepachangelog.com/).

## [1.0.0] - 2026-03-18

### Added
- About screen (version, privacy/terms links, Insights entry).
- Sentry optional init via `EXPO_PUBLIC_SENTRY_DSN`.
- Jest unit tests (html escape, CSV export, store).
- ESLint (expo flat), Prettier, CI (lint + test).
- Maestro flow stubs under `.maestro/`.
- `exportFormats` module for testable CSV/TXT generation.

### Changed
- Legal URLs configurable via `app.json` → `extra` or env.
