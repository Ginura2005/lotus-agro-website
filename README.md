# Lotus Agro (Bio Trend) website

Marketing site, product catalogue and small admin CMS for Lotus Agro, a Sri Lankan company selling microbial fertilisers and waste treatment products under the Bio Trend brand.

## Context

The site has to do a few things well: rank in local search, show the product range with prices, and turn visitors into enquiries. Most customers are farmers and small businesses who prefer WhatsApp to web forms, so the site is built around that.

Staff need to update products, team members, headline figures and industry case studies without a developer. That is what the admin panel is for.

The project started from a Google AI Studio React template and was then rebuilt page by page. It has 12 routes, an admin panel and about 7,000 lines of TypeScript.

## Design decisions

**1. Frontend-only by default. No app server in the request path.**

- What: The site is a Vite SPA. Pages read and write Firestore directly from the browser (`src/firebase.ts`, `src/pages/*.tsx`). There is no custom API for content, products, leads or auth. `public/.htaccess` ships with every build and handles SPA fallback, caching and gzip on plain Apache hosting.
- Why: Static files on a CDN or shared host do not fall over under traffic spikes, and there is no server to patch, scale or pay for. Firestore and Firebase Auth are managed and scale on their own. A small company site does not need more than that.
- Trade-off: All business rules live in `firestore.rules`, which are harder to test than server code. Everything in the bundle is public, so the Firebase web config is visible by design (it is not a secret; the rules are the security boundary). Search engines get a JavaScript shell rather than finished HTML (see decision 6).

**2. Firestore security rules are the backend.**

- What: `firestore.rules` holds role-based access control. Roles live in a `roles` collection as a map of permission flags (`can_manage_products`, `can_manage_leads`, and so on). A user needs an `approved` status and a role with the right flag before writes are allowed. Products, solutions, team and site settings are public read. Leads are public create only, with field validation (required keys, length limits, email regex), and can never be updated.
- Why: With no server, the rules are the only place access can be enforced. Keeping roles as data means new roles can be added from the admin panel without redeploying rules.
- Trade-off: Each permission check does extra `get()` calls on the user and role documents, which count as reads.

**3. Save the lead first, send the email second.**

- What: Contact and partner forms write to the `leads` collection, then call `/api/send-email`. Email failure is caught and ignored (`src/pages/Contact.tsx`, `src/pages/Partner.tsx`).
- Why: SMTP is the fragile part. The enquiry is already stored and visible in the admin panel even if the mail server is down or the Node server is not deployed at all. On a static-only host the email call simply fails and nothing is lost.

**4. The one server endpoint is locked down.**

- What: `server.ts` is a thin Express app. Its only API route is `POST /api/send-email`. The recipient comes from `CONTACT_EMAIL` and any client-supplied `to` is ignored. It has a 16 KB body cap, two rate limiters (100 requests per 15 minutes on `/api/`, 5 per 15 minutes on the email route), an origin allowlist, Helmet with a Content Security Policy, and a mock mode when SMTP is not configured.
- Why: A public "send email" endpoint is an easy spam relay. Fixing the recipient server-side and rate limiting by IP removes most of the value to an attacker.

**5. Cache hashed assets forever, never cache HTML.**

- What: In production Express serves `dist` with `maxAge: 1y` but sets `Cache-Control: no-cache` on `.html` files. `public/.htaccess` does the same job on Apache with `mod_expires` and `mod_deflate`.
- Why: Vite puts a content hash in every JS and CSS filename, so those files can be cached indefinitely. HTML has to revalidate so a new deploy picks up the new hashes straight away.

**6. SEO and AI-search discoverability as a first-class feature.**

- What: Each page uses an `SEO` component (`src/components/SEO.tsx`) built on `react-helmet-async` for title, description, canonical URL, Open Graph, Twitter cards and JSON-LD (Organization, Product, BreadcrumbList, FAQ). `public/` has a `sitemap.xml` with image entries, a `robots.txt` that allows AI crawlers, and `llms.txt` / `llms-full.txt` summaries for language models. In production the server 301-redirects `www` and trailing-slash URLs to one canonical form.
- Why: Most traffic is expected from search, and more people now ask chat assistants for product recommendations. Giving crawlers clean structured data is cheap.
- Trade-off: `vite.config.ts` tries to prerender eight public routes with `vite-plugin-prerender`, but the current output is empty shells, so crawlers still have to run JavaScript to see content.

**7. Editable figures with hard-coded fallbacks.**

- What: Pages like Agriculture and Waste Management load a `site_settings` collection and render `settings['key'] || 'default text'`.
- Why: Staff can update yield figures or trial counts from the admin panel without a deploy, and the page still renders sensible content if Firestore is slow or unreachable.

**8. WhatsApp instead of a cart.**

- What: Product and catalogue pages have "buy" and "ask" buttons that open `wa.me` with a pre-filled message naming the product. There is no cart or payment flow.
- Why: It matches how the target customers already buy, and it avoids handling payments at all.

**9. The admin panel only subscribes to what a role can see.**

- What: `src/pages/Admin.tsx` opens real-time `onSnapshot` listeners per collection, but only for collections the signed-in user's role grants. The panel sits on an unlinked route that is disallowed in `robots.txt`, and sign-in is Google only.
- Why: Listening to a collection the rules would reject just produces permission errors and wasted reads. Real-time updates mean two admins see each other's changes without refreshing.

**10. Small things for perceived speed.**

- The intro splash on the home page runs once per browser session (`sessionStorage`) and was cut from 2 s to 1.2 s for a better LCP (`src/pages/Home.tsx`).
- Scroll animations use `whileInView` with `viewport={{ once: true }}` so they do not re-run on every scroll.
- Agriculture loads products and settings in parallel with `Promise.all`. Product detail limits related products to four.

## How it works

1. A visitor loads static HTML, one JS bundle and one CSS file from the host.
2. React Router renders the page. Public pages query Firestore directly for products, solutions, team members and site settings.
3. Form submissions are written to `leads` (allowed for anyone by the rules, with validation), then forwarded to the company inbox through `/api/send-email` if the Node server is running.
4. Staff sign in with Google at the admin route. First sign-in creates a `pending` user profile. A super-admin approves the user and assigns a role. The admin panel then shows tabs for products, leads, users, roles, solutions, site settings and team, depending on the role.
5. GA4 page views are sent on every route change (`src/components/Layout.tsx`).

## Stack

- React 19, TypeScript, Vite 6, React Router 7
- Tailwind CSS 4, Motion, lucide-react
- Firebase Auth (Google provider) and Cloud Firestore
- Express 4, Nodemailer, Helmet, express-rate-limit, compression (email endpoint and optional static server)
- react-helmet-async for meta tags, react-ga4 for analytics

## Run locally

Requires Node.js 20 or newer and a Firebase project with Firestore and Google sign-in enabled.

```bash
npm install
cp .env.example .env    # then fill in the values
npm run dev             # Express + Vite middleware on http://localhost:3000
```

Environment variables (see `.env.example` for notes):

- Browser, compiled into the bundle: `VITE_FIREBASE_API_KEY`, `VITE_FIREBASE_AUTH_DOMAIN`, `VITE_FIREBASE_PROJECT_ID`, `VITE_FIREBASE_STORAGE_BUCKET`, `VITE_FIREBASE_MESSAGING_SENDER_ID`, `VITE_FIREBASE_APP_ID`, `VITE_FIREBASE_FIRESTORE_DATABASE_ID`, `VITE_GA_MEASUREMENT_ID`, `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE_DISPLAY`, `VITE_CONTACT_PHONE_E164`, `VITE_SUPER_ADMIN_EMAILS`
- Server only: `PORT`, `NODE_ENV`, `SMTP_HOST`, `SMTP_PORT`, `SMTP_SECURE`, `SMTP_USER`, `SMTP_PASS`, `EMAIL_FROM`, `CONTACT_EMAIL`

Before deploying the rules, replace `admin@example.com` in `firestore.rules` with the Google account that should bootstrap as super-admin, and put the same address in `VITE_SUPER_ADMIN_EMAILS`.

Deploy options:

- Static: `npm run build` and upload `dist/` to any static host. `.htaccess` covers Apache. The email endpoint will not exist, but leads are still saved.
- Node: `npm run build`, then run `server.ts` with `NODE_ENV=production`. It serves `dist/` and the email endpoint.

## Structure

```
server.ts                 Express: security headers, rate limits, /api/send-email, static serving
firestore.rules           Access control and validation (the real backend)
firebase-blueprint.json   Entity descriptions for products, leads and users
vite.config.ts            Vite, Tailwind and the prerender plugin
public/                   Logos, robots.txt, sitemap.xml, llms.txt, .htaccess
src/
  main.tsx                Entry point and error boundary
  App.tsx                 Routes
  firebase.ts             Firebase init and Firestore error helper
  siteConfig.ts           Contact details, admin emails and GA id from env
  components/             Layout, Navbar, Footer, SEO
  pages/                  One file per route, including Admin.tsx
```

## Status

The site is in use. Things I would fix next:

- Prerendering does not work yet. The plugin produces empty shells and has failed to load on some Node setups (`require is not defined in ES module scope`). Moving to a maintained prerender step or a framework with static generation would fix SEO properly.
- The whole app, including the 1,500-line admin panel, ships as one JS bundle of about 1.1 MB. Lazy loading the admin route and heavier pages would cut that a lot.
- The form emails build their HTML body from raw user input. The server should escape it or build the HTML itself.
- A user with `can_manage_users` can change other users' roles, including their own, to any non-super-admin role.
- Marketplace and About keep a live Firestore listener open for every visitor. A one-off `getDocs` would be cheaper for public pages.
- `@google/genai`, `firebase-admin` and `sharp` are leftovers from the template and are not used.
- There are no automated tests.

## About this copy

This is a cleaned public copy of the working project. Removed or changed:

- The Firebase web config file, `.env` files, build output, `node_modules` and build logs.
- The 80 MB hero background video (`public/Landing Page.mp4`). The home page still points at it, so add your own video at that path or remove the `<video>` element.
- Hard-coded contact email, phone and WhatsApp number, admin emails and the GA measurement id, now read from env vars via `src/siteConfig.ts`.
- The inline Google tag in `index.html`, which double-counted page views alongside `react-ga4`.
- An unused `GEMINI_API_KEY` define in `vite.config.ts` that would have inlined a secret into the client bundle if anything had referenced it.
- Metadata chunks in the logo PNGs.
- `firestore.rules` now only lets a new user create a `pending` profile. The previous rule let any signed-in user create their own profile with any role.
