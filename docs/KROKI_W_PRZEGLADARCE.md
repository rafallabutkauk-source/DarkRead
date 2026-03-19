# Kroki w przeglądarce (Chrome – sesja GitHub + Google)

Sekwencja w Chrome z aktywną sesją GitHub i Google Play Console (panelowe kroki, nie automatyzowalne z repo).

---

## Część 1: GitHub – włączenie Pages i URL polityki

1. Otwórz repozytorium DarkRead na GitHubie: https://github.com/rafallabutkauk-source/DarkRead
2. Upewnij się, że na `main` jest kod z workflow (folder `.github/workflows/deploy-docs.yml`). Jeśli nie – wypchnij zmiany z komputera.
3. W repo: **Settings** (zakładka u góry).
4. W lewym menu: **Pages** (pod "Code and automation").
5. W sekcji **Build and deployment**:
   - **Source:** wybierz **GitHub Actions** (nie "Deploy from a branch").
6. Zapisz. Przy pierwszym ustawieniu strony może być pusta – workflow uruchomi się przy następnym pushu na `main` albo od razu.
7. Żeby wywołać workflow ręcznie: **Actions** (pasek u góry repo) → **Deploy docs to GitHub Pages** → **Run workflow** → **Run workflow** (zielony przycisk).
8. Po zakończeniu (zielony ptaszek): Twoja polityka jest pod:
   ```
   https://TWOJ_LOGIN.github.io/NAZWA_REPO/privacy-policy.html
   ```
   Dla tego repo: `https://rafallabutkauk-source.github.io/DarkRead/privacy-policy.html`. Ten adres wkleisz w Play Console.

---

## Część 2: Google Play Console – polityka i kontakt

1. Otwórz [Google Play Console](https://play.google.com/console).
2. Wybierz aplikację (lub utwórz nową, jeśli jeszcze nie ma).
3. **Policy** (lewym menu) → **App content** (lub **Prywatność** / **Privacy**).
4. Znajdź pole **Privacy policy** (wymagane):
   - Wklej URL z GitHub Pages: `https://rafallabutkauk-source.github.io/DarkRead/privacy-policy.html`.
   - Zapisz.
5. **Główna strona aplikacji** / **Store settings** (zależnie od wersji Console):
   - **Kontakt** / **Contact details**: uzupełnij **E-mail** (wymagany) i opcjonalnie **Strona WWW** (może być ten sam link do polityki lub strona produktu).
   - Zapisz.

---

## Część 3: Build AAB i wgranie do Console

1. Na komputerze (PowerShell w folderze DarkRead):
   ```powershell
   npx eas-cli login
   npm run build:production
   ```
2. Po zakończeniu buildu: pobierz plik `.aab` z [expo.dev](https://expo.dev) (Twoje buildy) lub z maila.
3. W Play Console: **Release** → **Production** (albo **Testing** → **Internal testing** na początek).
4. **Create new release** → wgraj plik AAB → uzupełnij **Release notes** → **Save** → **Review release** → **Start rollout** (albo **Send for review**).
5. Wypełnij wymagane sekcje (jeśli jeszcze nie): **Content rating**, **Data safety**, **Target audience** – zgodnie z `docs/GOOGLE_PLAY_CHECKLIST.md`.

---

**Szybki wydruk kroków i URL-i:** W folderze projektu uruchom `npm run play:steps` (albo `.\scripts\pokaz-kroki-play.ps1 -RepoOwner TWOJ_LOGIN -RepoName NAZWA_REPO`) – skrypt wypisze gotowy URL polityki i krótką listę kroków do wklejenia.

**Podsumowanie:** Kroki powyżej zrób w swoim Chrome (GitHub Pages, Play Console) – zajmie to kilka minut.
