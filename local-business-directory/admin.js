const demoCredentials = {
  login: "admin@indialocalconnect.local",
  password: "Admin@123"
};

const defaultAdminData = {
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
  testimonials: [
    { id: "TST-101", name: "Meena, salon owner", city: "Pune", quote: "Customers can call or WhatsApp directly. I do not need to learn complicated software.", status: "Published" },
    { id: "TST-102", name: "Partner dashboard preview", city: "Nashik", quote: "City admin approval keeps the listings clean, and local ad packages make revenue possible from day one.", status: "Published" }
  ]
};

const adminState = {
  tab: "users",
  query: "",
  editingAdId: "",
  data: loadAdminData()
};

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
    adminState.data = {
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
    return false;
  }
}

function isLoggedIn() {
  return sessionStorage.getItem("indiaLocalConnectAdminSession") === "active";
}

function showDashboard() {
  document.querySelector("#adminLoginView").classList.add("hidden");
  document.querySelector("#adminDashboard").classList.remove("hidden");
  renderAdminTable();
}

function showLogin() {
  document.querySelector("#adminDashboard").classList.add("hidden");
  document.querySelector("#adminLoginView").classList.remove("hidden");
}

function adminColumns(tab) {
  const columns = {
    users: ["id", "name", "role", "phone", "city", "status", "joined", "listings"],
    listings: ["id", "business", "owner", "city", "plan", "status", "verification"],
    subscriptions: ["id", "business", "plan", "amount", "payment", "renews", "invoice"],
    leads: ["id", "business", "type", "visitor", "city", "time", "status"],
    ads: ["id", "title", "position", "city", "expiry", "price", "media", "impressions", "clicks", "status"],
    adEvents: ["id", "adId", "title", "type", "position", "city", "time"],
    testimonials: ["id", "name", "city", "quote", "status"]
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

function rowActions(...actions) {
  return `
    <div class="admin-row-actions">
      ${actions.join("")}
    </div>
  `;
}

function deleteButton(row) {
  return `<button class="table-action danger" type="button" data-admin-action="delete" data-id="${row.id}">Delete</button>`;
}

function adminActionButton(row) {
  if (adminState.tab === "users") {
    const next = row.status === "Suspended" ? "Activate" : "Suspend";
    return rowActions(
      `<button class="table-action" type="button" data-admin-action="${next.toLowerCase()}" data-id="${row.id}">${next}</button>`,
      deleteButton(row)
    );
  }
  if (adminState.tab === "listings") {
    const reviewButton = row.status === "Approved"
      ? `<button class="table-action" type="button" data-admin-action="reject" data-id="${row.id}">Reject</button>`
      : `<button class="table-action strong" type="button" data-admin-action="approve" data-id="${row.id}">Approve</button>`;
    return rowActions(reviewButton, deleteButton(row));
  }
  if (adminState.tab === "ads") {
    const next = row.status === "Paused" ? "Activate" : "Pause";
    return rowActions(
      `<button class="table-action strong" type="button" data-admin-action="editAd" data-id="${row.id}">Edit</button>`,
      `<button class="table-action" type="button" data-admin-action="${next.toLowerCase()}Ad" data-id="${row.id}">${next}</button>`,
      deleteButton(row)
    );
  }
  if (adminState.tab === "leads") {
    return rowActions(
      `<button class="table-action" type="button" data-admin-action="viewed" data-id="${row.id}">Mark Viewed</button>`,
      deleteButton(row)
    );
  }
  if (adminState.tab === "adEvents") {
    return rowActions(
      `<button class="table-action" type="button" data-admin-action="event" data-id="${row.id}">Tracked</button>`,
      deleteButton(row)
    );
  }
  if (adminState.tab === "testimonials") {
    const next = row.status === "Published" ? "Hide" : "Publish";
    return rowActions(
      `<button class="table-action" type="button" data-admin-action="${next.toLowerCase()}Testimonial" data-id="${row.id}">${next}</button>`,
      deleteButton(row)
    );
  }
  return rowActions(
    `<button class="table-action" type="button" data-admin-action="invoice" data-id="${row.id}">Invoice</button>`,
    deleteButton(row)
  );
}

function renderAdminTable() {
  const head = document.querySelector("#adminTableHead");
  const body = document.querySelector("#adminTableBody");
  const columns = adminColumns(adminState.tab);
  const rows = getAdminRows();
  const adForm = document.querySelector("#adCreateForm");

  if (adForm) {
    adForm.classList.toggle("hidden", adminState.tab !== "ads");
  }
  const testimonialForm = document.querySelector("#testimonialCreateForm");
  if (testimonialForm) {
    testimonialForm.classList.toggle("hidden", adminState.tab !== "testimonials");
  }

  head.innerHTML = `<tr>${columns.map((column) => `<th>${formatHeading(column)}</th>`).join("")}<th>Action</th></tr>`;
  body.innerHTML = rows.map((row) => `
    <tr>
      ${columns.map((column) => `<td data-label="${formatHeading(column)}">${row[column]}</td>`).join("")}
      <td data-label="Action">${adminActionButton(row)}</td>
    </tr>
  `).join("") || `<tr><td colspan="${columns.length + 1}">No records found.</td></tr>`;

  document.querySelector("#adminStatus").textContent = `${rows.length} ${adminState.tab} record${rows.length === 1 ? "" : "s"} shown. Changes are saved to the app database when running through the local server.`;
}

function nextAdId() {
  const highest = adminState.data.ads.reduce((max, ad) => {
    const number = Number(String(ad.id).replace(/\D/g, ""));
    return Number.isFinite(number) ? Math.max(max, number) : max;
  }, 300);
  return `ADS-${highest + 1}`;
}

function nextTestimonialId() {
  const highest = adminState.data.testimonials.reduce((max, testimonial) => {
    const number = Number(String(testimonial.id).replace(/\D/g, ""));
    return Number.isFinite(number) ? Math.max(max, number) : max;
  }, 100);
  return `TST-${highest + 1}`;
}

async function updateAdminRecord(collection, id, updates) {
  const row = adminState.data[collection].find((item) => item.id === id);
  if (!row) return;
  Object.assign(row, updates);
  if (collection === "listings" && Object.hasOwn(updates, "status")) {
    const business = (adminState.data.businesses || []).find((item) => item.name === row.business);
    if (business) {
      business.verified = row.status === "Approved";
    }
  }
  saveAdminData();
  try {
    const apiCollection = collection === "ads" ? "ads" : collection;
    const savedRow = await apiRequest(`/api/${apiCollection}/${encodeURIComponent(id)}`, {
      method: "PATCH",
      body: JSON.stringify(updates)
    });
    Object.assign(row, savedRow);
  } catch {
    // Keep local fallback behavior when opened without the local server.
  }
  localStorage.setItem("indiaLocalConnectLastAdminUpdate", String(Date.now()));
  renderAdminTable();
  if (collection === "listings" && updates.status === "Approved") {
    document.querySelector("#adminStatus").textContent = `${row.business} approved. It is now eligible to appear on the homepage listings.`;
  }
  if (collection === "listings" && updates.status === "Rejected") {
    document.querySelector("#adminStatus").textContent = `${row.business} rejected. It will not appear on the homepage listings.`;
  }
}

async function deleteAdminRecord(collection, id) {
  const rows = adminState.data[collection];
  const index = rows.findIndex((item) => item.id === id);
  if (index === -1) return;
  const [deleted] = rows.splice(index, 1);
  if (collection === "listings") {
    const stillHasListing = rows.some((listing) => listing.business === deleted.business);
    if (!stillHasListing && Array.isArray(adminState.data.businesses)) {
      adminState.data.businesses = adminState.data.businesses.filter((business) => business.name !== deleted.business);
    }
  }
  saveAdminData();
  try {
    await apiRequest(`/api/${collection}/${encodeURIComponent(id)}`, { method: "DELETE" });
  } catch {
    // Keep local fallback behavior when opened without the local server.
  }
  localStorage.setItem("indiaLocalConnectLastAdminUpdate", String(Date.now()));
  renderAdminTable();
  document.querySelector("#adminStatus").textContent = `${deleted.id} deleted from ${collection}.`;
}

function setAdFormMode(ad) {
  document.querySelector("#adFormTitle").textContent = ad ? `Edit ${ad.id}` : "Add advertisement";
  document.querySelector("#adSubmitBtn").textContent = ad ? "Save Advertisement" : "Add Advertisement";
  document.querySelector("#adCancelEditBtn").classList.toggle("hidden", !ad);
}

const adSizeHints = {
  Header: "Recommended image size: Header 1440 x 160 px.",
  "Homepage Body": "Recommended image size: Homepage Body 1200 x 220 px.",
  Sidebar: "Recommended image size: Sidebar 600 x 600 px.",
  Footer: "Recommended image size: Footer 1200 x 260 px.",
  "In-Listing": "Recommended image size: In-Listing 1000 x 180 px.",
  Popup: "Recommended image size: Popup 600 x 420 px.",
  "Sponsored Search": "Recommended image size: Sponsored Search 1000 x 180 px."
};

function updateAdSizeHint() {
  const position = document.querySelector("#adPosition").value;
  document.querySelector("#adSizeHint").textContent = adSizeHints[position] || adSizeHints.Header;
}

function updateAdMediaUrlPlaceholder() {
  const mediaType = document.querySelector("#adMediaType").value;
  const mediaUrl = document.querySelector("#adMediaUrl");
  if (mediaType === "Video") {
    mediaUrl.placeholder = "https://www.youtube.com/watch?v=dQw4w9WgXcQ";
    return;
  }
  if (mediaType === "Google AdSense") {
    mediaUrl.placeholder = "Paste Google AdSense code or slot reference";
    return;
  }
  mediaUrl.placeholder = "https://example.com/ad-banner.jpg";
}

function bindAdCreateForm() {
  const fileInput = document.querySelector("#adMediaFile");
  const preview = document.querySelector("#adUploadPreview");
  let selectedMediaDataUrl = "";

  function resetAdForm(form) {
    adminState.editingAdId = "";
    selectedMediaDataUrl = "";
    form.reset();
    preview.innerHTML = "";
    preview.classList.add("hidden");
    setAdFormMode(null);
  }

  function populateAdForm(ad) {
    adminState.editingAdId = ad.id;
    selectedMediaDataUrl = "";
    document.querySelector("#adTitle").value = ad.title || "";
    document.querySelector("#adPosition").value = ad.position || "Header";
    document.querySelector("#adCity").value = ad.city || "";
    document.querySelector("#adMediaType").value = ad.mediaType || ad.media || "Image";
    document.querySelector("#adMediaUrl").value = ad.mediaUrl || "";
    document.querySelector("#adTargetUrl").value = ad.targetUrl || "";
    document.querySelector("#adExpiry").value = ad.expiry || "";
    document.querySelector("#adPrice").value = ad.price || "Rs.5/Day";
    document.querySelector("#adStatus").value = ad.status || "Active";
    updateAdSizeHint();
    updateAdMediaUrlPlaceholder();
    fileInput.value = "";
    preview.classList.toggle("hidden", !ad.mediaDataUrl);
    preview.innerHTML = ad.mediaDataUrl ? `
      ${String(ad.uploadedFileType || "").startsWith("video/")
        ? `<video src="${ad.mediaDataUrl}" controls muted></video>`
        : `<img src="${ad.mediaDataUrl}" alt="${ad.title || "Advertisement"} preview">`}
      <div>
        <strong>${ad.uploadedFileName || ad.media || "Current uploaded media"}</strong>
        <span>Current saved media</span>
      </div>
    ` : "";
    setAdFormMode(ad);
    document.querySelector("#adCreateStatus").textContent = `Editing ${ad.title}. Save changes when ready.`;
    document.querySelector("#adCreateForm").scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function readFileAsDataUrl(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.addEventListener("load", () => resolve(reader.result));
      reader.addEventListener("error", () => reject(reader.error));
      reader.readAsDataURL(file);
    });
  }

  document.querySelector("#adPosition").addEventListener("change", updateAdSizeHint);
  document.querySelector("#adMediaType").addEventListener("change", updateAdMediaUrlPlaceholder);
  updateAdSizeHint();
  updateAdMediaUrlPlaceholder();

  fileInput.addEventListener("change", async () => {
    const file = fileInput.files[0];
    preview.classList.toggle("hidden", !file);
    if (!file) {
      selectedMediaDataUrl = "";
      preview.innerHTML = "";
      return;
    }

    const fileUrl = URL.createObjectURL(file);
    const mediaPreview = file.type.startsWith("video/")
      ? `<video src="${fileUrl}" controls muted></video>`
      : `<img src="${fileUrl}" alt="${file.name} preview">`;

    preview.innerHTML = `
      ${mediaPreview}
      <div>
        <strong>${file.name}</strong>
        <span>${file.type || "Selected file"} · ${Math.ceil(file.size / 1024)} KB</span>
      </div>
    `;

    try {
      selectedMediaDataUrl = await readFileAsDataUrl(file);
    } catch {
      selectedMediaDataUrl = "";
      document.querySelector("#adCreateStatus").textContent = "The selected media could not be prepared for homepage preview.";
    }
  });

  document.querySelector("#adCancelEditBtn").addEventListener("click", () => {
    resetAdForm(document.querySelector("#adCreateForm"));
    document.querySelector("#adCreateStatus").textContent = "Edit cancelled. You can add a new advertisement.";
  });

  document.querySelector("#adCreateForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const existingAd = adminState.data.ads.find((item) => item.id === adminState.editingAdId);
    const selectedFile = fileInput.files[0];
    const mediaUrl = document.querySelector("#adMediaUrl").value.trim();
    const media = selectedFile ? selectedFile.name : mediaUrl ? "External URL" : document.querySelector("#adMediaType").value;
    const mediaDataUrl = selectedFile && !selectedMediaDataUrl
      ? await readFileAsDataUrl(selectedFile)
      : selectedMediaDataUrl || (mediaUrl ? "" : existingAd?.mediaDataUrl || "");
    const ad = {
      id: existingAd ? existingAd.id : nextAdId(),
      title: document.querySelector("#adTitle").value.trim(),
      position: document.querySelector("#adPosition").value,
      city: document.querySelector("#adCity").value.trim(),
      expiry: document.querySelector("#adExpiry").value,
      price: document.querySelector("#adPrice").value,
      impressions: existingAd?.impressions || "0",
      clicks: existingAd?.clicks || "0",
      status: document.querySelector("#adStatus").value,
      mediaType: document.querySelector("#adMediaType").value,
      media,
      mediaUrl,
      mediaDataUrl,
      uploadedFileName: selectedFile ? selectedFile.name : existingAd?.uploadedFileName || "",
      uploadedFileType: selectedFile ? selectedFile.type : existingAd?.uploadedFileType || "",
      uploadedFileSizeKb: selectedFile ? Math.ceil(selectedFile.size / 1024) : existingAd?.uploadedFileSizeKb || "",
      targetUrl: document.querySelector("#adTargetUrl").value.trim()
    };

    if (existingAd) {
      Object.assign(existingAd, ad);
    } else {
      adminState.data.ads.unshift(ad);
    }
    try {
      const savedAd = existingAd
        ? await apiRequest(`/api/ads/${encodeURIComponent(ad.id)}`, { method: "PATCH", body: JSON.stringify(ad) })
        : await apiRequest("/api/ads", { method: "POST", body: JSON.stringify(ad) });
      if (!existingAd) Object.assign(ad, savedAd);
    } catch {
      // Keep local fallback behavior when opened without the local server.
    }
    adminState.tab = "ads";
    adminState.query = "";
    document.querySelector("#adminSearch").value = "";
    saveAdminData();
    renderAdminTable();
    document.querySelector("#adCreateStatus").textContent = existingAd
      ? `${ad.title} updated for ${ad.position}.`
      : `${ad.title} added to ${ad.position} ads for ${ad.city}.`;
    resetAdForm(event.currentTarget);
  });

  window.startAdEdit = populateAdForm;
}

function bindTestimonialCreateForm() {
  document.querySelector("#testimonialCreateForm").addEventListener("submit", async (event) => {
    event.preventDefault();
    const testimonial = {
      id: nextTestimonialId(),
      name: document.querySelector("#testimonialName").value.trim(),
      city: document.querySelector("#testimonialCity").value.trim() || "India",
      quote: document.querySelector("#testimonialQuote").value.trim(),
      status: document.querySelector("#testimonialStatus").value
    };

    adminState.data.testimonials.unshift(testimonial);
    try {
      const savedTestimonial = await apiRequest("/api/testimonials", {
        method: "POST",
        body: JSON.stringify(testimonial)
      });
      Object.assign(testimonial, savedTestimonial);
    } catch {
      // Keep local fallback behavior when opened without the local server.
    }
    adminState.tab = "testimonials";
    adminState.query = "";
    document.querySelector("#adminSearch").value = "";
    saveAdminData();
    renderAdminTable();
    document.querySelector("#testimonialCreateStatus").textContent = `${testimonial.name} testimonial saved as ${testimonial.status}.`;
    event.currentTarget.reset();
  });
}

function bindLogin() {
  document.querySelector("#adminLoginForm").addEventListener("submit", (event) => {
    event.preventDefault();
    const login = document.querySelector("#adminLoginId").value.trim();
    const password = document.querySelector("#adminPassword").value;
    if (login === demoCredentials.login && password === demoCredentials.password) {
      sessionStorage.setItem("indiaLocalConnectAdminSession", "active");
      showDashboard();
      return;
    }
    document.querySelector("#adminLoginStatus").textContent = "Login failed. Use the demo credentials shown above.";
  });

  document.querySelector("#adminLogout").addEventListener("click", () => {
    sessionStorage.removeItem("indiaLocalConnectAdminSession");
    showLogin();
  });
}

function bindAdminConsole() {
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

  document.querySelector("#adminTableBody").addEventListener("click", (event) => {
    const button = event.target.closest("[data-admin-action]");
    if (!button) return;
    const id = button.dataset.id;
    const action = button.dataset.adminAction;
    if (action === "delete") {
      const row = adminState.data[adminState.tab].find((item) => item.id === id);
      const label = row?.name || row?.business || row?.title || row?.id || id;
      if (confirm(`Delete ${label} from ${adminState.tab}?`)) {
        deleteAdminRecord(adminState.tab, id);
      }
      return;
    }
    if (action === "suspend") updateAdminRecord("users", id, { status: "Suspended" });
    if (action === "activate") updateAdminRecord("users", id, { status: "Active" });
    if (action === "approve") updateAdminRecord("listings", id, { status: "Approved", verification: "Verified" });
    if (action === "reject") updateAdminRecord("listings", id, { status: "Rejected" });
    if (action === "editAd") {
      const ad = adminState.data.ads.find((item) => item.id === id);
      if (ad && window.startAdEdit) window.startAdEdit(ad);
    }
    if (action === "pauseAd") updateAdminRecord("ads", id, { status: "Paused" });
    if (action === "activateAd") updateAdminRecord("ads", id, { status: "Active" });
    if (action === "viewed") updateAdminRecord("leads", id, { status: "Viewed" });
    if (action === "publishTestimonial") updateAdminRecord("testimonials", id, { status: "Published" });
    if (action === "hideTestimonial") updateAdminRecord("testimonials", id, { status: "Hidden" });
    if (action === "invoice") document.querySelector("#adminStatus").textContent = `Invoice details opened for ${id}. In production this downloads the GST PDF.`;
  });
}

async function initAdmin() {
  await loadDatabaseData();
  bindLogin();
  bindAdminConsole();
  bindAdCreateForm();
  bindTestimonialCreateForm();
  if (isLoggedIn()) {
    showDashboard();
  } else {
    showLogin();
  }
}

initAdmin();
