const categories = [
  "Shops",
  "Plumbers",
  "Electricians",
  "Carpenters",
  "Medical Stores",
  "Food Carts",
  "Cobbler",
  "Salons",
  "Mechanics",
  "Tuition Teachers",
  "Freelancers",
  "Home Services"
];

const translations = {
  en: {
    heroTitle: "Find trusted local businesses in every city, town, and village.",
    heroSubtitle: "Search shops, repair services, tutors, medical stores, salons, food carts, freelancers, and more with WhatsApp-first contact."
  },
  hi: {
    heroTitle: "हर शहर, कस्बे और गांव में भरोसेमंद स्थानीय व्यवसाय खोजें।",
    heroSubtitle: "दुकान, रिपेयर सेवा, ट्यूटर, मेडिकल स्टोर, सैलून, फूड कार्ट और फ्रीलांसर से सीधे WhatsApp पर जुड़ें।"
  },
  mr: {
    heroTitle: "प्रत्येक शहर, गाव आणि परिसरातील विश्वासू स्थानिक व्यवसाय शोधा.",
    heroSubtitle: "दुकाने, दुरुस्ती सेवा, शिक्षक, मेडिकल स्टोअर्स, सलून, फूड कार्ट आणि फ्रीलान्सर्सशी WhatsApp वर संपर्क करा."
  }
};

const defaultTestimonials = [
  { id: "TST-101", name: "Meena, salon owner", city: "Pune", quote: "Customers can call or WhatsApp directly. I do not need to learn complicated software.", status: "Published" },
  { id: "TST-102", name: "Partner dashboard preview", city: "Nashik", quote: "City admin approval keeps the listings clean, and local ad packages make revenue possible from day one.", status: "Published" }
];

let businesses = [
  {
    name: "Shree Sai Electrician",
    category: "Electricians",
    owner: "Mahesh Jadhav",
    phone: "+91 98220 44118",
    city: "Pune",
    area: "Baner",
    rating: 4.8,
    reviews: 218,
    open: true,
    verified: true,
    premium: "Featured",
    hours: "8:00 AM - 10:00 PM",
    initials: "SE"
  },
  {
    name: "Rani Medical & General",
    category: "Medical Stores",
    owner: "Rani Patil",
    phone: "+91 98765 12340",
    city: "Nashik",
    area: "College Road",
    rating: 4.7,
    reviews: 146,
    open: true,
    verified: true,
    premium: "Premium",
    hours: "7:30 AM - 11:00 PM",
    initials: "RM"
  },
  {
    name: "Fresh Bite Sandwich Cart",
    category: "Food Carts",
    owner: "Imran Shaikh",
    phone: "+91 90044 77880",
    city: "Mumbai",
    area: "Dadar",
    rating: 4.5,
    reviews: 312,
    open: false,
    verified: true,
    premium: "Free",
    hours: "5:00 PM - 11:30 PM",
    initials: "FB"
  },
  {
    name: "Om Sai Shoe Repair",
    category: "Cobbler",
    owner: "Suresh More",
    phone: "+91 78880 22011",
    city: "Nagpur",
    area: "Sitabuldi",
    rating: 4.3,
    reviews: 89,
    open: true,
    verified: false,
    premium: "Free",
    hours: "9:00 AM - 8:00 PM",
    initials: "OS"
  },
  {
    name: "Asha Home Tuition",
    category: "Tuition Teachers",
    owner: "Asha Kulkarni",
    phone: "+91 97666 90112",
    city: "Pune",
    area: "Kothrud",
    rating: 4.9,
    reviews: 74,
    open: true,
    verified: true,
    premium: "Featured",
    hours: "4:00 PM - 9:00 PM",
    initials: "AT"
  },
  {
    name: "QuickFix Bike Mechanics",
    category: "Mechanics",
    owner: "Rohit Yadav",
    phone: "+91 91234 56789",
    city: "Indore",
    area: "Vijay Nagar",
    rating: 4.2,
    reviews: 131,
    open: true,
    verified: true,
    premium: "Premium",
    hours: "8:30 AM - 9:30 PM",
    initials: "QB"
  },
  {
    name: "Style Street Hair Studio",
    category: "Salons",
    owner: "Neha Salunkhe",
    phone: "+91 98190 33445",
    city: "Thane",
    area: "Naupada",
    rating: 4.6,
    reviews: 128,
    open: true,
    verified: true,
    premium: "Premium",
    hours: "10:00 AM - 9:00 PM",
    initials: "SS"
  }
];

const state = {
  query: "",
  city: "",
  area: "",
  category: "",
  rating: "",
  openNow: false,
  verified: false,
  premium: false
};

const defaultAdminData = {
  businesses: businesses.map((business) => ({ ...business })),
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
    { id: "ADS-301", title: "Pune City Sponsor", position: "Header", city: "Pune", expiry: "2026-08-31", price: "Rs.5/Day", media: "Image", impressions: "2.4M", clicks: "18,420", status: "Active" },
    { id: "ADS-302", title: "Coaching Class Banner", position: "Homepage Body", city: "Nashik", expiry: "2026-06-30", price: "Rs.5/Day", media: "Image", impressions: "820K", clicks: "5,110", status: "Active" },
    { id: "ADS-303", title: "Mechanic Search Boost", position: "In-Listing", city: "Indore", expiry: "2026-05-28", price: "Rs.5/Day", media: "Image", impressions: "91K", clicks: "840", status: "Active" },
    { id: "ADS-304", title: "Local Services Sidebar", position: "Sidebar", city: "Pune", expiry: "2026-07-31", price: "Rs.5/Day", media: "Image", impressions: "0", clicks: "0", status: "Active" },
    { id: "ADS-305", title: "Footer City Package", position: "Footer", city: "India", expiry: "2026-07-31", price: "Rs.5/Day", media: "Image", impressions: "0", clicks: "0", status: "Active" },
    { id: "ADS-306", title: "Launch Popup Promo", position: "Popup", city: "India", expiry: "2026-07-31", price: "Rs.5/Day", media: "Image", impressions: "0", clicks: "0", status: "Active" }
  ],
  adEvents: [],
  testimonials: defaultTestimonials
};

const adminState = {
  tab: "users",
  query: "",
  data: loadAdminData()
};

const cityFilter = document.querySelector("#cityFilter");
const areaFilter = document.querySelector("#areaFilter");
const categoryFilter = document.querySelector("#categoryFilter");
const ownerCategory = document.querySelector("#ownerCategory");
const businessList = document.querySelector("#businessList");
const resultCount = document.querySelector("#resultCount");

function loadAdminData() {
  try {
    const stored = JSON.parse(localStorage.getItem("indiaLocalConnectAdminData")) || {};
    const merged = { ...structuredClone(defaultAdminData), ...stored };
    Object.keys(defaultAdminData).forEach((key) => {
      if (!Array.isArray(defaultAdminData[key])) return;
      const storedRows = Array.isArray(stored[key]) ? stored[key] : [];
      const storedIds = new Set(storedRows.map((row) => row.id));
      merged[key] = [
        ...storedRows,
        ...defaultAdminData[key].filter((row) => !storedIds.has(row.id))
      ];
    });
    const inListingAd = merged.ads.find((ad) => ad.id === "ADS-303");
    if (inListingAd && inListingAd.status === "Review") inListingAd.status = "Active";
    return merged;
  } catch {
    return structuredClone(defaultAdminData);
  }
}

function saveAdminData() {
  localStorage.setItem("indiaLocalConnectAdminData", JSON.stringify(adminState.data));
}

function publicAdminBusinesses(data) {
  return (data.listings || [])
    .filter((row) => row.status === "Approved")
    .map((listing) => {
      const business = (data.businesses || []).find((item) => item.name === listing.business);
      if (business) return business;
      const owner = (data.users || []).find((user) => user.name === listing.owner);
      return {
        name: listing.business,
        category: listing.category || "Local Business",
        owner: listing.owner,
        phone: owner?.phone || "",
        city: listing.city || owner?.city || "India",
        area: listing.area || listing.city || "Local area",
        rating: 0,
        reviews: 0,
        open: true,
        verified: true,
        premium: listing.plan || "Free",
        hours: "Pending timings",
        initials: String(listing.business || "NA").split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase()
      };
    });
}

async function apiRequest(path, options = {}) {
  if (window.location.protocol === "file:") {
    throw new Error("API is available when the app is opened through the local server.");
  }
  const response = await fetch(path, {
    headers: { "Content-Type": "application/json", ...(options.headers || {}) },
    ...options
  });
  if (!response.ok) throw new Error(`Request failed: ${response.status}`);
  return response.json();
}

async function loadDatabaseData() {
  try {
    const data = await apiRequest("/api/admin-data");
    businesses = Array.isArray(data.businesses) ? data.businesses : businesses;
    adminState.data = {
      businesses: data.businesses || [],
      users: data.users || [],
      listings: data.listings || [],
      subscriptions: data.subscriptions || [],
      leads: data.leads || [],
      ads: data.ads || [],
      adEvents: data.adEvents || [],
      testimonials: data.testimonials || []
    };
    return true;
  } catch {
    businesses = publicAdminBusinesses(adminState.data);
    return true;
  }
}

function parseCount(value) {
  if (typeof value === "number") return value;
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

function normalizePlacement(value) {
  return String(value || "").toLowerCase().replace(/[^a-z0-9]/g, "");
}

function isAdActive(ad) {
  if (!ad || ad.status !== "Active") return false;
  if (!ad.expiry) return true;
  const expiry = new Date(`${ad.expiry}T23:59:59`);
  return Number.isNaN(expiry.getTime()) || expiry >= new Date();
}

function findAdForPlacement(placement) {
  const normalized = normalizePlacement(placement);
  return adminState.data.ads.find((ad) => (
    normalizePlacement(ad.position) === normalized &&
    isAdActive(ad)
  ));
}

function adMediaSource(ad) {
  return ad.mediaDataUrl || ad.mediaUrl || "";
}

function isVideoAd(ad) {
  const source = adMediaSource(ad).split("?")[0].toLowerCase();
  return String(ad.uploadedFileType || "").startsWith("video/") ||
    String(ad.mediaType || "").toLowerCase() === "video" ||
    /\.(mp4|webm|ogg)$/i.test(source);
}

function renderAdSlot(slot, ad) {
  const source = adMediaSource(ad);
  const title = escapeHTML(ad.title || "Sponsored ad");
  const city = escapeHTML(ad.city || "India");
  const price = escapeHTML(ad.price || "Rs.5/Day");
  const closeButton = slot.id === "popupAd"
    ? `<button id="closePopup" aria-label="Close popup">Ã—</button>`
    : "";
  const action = ad.targetUrl ? `<span class="ad-cta">Open offer</span>` : "";
  const details = `
    <div class="ad-copy">
      <strong>${title}</strong>
      <span>${city} sponsor · ${price}</span>
      ${action}
    </div>
  `;

  if (source) {
    const safeSource = escapeHTML(source);
    const media = isVideoAd(ad)
      ? `<video class="ad-media" src="${safeSource}" muted autoplay loop playsinline></video>`
      : `<img class="ad-media" src="${safeSource}" alt="${title}">`;
    slot.innerHTML = `${closeButton}${media}`;
    slot.classList.add("has-media");
    return;
  }

  slot.innerHTML = `${closeButton}${details}`;
  slot.classList.remove("has-media");
}

function recordAdEvent(adId, eventType) {
  const ad = adminState.data.ads.find((item) => item.id === adId);
  if (!ad) return;
  const key = eventType === "click" ? "clicks" : "impressions";
  ad[key] = formatCount(parseCount(ad[key]) + 1);
  ad.lastEvent = new Date().toISOString();
  adminState.data.adEvents = adminState.data.adEvents || [];
  adminState.data.adEvents.unshift({
    id: `EVT-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
    adId: ad.id,
    title: ad.title,
    type: eventType === "click" ? "Click" : "Impression",
    position: ad.position,
    city: ad.city || "India",
    time: new Date().toLocaleString("en-IN")
  });
  adminState.data.adEvents = adminState.data.adEvents.slice(0, 200);
  saveAdminData();
  apiRequest(`/api/ads/${encodeURIComponent(adId)}/event`, {
    method: "POST",
    body: JSON.stringify({ type: eventType })
  }).catch(() => {});
}

function assignAdSlots() {
  document.querySelectorAll(".ad-slot").forEach((slot) => {
    const ad = findAdForPlacement(slot.dataset.position);
    if (!ad) return;
    slot.dataset.adId = ad.id;
    slot.dataset.adTitle = ad.title;
    slot.setAttribute("title", `${ad.title} · ${ad.price || "Rs.5/Day"}`);
    renderAdSlot(slot, ad);
  });
}

function observeAdImpressions() {
  assignAdSlots();
  const slots = document.querySelectorAll(".ad-slot[data-ad-id]:not([data-impression-bound='true'])");

  if (!("IntersectionObserver" in window)) {
    slots.forEach((slot) => {
      slot.dataset.impressionBound = "true";
      recordAdEvent(slot.dataset.adId, "impression");
    });
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      const slot = entry.target;
      recordAdEvent(slot.dataset.adId, "impression");
      currentObserver.unobserve(slot);
    });
  }, { threshold: 0.35 });

  slots.forEach((slot) => {
    slot.dataset.impressionBound = "true";
    observer.observe(slot);
  });
}

function uniqueValues(key) {
  return [...new Set(businesses.map((business) => business[key]))].sort();
}

function fillSelect(select, values) {
  values.forEach((value) => {
    const option = document.createElement("option");
    option.value = value;
    option.textContent = value;
    select.appendChild(option);
  });
}

function escapeHTML(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    "\"": "&quot;",
    "'": "&#39;"
  }[character]));
}

function getTestimonials() {
  return adminState.data.testimonials || defaultTestimonials;
}

function renderTestimonials() {
  const list = document.querySelector("#testimonialList");
  if (!list) return;
  const testimonials = getTestimonials().filter((testimonial) => testimonial.status === "Published");
  list.innerHTML = testimonials.map((testimonial) => `
    <blockquote>
      "${escapeHTML(testimonial.quote)}"
      <cite>${escapeHTML(testimonial.name)}${testimonial.city ? ` · ${escapeHTML(testimonial.city)}` : ""}</cite>
    </blockquote>
  `).join("") || `
    <blockquote>
      "Local business owners can collect calls, WhatsApp leads, and reviews from one simple profile."
      <cite>India Local Connect</cite>
    </blockquote>
  `;
}

function renderCategories() {
  const grid = document.querySelector("#categoryGrid");
  grid.innerHTML = categories.map((category) => `
    <button class="category-card" type="button" data-category="${category}" aria-pressed="false">
      <span class="category-icon">${category.slice(0, 2)}</span>
      <strong>${category}</strong>
    </button>
  `).join("");

  grid.querySelectorAll("button").forEach((button) => {
    button.addEventListener("click", () => {
      state.category = button.dataset.category;
      categoryFilter.value = state.category;
      updateCategoryActiveState();
      updateResultTitle();
      renderListings();
      document.querySelector(".results-area").scrollIntoView({ behavior: "smooth" });
    });
  });

  updateCategoryActiveState();
}

function updateCategoryActiveState() {
  document.querySelectorAll(".category-card").forEach((button) => {
    const isActive = button.dataset.category === state.category;
    button.classList.toggle("active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });
}

function updateResultTitle() {
  if (state.category) {
    document.querySelector("#resultTitle").textContent = `${state.category} near you`;
    return;
  }
  if (state.openNow && state.verified) {
    document.querySelector("#resultTitle").textContent = "Verified businesses near you";
    return;
  }
  document.querySelector("#resultTitle").textContent = "All businesses";
}

function getFilteredBusinesses() {
  return businesses.filter((business) => {
    const text = `${business.name} ${business.category} ${business.owner} ${business.area} ${business.city}`.toLowerCase();
    const matchesQuery = !state.query || text.includes(state.query.toLowerCase());
    const matchesCity = !state.city || business.city === state.city;
    const matchesArea = !state.area || business.area === state.area;
    const matchesCategory = !state.category || business.category === state.category;
    const matchesRating = !state.rating || business.rating >= Number(state.rating);
    const matchesOpen = !state.openNow || business.open;
    const matchesVerified = !state.verified || business.verified;
    const matchesPremium = !state.premium || business.premium !== "Free";
    return matchesQuery && matchesCity && matchesArea && matchesCategory && matchesRating && matchesOpen && matchesVerified && matchesPremium;
  }).sort((a, b) => {
    const rank = { Featured: 3, Premium: 2, Free: 1 };
    return rank[b.premium] - rank[a.premium] || b.rating - a.rating;
  });
}

function hasActiveFilters() {
  return Boolean(
    state.query ||
    state.city ||
    state.area ||
    state.category ||
    state.rating ||
    state.openNow ||
    state.verified ||
    state.premium
  );
}

function businessCard(business) {
  const mapUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${business.name} ${business.area} ${business.city}`)}`;
  const whatsappUrl = `https://wa.me/${business.phone.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi ${business.name}, I found you on India Local Connect.`)}`;
  return `
    <article class="business-card">
      <div class="business-photo" aria-hidden="true">${business.initials}</div>
      <div class="business-main">
        <div class="business-title-row">
          <h3>${business.name}</h3>
          ${business.premium !== "Free" ? `<span class="badge featured">${business.premium}</span>` : ""}
          ${business.verified ? `<span class="badge verified">Verified</span>` : ""}
        </div>
        <div class="business-meta">
          <span>${business.category}</span>
          <span>${business.area}, ${business.city}</span>
          <span>${business.open ? "Open now" : "Closed now"}</span>
          <span>${business.rating} rating (${business.reviews} reviews)</span>
        </div>
        <p class="muted">Owner: ${business.owner} · Hours: ${business.hours} · Phone: ${business.phone}</p>
        <div class="business-actions">
          <a class="action-btn strong" href="tel:${business.phone}">Call Now</a>
          <a class="action-btn" href="${whatsappUrl}" target="_blank" rel="noreferrer">WhatsApp</a>
          <a class="action-btn" href="${mapUrl}" target="_blank" rel="noreferrer">Directions</a>
          <button class="action-btn" type="button" data-share="${business.name}">Share</button>
          <button class="action-btn" type="button">Report</button>
        </div>
      </div>
    </article>
  `;
}

function renderListings() {
  const results = getFilteredBusinesses();
  resultCount.textContent = `${results.length} found`;
  if (!results.length) {
    const emptyTitle = businesses.length ? "No listings match these filters" : "No approved businesses yet";
    const emptyText = businesses.length && hasActiveFilters()
      ? "Clear the filters or choose another city, area, category, or rating."
      : "Approve at least one business in the admin Listings tab to show it on the homepage.";
    businessList.innerHTML = `<article class="business-card"><div class="business-main"><h3>${emptyTitle}</h3><p class="muted">${emptyText}</p></div></article>`;
    return;
  }

  businessList.innerHTML = results.map((business, index) => {
    const ad = index === 1 ? `<div class="in-listing-ad ad-slot" data-position="in-listing"><strong>In-listing ad</strong><span>Ad Size: 1000px X 180px image to be uploaded</span></div>` : "";
    return businessCard(business) + ad;
  }).join("");

  businessList.querySelectorAll("[data-share]").forEach((button) => {
    button.addEventListener("click", async () => {
      const text = `${button.dataset.share} on India Local Connect`;
      if (navigator.share) {
        await navigator.share({ title: text, text });
      } else {
        await navigator.clipboard.writeText(text);
        button.textContent = "Copied";
      }
    });
  });

  observeAdImpressions();
}

function syncAreas() {
  const selectedCity = cityFilter.value;
  areaFilter.innerHTML = `<option value="">All areas</option>`;
  const areas = businesses
    .filter((business) => !selectedCity || business.city === selectedCity)
    .map((business) => business.area);
  fillSelect(areaFilter, [...new Set(areas)].sort());
}

function optionExists(select, value) {
  return [...select.options].some((option) => option.value === value);
}

function resetFilterControls() {
  Object.assign(state, { query: "", city: "", area: "", category: "", rating: "", openNow: false, verified: false, premium: false });
  document.querySelector("#searchInput").value = "";
  cityFilter.value = "";
  syncAreas();
  areaFilter.value = "";
  categoryFilter.value = "";
  document.querySelector("#ratingFilter").value = "";
  document.querySelector("#openNowFilter").checked = false;
  document.querySelector("#verifiedFilter").checked = false;
  document.querySelector("#premiumFilter").checked = false;
  updateCategoryActiveState();
  updateResultTitle();
}

function refreshCityAndAreaOptions() {
  const selectedCity = state.city;
  const selectedArea = state.area;
  cityFilter.innerHTML = `<option value="">All cities</option>`;
  fillSelect(cityFilter, uniqueValues("city"));
  cityFilter.value = optionExists(cityFilter, selectedCity) ? selectedCity : "";
  state.city = cityFilter.value;
  syncAreas();
  areaFilter.value = optionExists(areaFilter, selectedArea) ? selectedArea : "";
  state.area = areaFilter.value;
}

async function refreshPublicListings() {
  const loaded = await loadDatabaseData();
  if (!loaded) return;
  refreshCityAndAreaOptions();
  renderListings();
  renderTestimonials();
}

function bindFilters() {
  document.querySelector("#searchForm").addEventListener("submit", (event) => {
    event.preventDefault();
    state.query = document.querySelector("#searchInput").value.trim();
    state.city = cityFilter.value;
    state.area = areaFilter.value;
    renderListings();
  });

  cityFilter.addEventListener("change", () => {
    state.city = cityFilter.value;
    state.area = "";
    syncAreas();
    renderListings();
  });

  areaFilter.addEventListener("change", () => {
    state.area = areaFilter.value;
    renderListings();
  });

  categoryFilter.addEventListener("change", () => {
    state.category = categoryFilter.value;
    updateCategoryActiveState();
    updateResultTitle();
    renderListings();
  });

  document.querySelector("#ratingFilter").addEventListener("change", (event) => {
    state.rating = event.target.value;
    renderListings();
  });

  document.querySelector("#openNowFilter").addEventListener("change", (event) => {
    state.openNow = event.target.checked;
    renderListings();
  });

  document.querySelector("#verifiedFilter").addEventListener("change", (event) => {
    state.verified = event.target.checked;
    renderListings();
  });

  document.querySelector("#premiumFilter").addEventListener("change", (event) => {
    state.premium = event.target.checked;
    renderListings();
  });

  document.querySelector("#nearMeBtn").addEventListener("click", () => {
    state.openNow = true;
    state.verified = true;
    document.querySelector("#openNowFilter").checked = true;
    document.querySelector("#verifiedFilter").checked = true;
    updateResultTitle();
    renderListings();
  });

  document.querySelector("#showAllBtn").addEventListener("click", () => {
    resetFilterControls();
    renderListings();
  });
}

function bindOwnerForm() {
  document.querySelector("#ownerForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const fields = event.currentTarget.querySelectorAll("input, select");
    const businessName = fields[0].value.trim();
    const ownerName = fields[1].value.trim();
    const phone = fields[2].value.trim();
    const category = fields[3].value;
    const city = fields[4].value.trim();
    const area = fields[5].value.trim();
    const plan = fields[6].value.includes("Featured") ? "Featured" : fields[6].value.includes("Premium") ? "Premium" : "Free";
    const payload = { businessName, ownerName, phone, category, city, area, plan };

    try {
      await apiRequest("/api/owner-listings", {
        method: "POST",
        body: JSON.stringify(payload)
      });
      await loadDatabaseData();
      renderAdminTable();
      renderListings();
      document.querySelector("#ownerStatus").textContent = "Draft listing saved to the database. It is now visible in the admin Listings table for approval.";
      event.currentTarget.reset();
      return;
    } catch {
      // Fall back to browser storage when the page is opened without the local server.
    }

    const nextUserId = `USR-${1000 + adminState.data.users.length + 1}`;
    const nextListingId = `LST-${2100 + adminState.data.listings.length + 1}`;

    adminState.data.users.unshift({
      id: nextUserId,
      name: ownerName,
      role: "business_owner",
      phone,
      city,
      status: "Pending KYC",
      joined: new Date().toISOString().slice(0, 10),
      listings: 1
    });
    adminState.data.listings.unshift({
      id: nextListingId,
      business: businessName,
      owner: ownerName,
      city,
      plan,
      status: "Pending",
      verification: "Phone pending"
    });
    adminState.data.businesses = adminState.data.businesses || [];
    adminState.data.businesses.unshift({
      name: businessName,
      category,
      owner: ownerName,
      phone,
      city,
      area,
      rating: 0,
      reviews: 0,
      open: true,
      verified: false,
      premium: plan,
      hours: "Pending timings",
      initials: String(businessName || "NA").split(/\s+/).map((part) => part[0]).join("").slice(0, 2).toUpperCase()
    });
    saveAdminData();
    renderAdminTable();
    document.querySelector("#ownerStatus").textContent = "Draft listing created. Next steps: OTP verification, photos, map pin, and payment if premium.";
    event.currentTarget.reset();
  });
}

function bindLanguage() {
  document.querySelector("#languageSelect").addEventListener("change", (event) => {
    const selected = translations[event.target.value];
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      element.textContent = selected[element.dataset.i18n];
    });
  });
}

function bindBrandRename() {
  const renameBtn = document.querySelector("#renameBtn");
  if (!renameBtn) return;
  renameBtn.addEventListener("click", () => {
    const current = document.querySelector("#brandName").textContent;
    const updated = prompt("Enter platform name", current);
    if (updated && updated.trim()) {
      document.querySelector("#brandName").textContent = updated.trim();
      document.title = `${updated.trim()} | Hyperlocal Business Directory`;
    }
  });
}

function bindAds() {
  observeAdImpressions();

  document.addEventListener("click", (event) => {
    const closeButton = event.target.closest("#closePopup");
    if (closeButton) {
      event.stopPropagation();
      document.querySelector("#popupAd").classList.add("hidden");
      return;
    }

    const ad = event.target.closest(".ad-slot[data-ad-id]");
    if (!ad) return;
    recordAdEvent(ad.dataset.adId, "click");
    ad.dataset.clickTracked = "true";
    const campaign = adminState.data.ads.find((item) => item.id === ad.dataset.adId);
    if (campaign && campaign.targetUrl) {
      window.open(campaign.targetUrl, "_blank", "noopener");
    }
  });

  document.querySelector("#closePopup").addEventListener("click", (event) => {
    event.stopPropagation();
    document.querySelector("#popupAd").classList.add("hidden");
  });
}

function bindDatabaseRefresh() {
  window.addEventListener("storage", (event) => {
    if (event.key === "indiaLocalConnectLastAdminUpdate") {
      refreshPublicListings();
    }
  });

  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "visible") {
      refreshPublicListings();
    }
  });

  window.addEventListener("focus", () => {
    refreshPublicListings();
  });
}

function adminColumns(tab) {
  const columns = {
    users: ["id", "name", "role", "phone", "city", "status", "joined", "listings"],
    listings: ["id", "business", "owner", "city", "plan", "status", "verification"],
    subscriptions: ["id", "business", "plan", "amount", "payment", "renews", "invoice"],
    leads: ["id", "business", "type", "visitor", "city", "time", "status"],
    ads: ["id", "title", "position", "city", "expiry", "impressions", "clicks", "status"]
  };
  return columns[tab];
}

function formatHeading(key) {
  return key.replace(/_/g, " ").replace(/\b\w/g, (letter) => letter.toUpperCase());
}

function getAdminRows() {
  const query = adminState.query.toLowerCase();
  return adminState.data[adminState.tab].filter((row) => {
    if (!query) return true;
    return Object.values(row).join(" ").toLowerCase().includes(query);
  });
}

function adminActionButton(row) {
  if (adminState.tab === "users") {
    const next = row.status === "Suspended" ? "Activate" : "Suspend";
    return `<button class="table-action" type="button" data-admin-action="${next.toLowerCase()}" data-id="${row.id}">${next}</button>`;
  }
  if (adminState.tab === "listings") {
    return row.status === "Approved"
      ? `<button class="table-action" type="button" data-admin-action="reject" data-id="${row.id}">Reject</button>`
      : `<button class="table-action strong" type="button" data-admin-action="approve" data-id="${row.id}">Approve</button>`;
  }
  if (adminState.tab === "ads") {
    const next = row.status === "Paused" ? "Activate" : "Pause";
    return `<button class="table-action" type="button" data-admin-action="${next.toLowerCase()}Ad" data-id="${row.id}">${next}</button>`;
  }
  if (adminState.tab === "leads") {
    return `<button class="table-action" type="button" data-admin-action="viewed" data-id="${row.id}">Mark Viewed</button>`;
  }
  return `<button class="table-action" type="button" data-admin-action="invoice" data-id="${row.id}">Invoice</button>`;
}

function renderAdminTable() {
  const head = document.querySelector("#adminTableHead");
  const body = document.querySelector("#adminTableBody");
  if (!head || !body) return;

  const columns = adminColumns(adminState.tab);
  const rows = getAdminRows();
  head.innerHTML = `<tr>${columns.map((column) => `<th>${formatHeading(column)}</th>`).join("")}<th>Action</th></tr>`;
  body.innerHTML = rows.map((row) => `
    <tr>
      ${columns.map((column) => `<td data-label="${formatHeading(column)}">${row[column]}</td>`).join("")}
      <td data-label="Action">${adminActionButton(row)}</td>
    </tr>
  `).join("") || `<tr><td colspan="${columns.length + 1}">No records found.</td></tr>`;

  document.querySelector("#adminStatus").textContent = `${rows.length} ${adminState.tab} record${rows.length === 1 ? "" : "s"} shown. Changes are saved locally in this browser demo.`;
  bindAdminActions();
}

function updateAdminRecord(collection, id, updates) {
  const row = adminState.data[collection].find((item) => item.id === id);
  if (!row) return;
  Object.assign(row, updates);
  saveAdminData();
  renderAdminTable();
}

function bindAdminActions() {
  document.querySelectorAll("[data-admin-action]").forEach((button) => {
    button.addEventListener("click", () => {
      const id = button.dataset.id;
      const action = button.dataset.adminAction;
      if (action === "suspend") updateAdminRecord("users", id, { status: "Suspended" });
      if (action === "activate") updateAdminRecord("users", id, { status: "Active" });
      if (action === "approve") updateAdminRecord("listings", id, { status: "Approved", verification: "Verified" });
      if (action === "reject") updateAdminRecord("listings", id, { status: "Rejected" });
      if (action === "pauseAd") updateAdminRecord("ads", id, { status: "Paused" });
      if (action === "activateAd") updateAdminRecord("ads", id, { status: "Active" });
      if (action === "viewed") updateAdminRecord("leads", id, { status: "Viewed" });
      if (action === "invoice") document.querySelector("#adminStatus").textContent = `Invoice details opened for ${id}. In production this downloads the GST PDF.`;
    });
  });
}

function bindAdminConsole() {
  if (!document.querySelector("#adminSearch")) return;
  document.querySelectorAll("[data-admin-tab]").forEach((button) => {
    button.addEventListener("click", () => {
      document.querySelectorAll("[data-admin-tab]").forEach((tabButton) => tabButton.classList.remove("active"));
      button.classList.add("active");
      adminState.tab = button.dataset.adminTab;
      renderAdminTable();
    });
  });

  document.querySelector("#adminSearch").addEventListener("input", (event) => {
    adminState.query = event.target.value.trim();
    renderAdminTable();
  });
}

async function init() {
  await loadDatabaseData();
  fillSelect(cityFilter, uniqueValues("city"));
  fillSelect(areaFilter, uniqueValues("area"));
  fillSelect(categoryFilter, categories);
  fillSelect(ownerCategory, categories);
  renderCategories();
  resetFilterControls();
  bindFilters();
  bindOwnerForm();
  renderListings();
  renderTestimonials();
  bindLanguage();
  bindBrandRename();
  bindAds();
  bindDatabaseRefresh();
}

init();
