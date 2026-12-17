# Project guidance

- Preserve the approved Lovable design as closely as possible. Do not change section order, colors, type, spacing, image crops, gallery behavior, or responsive layout unless the user asks.
- Use Astro file-based routes and the Node standalone adapter. Keep React for the existing interactive UI while migrating behavior carefully; do not reintroduce TanStack Start or TanStack Router.
- Spanish routes are unprefixed. Catalan, English, and French use `/{ca|en|fr}/...`. `/es/...` redirects to the matching unprefixed Spanish URL. Keep canonical, `hreflang`, 404, and legacy 301 behavior.
- Keep translated copy in the existing language data modules and reservation slot rules browser-safe.
- Keep the reservation wizard shared across pages. Validate the same Zod schema in the widget and the Astro API endpoint; require privacy acceptance and cap reservations at 12 guests.
- Save reservation requests to the SiteGround PostgreSQL database through Drizzle. Keep `DATABASE_URL` server-side. Do not add Supabase back into the runtime.
- Put original media in `public/images/` using the filenames in `public/images/README.md`. Do not replace missing restaurant photos with invented imagery.
- Never rewrite published Git history. Keep changes on the working branch until the user reviews them.
