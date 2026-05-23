# API Architecture

Base path: `/api/v1`

## Authentication

- `POST /auth/request-otp` sends SMS or WhatsApp OTP.
- `POST /auth/verify-otp` returns access and refresh tokens.
- `POST /auth/refresh` rotates tokens.
- `POST /auth/logout` invalidates refresh token.

Roles:

- `visitor`
- `business_owner`
- `city_admin`
- `super_admin`

## Business Listings

- `GET /businesses` supports `q`, `city`, `area`, `category`, `rating`, `openNow`, `verified`, `premium`, `lat`, `lng`, and `radiusKm`.
- `GET /businesses/:slug` returns listing details, gallery, reviews, ads, and schema payload.
- `POST /businesses` creates a draft listing for an owner.
- `PATCH /businesses/:id` edits owner-controlled fields.
- `POST /businesses/:id/photos` uploads logo and gallery photos.
- `POST /businesses/:id/submit` sends listing to city admin review.
- `POST /businesses/:id/report` lets visitors report fake or incorrect listings.

Ranking order:

1. Featured premium listings
2. Premium listings
3. Verified listings
4. Distance or city/area relevance
5. Rating and review quality
6. Freshness and profile completeness

## Leads

- `POST /businesses/:id/leads` records call, WhatsApp, direction, share, and inquiry events.
- `GET /owner/leads` shows business-owner lead analytics.
- `GET /admin/leads` supports city-wise lead reporting.

## Reviews

- `GET /businesses/:id/reviews`
- `POST /businesses/:id/reviews`
- `PATCH /reviews/:id/moderate`

## Ads

- `GET /ads/serve` returns ads by placement, city, area, category, and device.
- `POST /ads/:id/impression` tracks impressions.
- `POST /ads/:id/click` tracks clicks.
- `POST /admin/ads` creates image or video ads.
- `PATCH /admin/ads/:id` edits placement, targeting, expiry, budget, status, or media.

Placements:

- `header`
- `homepage_body`
- `sidebar`
- `footer`
- `in_listing`
- `popup`
- `sponsored_search`

## Subscriptions and Payments

- `GET /plans` returns Free, Premium, Featured, and Advertising plans.
- `POST /payments/razorpay/order` creates a Razorpay order.
- `POST /payments/razorpay/webhook` verifies payment events and updates subscription state.
- `POST /payments/upi/intent` creates a UPI payment intent.
- `GET /owner/invoices` returns GST invoices.
- `POST /subscriptions/:id/cancel-auto-renew`

Plans:

- Free Listing: Rs.0
- Premium Listing: Rs.5/day
- Featured Listing: Rs.10/day
- Advertising: Rs.5/day

Webhook requirements:

- Verify Razorpay signature.
- Store raw event payload.
- Make subscription updates idempotent.
- Generate invoice only after confirmed payment.
- Send renewal reminders 30, 7, and 1 day before expiry.

## Admin

City Admin:

- `GET /city-admin/listings`
- `PATCH /city-admin/listings/:id/approve`
- `PATCH /city-admin/listings/:id/reject`
- `GET /city-admin/ads`
- `PATCH /city-admin/ads/:id/moderate`
- `GET /city-admin/subscriptions`

Super Admin:

- `GET /super-admin/analytics`
- `GET /super-admin/users`
- `PATCH /super-admin/users/:id`
- `GET /super-admin/revenue`
- `GET /super-admin/cms/pages`
- `POST /super-admin/cms/pages`

## SEO

- `GET /:city`
- `GET /:city/:category`
- `GET /:city/:area/:category`
- `GET /business/:slug`
- `GET /sitemap.xml`
- `GET /robots.txt`

Use schema types:

- `LocalBusiness`
- `Store`
- `MedicalBusiness`
- `FoodEstablishment`
- `HomeAndConstructionBusiness`
- `Review`
- `AggregateRating`

## AI and Future Features

- `GET /recommendations` returns AI-assisted business recommendations based on category, city, time, rating, and user intent.
- `POST /voice-search` converts spoken local-language searches into structured filters.
- `POST /chatbot/message` handles visitor and owner support queries.
- `POST /push/subscribe` stores notification subscriptions.
