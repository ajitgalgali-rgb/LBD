const http = require("node:http");
const fs = require("node:fs");
const fsp = require("node:fs/promises");
const path = require("node:path");

const rootDir = __dirname;
const dataDir = path.join(rootDir, "data");
const dbPath = path.join(dataDir, "database.json");
const port = Number(process.env.PORT || 4173);

const seedBusinesses = [
  { name: "Shree Sai Electrician", category: "Electricians", owner: "Mahesh Jadhav", phone: "+91 98220 44118", city: "Pune", area: "Baner", rating: 4.8, reviews: 218, open: true, verified: true, premium: "Featured", hours: "8:00 AM - 10:00 PM", initials: "SE" },
  { name: "Rani Medical & General", category: "Medical Stores", owner: "Rani Patil", phone: "+91 98765 12340", city: "Nashik", area: "College Road", rating: 4.7, reviews: 146, open: true, verified: true, premium: "Premium", hours: "7:30 AM - 11:00 PM", initials: "RM" },
  { name: "Fresh Bite Sandwich Cart", category: "Food Carts", owner: "Imran Shaikh", phone: "+91 90044 77880", city: "Mumbai", area: "Dadar", rating: 4.5, reviews: 312, open: false, verified: true, premium: "Free", hours: "5:00 PM - 11:30 PM", initials: "FB" },
  { name: "Om Sai Shoe Repair", category: "Cobbler", owner: "Suresh More", phone: "+91 78880 22011", city: "Nagpur", area: "Sitabuldi", rating: 4.3, reviews: 89, open: true, verified: false, premium: "Free", hours: "9:00 AM - 8:00 PM", initials: "OS" },
  { name: "Asha Home Tuition", category: "Tuition Teachers", owner: "Asha Kulkarni", phone: "+91 97666 90112", city: "Pune", area: "Kothrud", rating: 4.9, reviews: 74, open: true, verified: true, premium: "Featured", hours: "4:00 PM - 9:00 PM", initials: "AT" },
  { name: "QuickFix Bike Mechanics", category: "Mechanics", owner: "Rohit Yadav", phone: "+91 91234 56789", city: "Indore", area: "Vijay Nagar", rating: 4.2, reviews: 131, open: true, verified: true, premium: "Premium", hours: "8:30 AM - 9:30 PM", initials: "QB" },
  { name: "Style Street Hair Studio", category: "Salons", owner: "Neha Salunkhe", phone: "+91 98190 33445", city: "Thane", area: "Naupada", rating: 4.6, reviews: 128, open: true, verified: true, premium: "Premium", hours: "10:00 AM - 9:00 PM", initials: "SS" }
];

function createSeedDatabase() {
  return {
    businesses: seedBusinesses,
    users: [
      { id: "USR-1001", name: "Mahesh Jadhav", role: "business_owner", phone: "+91 98220 44118", city: "Pune", status: "Active", joined: "2026-03-12", listings: 1 },
      { id: "USR-1002", name: "Rani Patil", role: "business_owner", phone: "+91 98765 12340", city: "Nashik", status: "Active", joined: "2026-02-24", listings: 1 },
      { id: "USR-1003", name: "Imran Shaikh", role: "business_owner", phone: "+91 90044 77880", city: "Mumbai", status: "Pending KYC", joined: "2026-04-04", listings: 1 },
      { id: "USR-1004", name: "Anita Deshmukh", role: "city_admin", phone: "+91 92222 44111", city: "Pune", status: "Active", joined: "2026-01-10", listings: 0 },
      { id: "USR-1005", name: "Platform Owner", role: "super_admin", phone: "+91 90000 00001", city: "India", status: "Active", joined: "2026-01-01", listings: 0 },
      { id: "USR-1006", name: "Neha Salunkhe", role: "business_owner", phone: "+91 98190 33445", city: "Thane", status: "Active", joined: "2026-05-21", listings: 1 }
    ],
    listings: [
      { id: "LST-2101", business: "Shree Sai Electrician", owner: "Mahesh Jadhav", city: "Pune", plan: "Featured", status: "Approved", verification: "Verified" },
      { id: "LST-2102", business: "Rani Medical & General", owner: "Rani Patil", city: "Nashik", plan: "Premium", status: "Approved", verification: "Verified" },
      { id: "LST-2103", business: "Fresh Bite Sandwich Cart", owner: "Imran Shaikh", city: "Mumbai", plan: "Free", status: "Pending", verification: "Phone only" },
      { id: "LST-2104", business: "Om Sai Shoe Repair", owner: "Suresh More", city: "Nagpur", plan: "Free", status: "Pending", verification: "Unverified" },
      { id: "LST-2105", business: "Style Street Hair Studio", owner: "Neha Salunkhe", city: "Thane", plan: "Premium", status: "Approved", verification: "Verified" },
      { id: "LST-2106", business: "Asha Home Tuition", owner: "Asha Kulkarni", city: "Pune", plan: "Featured", status: "Approved", verification: "Verified" },
      { id: "LST-2107", business: "QuickFix Bike Mechanics", owner: "Rohit Yadav", city: "Indore", plan: "Premium", status: "Approved", verification: "Verified" }
    ],
    subscriptions: [
      { id: "SUB-501", business: "Shree Sai Electrician", plan: "Featured", amount: "Rs.10/Day", payment: "Paid", renews: "2026-06-12", invoice: "GST-INV-501" },
      { id: "SUB-502", business: "Rani Medical & General", plan: "Premium", amount: "Rs.5/Day", payment: "Paid", renews: "2026-06-24", invoice: "GST-INV-502" },
      { id: "SUB-503", business: "QuickFix Bike Mechanics", plan: "Premium", amount: "Rs.5/Day", payment: "Reminder due", renews: "2026-06-18", invoice: "Draft" }
    ],
    leads: [
      { id: "LED-9001", business: "Shree Sai Electrician", type: "WhatsApp", visitor: "Visitor from Baner", city: "Pune", time: "Today 10:20 AM", status: "New" },
      { id: "LED-9002", business: "Rani Medical & General", type: "Call", visitor: "Visitor from College Road", city: "Nashik", time: "Today 9:05 AM", status: "Viewed" },
      { id: "LED-9003", business: "Asha Home Tuition", type: "Direction", visitor: "Parent search", city: "Pune", time: "Yesterday", status: "New" }
    ],
    ads: [
      { id: "ADS-301", title: "Pune City Sponsor", position: "Header", city: "Pune", expiry: "2026-08-31", price: "Rs.5/Day", media: "Image", mediaType: "Image", impressions: "2.4M", clicks: "18,420", status: "Active" },
      { id: "ADS-302", title: "Coaching Class Banner", position: "Homepage Body", city: "Nashik", expiry: "2026-06-30", price: "Rs.5/Day", media: "Image", mediaType: "Image", impressions: "820K", clicks: "5,110", status: "Active" },
      { id: "ADS-303", title: "Mechanic Search Boost", position: "In-Listing", city: "Indore", expiry: "2026-05-28", price: "Rs.5/Day", media: "Image", mediaType: "Image", impressions: "91K", clicks: "840", status: "Active" },
      { id: "ADS-304", title: "Local Services Sidebar", position: "Sidebar", city: "Pune", expiry: "2026-07-31", price: "Rs.5/Day", media: "Image", mediaType: "Image", impressions: "0", clicks: "0", status: "Active" },
      { id: "ADS-305", title: "Footer City Package", position: "Footer", city: "India", expiry: "2026-07-31", price: "Rs.5/Day", media: "Image", mediaType: "Image", impressions: "0", clicks: "0", status: "Active" },
      { id: "ADS-306", title: "Launch Popup Promo", position: "Popup", city: "India", expiry: "2026-07-31", price: "Rs.5/Day", media: "Image", mediaType: "Image", impressions: "0", clicks: "0", status: "Active" }
    ],
    adEvents: [],
    testimonials: [
      { id: "TST-101", name: "Meena, salon owner", city: "Pune", quote: "Customers can call or WhatsApp directly. I do not need to learn complicated software.", status: "Published" },
      { id: "TST-102", name: "Partner dashboard preview", city: "Nashik", quote: "City admin approval keeps the listings clean, and local ad packages make revenue possible from day one.", status: "Published" }
    ]
  };
}

async function readDb() {
  await fsp.mkdir(dataDir, { recursive: true });
  try {
    return JSON.parse(await fsp.readFile(dbPath, "utf8"));
  } catch {
    const seed = createSeedDatabase();
    await writeDb(seed);
    return seed;
  }
}

async function writeDb(db) {
  await fsp.mkdir(dataDir, { recursive: true });
  await fsp.writeFile(dbPath, JSON.stringify(db, null, 2));
}

function nextId(rows, prefix, start) {
  const highest = rows.reduce((max, row) => {
    const number = Number(String(row.id || "").replace(/\D/g, ""));
    return Number.isFinite(number) ? Math.max(max, number) : max;
  }, start);
  return `${prefix}-${highest + 1}`;
}

function parseCount(value) {
  const normalized = String(value || "0").trim().toUpperCase().replace(/,/g, "");
  const number = Number.parseFloat(normalized);
  if (!Number.isFinite(number)) return 0;
  if (normalized.endsWith("M")) return Math.round(number * 1000000);
  if (normalized.endsWith("K")) return Math.round(number * 1000);
  return Math.round(number);
}

function formatCount(value) {
  return new Intl.NumberFormat("en-IN").format(parseCount(value));
}

function json(res, status, payload) {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify(payload));
}

async function readBody(req) {
  let body = "";
  for await (const chunk of req) body += chunk;
  return body ? JSON.parse(body) : {};
}

function removeById(rows, id) {
  const index = rows.findIndex((item) => item.id === id);
  if (index === -1) return null;
  return rows.splice(index, 1)[0];
}

function publicBusinesses(db) {
  const approved = new Set(db.listings.filter((row) => row.status === "Approved").map((row) => row.business));
  return db.businesses.filter((business) => approved.has(business.name));
}

async function handleApi(req, res, url) {
  const db = await readDb();

  if (req.method === "GET" && url.pathname === "/api/admin-data") {
    return json(res, 200, { ...db, businesses: publicBusinesses(db) });
  }

  if (req.method === "GET" && url.pathname === "/api/businesses") {
    return json(res, 200, publicBusinesses(db));
  }

  if (req.method === "POST" && url.pathname === "/api/owner-listings") {
    const payload = await readBody(req);
    const user = {
      id: nextId(db.users, "USR", 1000),
      name: payload.ownerName,
      role: "business_owner",
      phone: payload.phone,
      city: payload.city,
      status: "Pending KYC",
      joined: new Date().toISOString().slice(0, 10),
      listings: 1
    };
    const listing = {
      id: nextId(db.listings, "LST", 2100),
      business: payload.businessName,
      owner: payload.ownerName,
      city: payload.city,
      plan: payload.plan,
      status: "Pending",
      verification: "Phone pending"
    };
    const business = {
      name: payload.businessName,
      category: payload.category,
      owner: payload.ownerName,
      phone: payload.phone,
      city: payload.city,
      area: payload.area,
      rating: 0,
      reviews: 0,
      open: true,
      verified: false,
      premium: payload.plan,
      hours: "Pending timings",
      initials: String(payload.businessName || "NA").split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase()
    };
    db.users.unshift(user);
    db.listings.unshift(listing);
    db.businesses.unshift(business);
    await writeDb(db);
    return json(res, 201, { user, listing, business });
  }

  if (req.method === "POST" && url.pathname === "/api/ads") {
    const ad = { ...(await readBody(req)), id: nextId(db.ads, "ADS", 300) };
    db.ads.unshift(ad);
    await writeDb(db);
    return json(res, 201, ad);
  }

  const adPatch = url.pathname.match(/^\/api\/ads\/([^/]+)$/);
  if (adPatch && req.method === "PATCH") {
    const ad = db.ads.find((row) => row.id === decodeURIComponent(adPatch[1]));
    if (!ad) return json(res, 404, { error: "Ad not found" });
    Object.assign(ad, await readBody(req));
    await writeDb(db);
    return json(res, 200, ad);
  }

  if (adPatch && req.method === "DELETE") {
    const deleted = removeById(db.ads, decodeURIComponent(adPatch[1]));
    if (!deleted) return json(res, 404, { error: "Ad not found" });
    await writeDb(db);
    return json(res, 200, deleted);
  }

  const adEvent = url.pathname.match(/^\/api\/ads\/([^/]+)\/event$/);
  if (adEvent && req.method === "POST") {
    const ad = db.ads.find((row) => row.id === decodeURIComponent(adEvent[1]));
    if (!ad) return json(res, 404, { error: "Ad not found" });
    const payload = await readBody(req);
    const type = payload.type === "click" ? "Click" : "Impression";
    const key = type === "Click" ? "clicks" : "impressions";
    ad[key] = formatCount(parseCount(ad[key]) + 1);
    ad.lastEvent = new Date().toISOString();
    db.adEvents.unshift({
      id: `EVT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
      adId: ad.id,
      title: ad.title,
      type,
      position: ad.position,
      city: ad.city || "India",
      time: new Date().toLocaleString("en-IN")
    });
    db.adEvents = db.adEvents.slice(0, 200);
    await writeDb(db);
    return json(res, 201, ad);
  }

  if (req.method === "POST" && url.pathname === "/api/testimonials") {
    const testimonial = { ...(await readBody(req)), id: nextId(db.testimonials, "TST", 100) };
    db.testimonials.unshift(testimonial);
    await writeDb(db);
    return json(res, 201, testimonial);
  }

  const collectionRoute = url.pathname.match(/^\/api\/(users|listings|subscriptions|leads|adEvents|testimonials)\/([^/]+)$/);
  if (collectionRoute && req.method === "PATCH") {
    const [, collection, rawId] = collectionRoute;
    const row = db[collection].find((item) => item.id === decodeURIComponent(rawId));
    if (!row) return json(res, 404, { error: "Record not found" });
    const updates = await readBody(req);
    Object.assign(row, updates);
    if (collection === "listings" && Object.hasOwn(updates, "status")) {
      const business = db.businesses.find((item) => item.name === row.business);
      if (business) {
        business.verified = row.status === "Approved";
      }
    }
    await writeDb(db);
    return json(res, 200, row);
  }

  if (collectionRoute && req.method === "DELETE") {
    const [, collection, rawId] = collectionRoute;
    const deleted = removeById(db[collection], decodeURIComponent(rawId));
    if (!deleted) return json(res, 404, { error: "Record not found" });
    if (collection === "listings") {
      const stillHasListing = db.listings.some((listing) => listing.business === deleted.business);
      if (!stillHasListing) {
        db.businesses = db.businesses.filter((business) => business.name !== deleted.business);
      }
    }
    await writeDb(db);
    return json(res, 200, deleted);
  }

  return json(res, 404, { error: "API route not found" });
}

function serveStatic(req, res, url) {
  const requested = url.pathname === "/" ? "/index.html" : decodeURIComponent(url.pathname);
  const filePath = path.normalize(path.join(rootDir, requested));
  if (!filePath.startsWith(rootDir)) {
    res.writeHead(403);
    res.end("Forbidden");
    return;
  }
  const ext = path.extname(filePath).toLowerCase();
  const types = {
    ".html": "text/html; charset=utf-8",
    ".js": "text/javascript; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".svg": "image/svg+xml"
  };
  fs.createReadStream(filePath)
    .on("error", () => {
      res.writeHead(404);
      res.end("Not found");
    })
    .once("open", () => res.writeHead(200, { "Content-Type": types[ext] || "application/octet-stream" }))
    .pipe(res);
}

function createServer() {
  return http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host}`);
    if (url.pathname.startsWith("/api/")) {
      await handleApi(req, res, url);
      return;
    }
    serveStatic(req, res, url);
  } catch (error) {
    json(res, 500, { error: error.message });
  }
  });
}

if (require.main === module) {
  createServer().listen(port, () => {
    console.log(`India Local Connect running at http://localhost:${port}`);
    console.log(`Database file: ${dbPath}`);
  });
}

module.exports = { createServer, dbPath };
