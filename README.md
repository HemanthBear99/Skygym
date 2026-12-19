# Sky Gym Kothagudem

Private, unofficial TechBridge Solutions concept. The single-page React 19 site uses TypeScript, Vite, Tailwind CSS, GSAP ScrollTrigger, Lucide, local Fontsource fonts and original SVG/CSS artwork. No backend, accounts or media downloads are needed.

## Run locally

Use Node 22.14 or a newer supported LTS. Run `npm install` or `npm ci` followed by `npm run dev`. Open the printed loopback URL. Run `npm run lint`, `npx tsc`, `npm run build` and `npm run preview` for a production check. The static output is in dist/.

With Chrome installed and the dev server on port 5173, run `npm test`. To target preview in PowerShell use `$env:URL='http://127.0.0.1:4173'` first. The test writes local images to screenshots/ and uses the browser clipboard to test copying.

## Editing

- src/App.tsx assembles sections. src/components contains the planner and interactive sections. src/ui holds artwork and links. src/style.css and src/motion.ts control layout and movement.
- src/config/business.ts holds contact details and demo settings. src/config/features.ts controls hidden content. src/config/content.ts and src/utils/generateEnquiry.ts must share goal order.
- src/config/media.ts maps approved files in public/images and public/videos. All sources start empty.
- vite.config.ts generates search metadata and crawler rules. Keep demoMode on until approval.

## Limitations

Answers live only in React memory and reset on refresh. WhatsApp is disabled. Telugu rendering relies on device fonts. Review translations, listing details, rights and services with the owner before publishing. The plate and map are decorative and do not document facilities or routes.

See [design](docs/DESIGN_SYSTEM.md), [media](docs/MEDIA_REPLACEMENT.md), [settings](docs/BUSINESS_CONFIGURATION.md), [pitch](docs/CLIENT_DEMO_GUIDE.md), [QA](docs/TESTING.md) and [launch](docs/DEPLOYMENT.md).
