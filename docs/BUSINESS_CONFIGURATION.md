# Owner update guide

Edit src/config/business.ts and src/config/features.ts. Rebuild after changes.

- Update phone in international format and phoneDisplay for reading. Check whatsapp separately. Confirm the number accepts WhatsApp, then set whatsappEnabled to true. This opens a draft for manual sending. No messages are sent by the site.
- Change address, landmark, location, region and postal together. Update googlePlaceId and the Maps query if the listing changes. Replace instagram with the full profile URL.
- Set openingHours to a verified string and enable showOpeningHours for the FAQ.
- Add membershipPlans entries with name, price including currency, duration, benefits as an array of strings, featured and active booleans. Enable showPricing. Only active plans render.
- Add approved trainers with name and bio. The first profile uses the trainer media slot. Enable showTrainers.
- Add reviews with author and text only after consent and verification. Enable showReviews. Remove withdrawn reviews immediately.
- Edit businessName, title, description, tagline, agencyName and showAgencyCredit. Campaign lettering is art directed. For a rename also edit App.tsx, Plate.tsx, config/media.ts, utils/generateEnquiry.ts, index.html and the favicon. Goals and navigation are in config/content.ts. Keep translations aligned with goal order.
- After approval set demoMode to false to remove the disclosure. Configure canonical before public launch. See DEPLOYMENT.md.
