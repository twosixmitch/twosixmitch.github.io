# Mitch Duncan - Personal Website

My personal website built with Astro, showcasing the apps I build.

## Quick Start

```bash
npm run dev      # Start development server
npm run build    # Build for production
npm run preview  # Preview production build
```

## Structure

```
src/
├── assets/              # Images (app icons, artwork, screenshots)
├── components/          # Header, Footer, AppPage, StoreButtons, Media, SEO
├── data/apps.js         # App details: copy, store links, features, screenshots
├── layouts/             # Base layout and privacy policy layout
├── pages/               # Home, app pages and privacy policies
├── styles/global.css    # Tailwind import and theme (colours, fonts, widths)
└── config.js            # Site configuration
```

The app pages and privacy policy URLs are linked from the apps and store
listings, so they must not change:

- `/kana-challenges` and `/kana-challenges/privacy-policy`
- `/fab-collect` and `/fab-collect/privacy-policy`

`public/fab-collect/version.json` is read by the FaB Collect app, and
`public/app-ads.txt` is needed for ads. Keep both.

## Updating app icons

Replace the PNG in `src/assets/`, keeping the same filename:

- Kana Challenges: `src/assets/app_icon__kana_challenges__512.png`
- FaB Collect: `src/assets/app_icon__fab_collect__512.png`

Use a square PNG, ideally 512 × 512, with square corners. The site rounds
the corners itself. If you rename a file, update its import at the top of
`src/data/apps.js`.

## Adding screenshots

Each app page shows the entries in its `screenshots` list in `src/data/apps.js`.
To add one, put the image in `src/assets/`, import it at the top of
`src/data/apps.js`, and add an entry with a caption. An entry without an `image`
shows as a labelled placeholder.

```js
import kanaShot4 from '../assets/kana_challenges_app_screenshot_4.png';
// ...
screenshots: [
  // ...
  { caption: "Review what's hard", image: kanaShot4 },
```

Screenshots are 1080 × 1920 (9:16), the same size used for the Play Store.
Images with transparent phone frames show at their own shape, uncropped. The
phone on each home page app card is the app's `render` in `src/data/apps.js`.

## Deployment

Push to `master` → GitHub Actions builds the site and deploys it to GitHub Pages at
`https://twosixmitch.github.io`. `dist/` is build output and is not committed.
The social share image is `public/og-image.png` (1200 × 630).
