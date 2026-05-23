# India Local Connect

A mobile-first starter web app for a hyperlocal Indian business directory. It supports discovery, category/city/area filtering, premium listing presentation, ad placements, owner onboarding, admin dashboard previews, and documentation for backend implementation.

## Open the app

Run the local app server:

```powershell
npm.cmd start
```

Then open:

- Homepage: `http://localhost:4173`
- Admin: `http://localhost:4173/admin.html`

The app now uses a local server-side database file at `data/database.json`. The file is created automatically the first time the server starts.

## Included

- Responsive homepage and listing discovery UI
- Category icons and search filters
- Header, body, sidebar, footer, in-listing, and popup ad placements
- Business listing cards with call, WhatsApp, directions, share, ratings, hours, and badges
- Owner onboarding form and subscription plan UI
- Separate `admin.html` login page for City Admin and Super Admin review
- Admin dashboard with database-backed users, listings, subscriptions, leads, and ads tables
- Admin actions for demo data: suspend/activate users, approve/reject listings, pause/activate ads, mark leads viewed
- Admin ad creation form for header, body, sidebar, footer, in-listing, popup, and sponsored search ads
- Demo image/video ad upload with preview; uploaded demo media is persisted in the local database file. Production should upload media to S3, Cloudinary, or another secured object store
- Admin testimonial form and moderation tab; only published testimonials appear on the public homepage
- Working local ad tracking: public ad slots record impressions when viewed and clicks when tapped, then save totals into the database-backed admin Ads table and a recent Ad Events report
- English, Hindi, and Marathi hero copy switcher
- SEO meta tags, canonical tag, Open Graph tags, and schema markup
- Backend architecture and database schema docs

## Recommended production stack

- Frontend: Next.js with App Router
- Backend: Node.js with NestJS or Express
- Database: PostgreSQL with PostGIS for near-me search
- Cache/search: Redis and OpenSearch or Meilisearch
- Auth: JWT with OTP login, Firebase Auth, Auth0, or custom SMS OTP
- Payments: Razorpay Orders API, UPI intent, webhook verification
- Maps: Google Maps Places and Geocoding API
- Hosting: Vercel for frontend, AWS ECS/Lambda for API, RDS PostgreSQL
- Media: S3-compatible object storage with image compression

## Production priorities

1. Convert this static UI into Next.js pages and shared components.
2. Add OTP-based owner login and admin role controls.
3. Implement PostgreSQL schema from `database-schema.sql`.
4. Build APIs from `api-architecture.md`.
5. Add Razorpay webhooks before enabling paid plans.
6. Add city/category SEO pages and XML sitemaps.
7. Add moderation tools before opening public submissions.

## Admin demo notes

The admin console is on `admin.html` behind a demo login.

Demo credentials:

- Login: `admin@indialocalconnect.local`
- Password: `Admin@123`

The gate is only for local review. Admin data is stored in the local server database file, and the login session uses `sessionStorage`. For production, replace the demo login with protected APIs, enforce role permissions, add audit logs, and move from the local JSON database file to PostgreSQL.

Ad impressions and clicks are tracked through local API endpoints and saved in `data/database.json`. In production, protect those endpoints and add visitor/IP deduplication so reports are accurate across devices and users.

## Indian local business considerations

- Keep onboarding fields short and save drafts automatically.
- Use WhatsApp as the primary lead channel.
- Support low-bandwidth images and compressed thumbnails.
- Let city admins help non-technical vendors complete profiles.
- Use clear verification badges and report controls to reduce fake listings.
- Keep premium upsell simple: higher ranking, badge, more photos, and lead visibility.
