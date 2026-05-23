CREATE EXTENSION IF NOT EXISTS postgis;

CREATE TYPE user_role AS ENUM ('visitor', 'business_owner', 'city_admin', 'super_admin');
CREATE TYPE listing_status AS ENUM ('draft', 'pending_review', 'approved', 'rejected', 'suspended');
CREATE TYPE plan_code AS ENUM ('free', 'premium', 'featured');
CREATE TYPE ad_position AS ENUM ('header', 'homepage_body', 'sidebar', 'footer', 'in_listing', 'popup', 'sponsored_search');
CREATE TYPE payment_status AS ENUM ('created', 'authorized', 'captured', 'failed', 'refunded');

CREATE TABLE users (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  role user_role NOT NULL DEFAULT 'visitor',
  full_name TEXT,
  phone TEXT UNIQUE,
  email TEXT UNIQUE,
  preferred_language TEXT NOT NULL DEFAULT 'en',
  city TEXT,
  is_phone_verified BOOLEAN NOT NULL DEFAULT FALSE,
  is_email_verified BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE categories (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,
  slug TEXT NOT NULL UNIQUE,
  parent_id UUID REFERENCES categories(id),
  icon_name TEXT,
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE cities (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  state TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  country TEXT NOT NULL DEFAULT 'India',
  location GEOGRAPHY(Point, 4326),
  is_active BOOLEAN NOT NULL DEFAULT TRUE
);

CREATE TABLE areas (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  city_id UUID NOT NULL REFERENCES cities(id),
  name TEXT NOT NULL,
  slug TEXT NOT NULL,
  location GEOGRAPHY(Point, 4326),
  UNIQUE (city_id, slug)
);

CREATE TABLE businesses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  owner_id UUID NOT NULL REFERENCES users(id),
  category_id UUID NOT NULL REFERENCES categories(id),
  city_id UUID NOT NULL REFERENCES cities(id),
  area_id UUID REFERENCES areas(id),
  name TEXT NOT NULL,
  slug TEXT NOT NULL UNIQUE,
  owner_name TEXT,
  phone TEXT NOT NULL,
  whatsapp TEXT,
  email TEXT,
  address TEXT,
  map_url TEXT,
  location GEOGRAPHY(Point, 4326),
  description TEXT,
  opening_hours JSONB NOT NULL DEFAULT '{}'::jsonb,
  status listing_status NOT NULL DEFAULT 'draft',
  is_verified BOOLEAN NOT NULL DEFAULT FALSE,
  profile_completeness INTEGER NOT NULL DEFAULT 0,
  average_rating NUMERIC(2, 1) NOT NULL DEFAULT 0,
  review_count INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX businesses_location_idx ON businesses USING GIST (location);
CREATE INDEX businesses_city_category_idx ON businesses (city_id, category_id, status);
CREATE INDEX businesses_search_idx ON businesses USING GIN (to_tsvector('english', name || ' ' || coalesce(description, '')));

CREATE TABLE business_media (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  media_type TEXT NOT NULL CHECK (media_type IN ('logo', 'photo', 'video')),
  url TEXT NOT NULL,
  alt_text TEXT,
  sort_order INTEGER NOT NULL DEFAULT 0,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE plans (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  code plan_code NOT NULL UNIQUE,
  name TEXT NOT NULL,
  daily_price_paise INTEGER NOT NULL,
  photo_limit INTEGER NOT NULL,
  ranking_weight INTEGER NOT NULL,
  features JSONB NOT NULL DEFAULT '[]'::jsonb
);

CREATE TABLE subscriptions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  plan_id UUID NOT NULL REFERENCES plans(id),
  starts_at TIMESTAMPTZ NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  auto_renew BOOLEAN NOT NULL DEFAULT FALSE,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE payments (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  subscription_id UUID REFERENCES subscriptions(id),
  provider TEXT NOT NULL,
  provider_order_id TEXT,
  provider_payment_id TEXT,
  amount_paise INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'INR',
  status payment_status NOT NULL DEFAULT 'created',
  raw_payload JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE invoices (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  payment_id UUID NOT NULL REFERENCES payments(id),
  invoice_number TEXT NOT NULL UNIQUE,
  gstin TEXT,
  buyer_name TEXT,
  buyer_address TEXT,
  taxable_amount_paise INTEGER NOT NULL,
  gst_amount_paise INTEGER NOT NULL,
  total_amount_paise INTEGER NOT NULL,
  pdf_url TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  user_id UUID REFERENCES users(id),
  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment TEXT,
  is_approved BOOLEAN NOT NULL DEFAULT FALSE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE leads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  visitor_id UUID REFERENCES users(id),
  lead_type TEXT NOT NULL CHECK (lead_type IN ('call', 'whatsapp', 'direction', 'share', 'inquiry')),
  source_page TEXT,
  metadata JSONB NOT NULL DEFAULT '{}'::jsonb,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE ads (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  advertiser_user_id UUID REFERENCES users(id),
  title TEXT NOT NULL,
  media_type TEXT NOT NULL CHECK (media_type IN ('image', 'video', 'adsense')),
  media_url TEXT,
  target_url TEXT,
  position ad_position NOT NULL,
  city_id UUID REFERENCES cities(id),
  category_id UUID REFERENCES categories(id),
  starts_at TIMESTAMPTZ NOT NULL,
  expires_at TIMESTAMPTZ NOT NULL,
  is_active BOOLEAN NOT NULL DEFAULT TRUE,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE ad_events (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  ad_id UUID NOT NULL REFERENCES ads(id) ON DELETE CASCADE,
  event_type TEXT NOT NULL CHECK (event_type IN ('impression', 'click')),
  visitor_id UUID REFERENCES users(id),
  ip_hash TEXT,
  user_agent TEXT,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE reports (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID NOT NULL REFERENCES businesses(id) ON DELETE CASCADE,
  reporter_user_id UUID REFERENCES users(id),
  reason TEXT NOT NULL,
  details TEXT,
  status TEXT NOT NULL DEFAULT 'open',
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO plans (code, name, daily_price_paise, photo_limit, ranking_weight, features) VALUES
  ('free', 'Free Listing', 0, 3, 10, '["Basic profile", "Phone number", "Address"]'),
  ('premium', 'Premium Listing', 500, 10, 50, '["Higher ranking", "Premium badge", "Lead dashboard", "WhatsApp button"]'),
  ('featured', 'Featured Listing', 1000, 20, 100, '["Top ranking", "Featured badge", "Sponsored placement", "Priority visibility"]');
