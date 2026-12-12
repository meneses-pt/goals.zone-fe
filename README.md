# goals.zone-fe

The public site at [goals.zone](https://goals.zone): React 19 + Vite 7, reading the Go API
(`go_als.zone`, served at `gogz.meneses.pt/api`).

## Develop

```
npm ci
npm start            # dev server on http://localhost:5173
npm run typecheck    # tsc --noEmit
npm run build        # production build into build/
```

Settings are Vite env variables (`.env.production` for the live site):

- `VITE_API_URL`: the API to read, default `https://gogz.meneses.pt/api`. Point it at staging or
  a local Go server with `VITE_API_URL=http://localhost:3000/api npm start`.
- `VITE_TELEGRAM_CHANNEL_URL`: the Telegram button in the nav bar; empty hides it.
- `VITE_TELEGRAM_PROMO_UNTIL`: last day (YYYY-MM-DD) of the Telegram promo banner.

## Deploy

Every push to `master` deploys (`.github/workflows/deploy.yml`): the server runs
`deploy/root/build-fe.sh`, which builds next to the live `build/` and swaps it in. Pull requests
run the same type check and build first (`.github/workflows/check.yml`).
