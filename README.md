# LearningToFly

Playwright Test Repo — Next.js + React + TypeScript + Playwright.

## Uruchomienie

```bash
npm install
npx playwright install   # przeglądarki dla Playwright
npm run dev              # http://localhost:3000
```

## Testy E2E

```bash
npm run test:e2e         # wszystkie testy (Chromium, Firefox, WebKit)
npm run test:e2e:ui      # tryb UI
```

Testy znajdują się w folderze `e2e/`, konfiguracja w `playwright.config.ts`.
