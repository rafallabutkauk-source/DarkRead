# Dark Read – co zrobione, co zrobić raz

## Zrobione (przez agenta)

- **Repo GitHub:** https://github.com/rafallabutkauk-source/DarkRead – utworzone, remote `origin` dodany w projekcie.
- **GitHub Pages:** Settings → Pages → **Source = GitHub Actions** – ustawione. Po pushu na `master` workflow zbuduje docs i wdroży.
- **Workflow:** `.github/workflows/deploy-docs.yml` – deploy przy pushu na `main` lub `master`.
- **Commit:** Wszystkie zmiany (docs, skrypty, src, eas.json, workflow) są w commicie; brakuje tylko **push** (wymaga Twojego logowania do GitHub).

**URL polityki (po pushu i uruchomieniu workflow):**  
https://rafallabutkauk-source.github.io/DarkRead/privacy-policy.html

---

## Co zrobić jednorazowo (Ty)

### 1. GitHub – dokończ push

- Jeśli pojawiło się okno **Git Credential Manager** lub **Sign in to GitHub** (Edge/Chrome): zaloguj się i zezwól na dostęp.
- W terminalu w folderze DarkRead:
  ```powershell
  cd "C:\Users\rafal.labutka\OneDrive - Thermo Fisher Scientific\Desktop\DarkRead"
  git push -u origin master
  ```
- Po pushu: wejdź na **Actions** w repo i ewentualnie uruchom workflow **Deploy docs to GitHub Pages** (Run workflow), żeby od razu zbudować Pages. Albo poczekaj – przy pushu workflow i tak się uruchomi.

### 2. EAS – logowanie i build AAB

```powershell
cd "C:\Users\rafal.labutka\OneDrive - Thermo Fisher Scientific\Desktop\DarkRead"
npx eas-cli login
npm run build:production
```

Po zakończeniu pobierz plik `.aab` z expo.dev (Twoje buildy) lub z maila.

### 3. Play Console (w przeglądarce)

1. Otwórz https://play.google.com/console.
2. Utwórz aplikację (jeśli jeszcze nie ma) lub wybierz istniejącą.
3. **Policy** → **App content** → **Privacy policy:** wklej  
   `https://rafallabutkauk-source.github.io/DarkRead/privacy-policy.html`
4. **Store settings** / **Kontakt:** uzupełnij wymagany e-mail (i opcjonalnie stronę).
5. **Release** → **Production** (lub **Internal testing**) → **Create new release** → wgraj AAB → **Release notes** → **Review** → **Start rollout** (lub **Send for review**).
6. Uzupełnij wymagane: **Content rating**, **Data safety**, **Target audience** – według `docs/GOOGLE_PLAY_CHECKLIST.md`.

Szczegóły: `docs/KROKI_W_PRZEGLADARCE.md`, `npm run play:steps`.

---

**Podsumowanie:** Repo jest gotowe, Pages ustawione. Wystarczy: (1) zalogować GitHub i zrobić push, (2) zalogować EAS i zbudować AAB, (3) w Play Console wkleić URL polityki, wgrać AAB i dokończyć wymagane sekcje.
