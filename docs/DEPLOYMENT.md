# Static launch checklist

Keep the preview local until the owner approves launch. Robots directives do not protect private material.

1. Verify business data, rights, translations, external destinations and approvals. Set the final HTTPS homepage in canonical, including the trailing slash. Disable demoMode only after sign-off. Both settings are required for indexing, structured data and sitemap generation.
2. Use Node 22.14 or newer supported LTS. Run npm ci, npm run lint, npm run build and npm run preview. Verify dist/index.html, robots.txt and sitemap.xml. Inspect the canonical, Open Graph tags and ExerciseGym JSON-LD. Add an approved social sharing image if available.
3. After authorization use a static host such as Netlify with build command npm run build and publish directory dist. Serve at the domain root. Never upload source, test reports or owner notes.
4. Add the approved domain to the host. Apply its DNS records at the registrar, preserving mail records. Confirm HTTPS and redirect alternate hosts to the canonical origin.
5. Retest phone, directions, Instagram, keyboard, mobile gestures, message drafts and performance on real devices. Keep a previous build for rollback. Submit the sitemap only after approval.
