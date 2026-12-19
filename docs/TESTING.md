# Local QA report

The production build passed TypeScript and Vite. ESLint passed on src. Playwright ran against installed desktop Chrome and the local production preview. No page or console errors or HTTP errors were recorded by qa.cjs.

- Tested widths 320, 360, 375, 390, 412, 430, 768, 1024, 1280, 1440 and 1920. Body widths matched. No overflow was detected on checked headings or action groups. Rechecked hero control separation with motion enabled at all widths.
- Saved viewport and full-page PNGs in screenshots/ for 375, 390, 768, 1440 and 1920 using reduced motion. Also saved mobile-motion.png after the intro. Reviewed the graphic treatments, CTA placement and mobile spacing across iterations.
- Tested intro once per session, pause, reduced motion, hero links, mobile dialog and Escape, mobile enquiry shortcut, gallery next and left arrow, FAQ Enter activation, footer link, all goal presets, next-step validation, language previews, field editing, clipboard and restart. Separate emulated touch run exercised Previous and summary editing. Checked href values against the supplied phone, Instagram and Maps URLs and local targets.
- Lighthouse mobile on loopback scored performance 99, accessibility 100, best practices 100, SEO 63. LCP 2.0 s, CLS 0.007, total blocking time 60 ms. See screenshots/report.json. Search indexing intentionally disabled. Lab scores vary and cannot establish field INP or real-world accessibility.
- No live contact, external destination availability verification, real-device swipe testing, cross-browser testing, screen reader session, human translation review, exhaustive answer combinations, approved media playback or live hosting tests. A physical phone and owner sign-off are recommended before launch.
