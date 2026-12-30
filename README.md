# Bin Day

An installable web app (PWA) for East Renfrewshire bin collections. Pick your collection weekday once and it shows the next collection and what's coming up.

Data comes from [bin-calendar-api](https://github.com/unmaskz/bin-calendar-api) (`calendar.json`, one entry per Monday). Every weekday gets the same bins that week, shifted to the chosen day.

## Develop

```sh
npm install
npm run dev
```

## Build

```sh
npm run build    # outputs dist/
npm run preview
```

Icons are generated with `node scripts/make-icons.mjs`.

## Install on iPhone

Open the deployed URL in Safari → Share → **Add to Home Screen**.
