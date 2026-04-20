const state = {
  role: "Admin",
  vehicles: [
    {
      id: 1,
      name: "Tesla Model S",
      type: "electric",
      perHour: 38,
      perDay: 220,
      status: "Available",
      images: ["https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80"]
    },
    {
      id: 2,
      name: "BMW X5",
      type: "luxury",
      perHour: 34,
      perDay: 205,
      status: "Rented",
      images: ["https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80"]
    },
    {
      id: 3,
      name: "Ather 450X",
      type: "bike",
      perHour: 10,
      perDay: 64,
      status: "Available",
      images: ["https://images.unsplash.com/photo-1621961458348-f013d219b50c?auto=format&fit=crop&w=1200&q=80"]
    },
    {
      id: 4,
      name: "Hyundai Creta",
      type: "car",
      perHour: 15,
      perDay: 92,
      status: "Maintenance",
      images: ["https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80"]
    }
  ],
  bookings: [
    {
      id: "BK-9041",
      user: "Rahul Kapoor",
      vehicle: "BMW X5",
      date: "08 Apr 2026, 10:20",
      payment: "Success",
      status: "Confirmed",
      details: "Airport pickup, premium package"
    },
    {
      id: "BK-9042",
      user: "Aanya Sen",
      vehicle: "Ather 450X",
      date: "08 Apr 2026, 12:10",
      payment: "Pending",
      status: "Pending",
      details: "Tech Park pickup, 4-hour booking"
    }
  ],
  users: [
    {
      id: 1,
      name: "Heetali Sharma",
      email: "heetali@email.com",
      license: "DL-09845612",
      status: "Pending",
      idImage: "https://images.unsplash.com/photo-1589391886645-d51941baf7fb?auto=format&fit=crop&w=800&q=80"
    },
    {
      id: 2,
      name: "Kabir Mehta",
      email: "kabir@email.com",
      license: "DL-55329112",
      status: "Verified",
      idImage: "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80"
    }
  ],
  payments: [
    { id: "TXN-301", user: "Rahul Kapoor", amount: 205, status: "Success" },
    { id: "TXN-302", user: "Aanya Sen", amount: 64, status: "Pending" },
    { id: "TXN-303", user: "Mira Jain", amount: 92, status: "Failed" }
  ],
  coupons: [
    { code: "WEEKEND10", value: 10 },
    { code: "LUX20", value: 20 }
  ],
  selectedVehicleIds: [],
  editingVehicleId: null,
  notifications: [
    "New booking BK-9041 received",
    "Payment TXN-301 successful",
    "Vehicle Hyundai Creta moved to maintenance"
  ],
  trackingDots: [],
  sessionTimer: null,
  chartSeries: {
    revenueDaily: [1200, 1580, 1340, 1890, 2210, 2480, 2720],
    revenueMonthly: [22000, 23600, 25400, 29100, 31800, 34250],
    usage: [74, 61, 44, 83],
    bookingTrend: [42, 55, 48, 63, 58, 70, 80]
  },
  activityFeed: [
    "System boot complete",
    "KYC queue synced",
    "Tracking network stable"
  ],
  systemHealth: {
    api: 99,
    payment: 97,
    tracking: 96
  },
  rolePermissions: [
    { key: "Edit pricing rules", admin: true, manager: true },
    { key: "Approve refunds", admin: true, manager: false },
    { key: "Delete vehicles", admin: true, manager: false },
    { key: "Verify KYC", admin: true, manager: true },
    { key: "Export reports", admin: true, manager: true }
  ],
  documents: [
    { id: 1, name: "March-Revenue.pdf" },
    { id: 2, name: "Fleet-Insurance.zip" }
  ],
  growthGoals: [
    { name: "Revenue Target", progress: 72 },
    { name: "Utilization Rate", progress: 64 },
    { name: "Repeat Users", progress: 58 }
  ],
  soundEnabled: true,
  dragWidget: null
};

const dom = {
  authScreen: document.getElementById("authScreen"),
  appShell: document.getElementById("appShell"),
  loginForm: document.getElementById("loginForm"),
  adminRole: document.getElementById("adminRole"),
  sidebar: document.getElementById("sidebar"),
  sidebarCollapse: document.getElementById("sidebarCollapse"),
  navItems: document.querySelectorAll(".nav-item"),
  views: document.querySelectorAll(".view"),
  pageTitle: document.getElementById("pageTitle"),
  subTitle: document.getElementById("subTitle"),
  themeToggle: document.getElementById("themeToggle"),
  soundToggle: document.getElementById("soundToggle"),
  aiCommandBtn: document.getElementById("aiCommandBtn"),
  luxuryToggle: document.getElementById("luxuryToggle"),
  notifBtn: document.getElementById("notifBtn"),
  notifPanel: document.getElementById("notifPanel"),
  notifList: document.getElementById("notifList"),
  logoutBtn: document.getElementById("logoutBtn"),

  mRevenue: document.getElementById("mRevenue"),
  mBookings: document.getElementById("mBookings"),
  mActive: document.getElementById("mActive"),
  mAvailable: document.getElementById("mAvailable"),
  insightList: document.getElementById("insightList"),
  slotChips: document.getElementById("slotChips"),
  aiCommandCenter: document.getElementById("aiCommandCenter"),
  aiCommandInput: document.getElementById("aiCommandInput"),
  runAiCommand: document.getElementById("runAiCommand"),
  aiQuickActions: document.getElementById("aiQuickActions"),
  aiResponse: document.getElementById("aiResponse"),
  activityFeed: document.getElementById("activityFeed"),
  apiHealthValue: document.getElementById("apiHealthValue"),
  paymentHealthValue: document.getElementById("paymentHealthValue"),
  trackingHealthValue: document.getElementById("trackingHealthValue"),
  apiHealthBar: document.getElementById("apiHealthBar"),
  paymentHealthBar: document.getElementById("paymentHealthBar"),
  trackingHealthBar: document.getElementById("trackingHealthBar"),
  widgetBoard: document.getElementById("widgetBoard"),

  revenueChart: document.getElementById("revenueChart"),
  usageChart: document.getElementById("usageChart"),
  bookingChart: document.getElementById("bookingChart"),

  vehicleSearch: document.getElementById("vehicleSearch"),
  vehicleTypeFilter: document.getElementById("vehicleTypeFilter"),
  bulkDeleteBtn: document.getElementById("bulkDeleteBtn"),
  addVehicleBtn: document.getElementById("addVehicleBtn"),
  selectAllVehicles: document.getElementById("selectAllVehicles"),
  vehicleTable: document.getElementById("vehicleTable"),

  simulateBooking: document.getElementById("simulateBooking"),
  bookingTable: document.getElementById("bookingTable"),

  userSearch: document.getElementById("userSearch"),
  userTable: document.getElementById("userTable"),
  kycPreview: document.getElementById("kycPreview"),
  kycMeta: document.getElementById("kycMeta"),

  exportCsvBtn: document.getElementById("exportCsvBtn"),
  paySuccess: document.getElementById("paySuccess"),
  payPending: document.getElementById("payPending"),
  payFailed: document.getElementById("payFailed"),
  paymentTable: document.getElementById("paymentTable"),

  moveVehiclesBtn: document.getElementById("moveVehiclesBtn"),
  trackMap: document.getElementById("trackMap"),

  dateRange: document.getElementById("dateRange"),
  analyticType: document.getElementById("analyticType"),
  applyReportFilter: document.getElementById("applyReportFilter"),
  mostRented: document.getElementById("mostRented"),
  peakHours: document.getElementById("peakHours"),
  timelineList: document.getElementById("timelineList"),
  growthGoals: document.getElementById("growthGoals"),

  baseMultiplier: document.getElementById("baseMultiplier"),
  surgeMultiplier: document.getElementById("surgeMultiplier"),
  savePricingRules: document.getElementById("savePricingRules"),
  couponCode: document.getElementById("couponCode"),
  couponValue: document.getElementById("couponValue"),
  addCoupon: document.getElementById("addCoupon"),
  couponList: document.getElementById("couponList"),
  adminName: document.getElementById("adminName"),
  adminProfileEmail: document.getElementById("adminProfileEmail"),
  saveProfile: document.getElementById("saveProfile"),
  roleTable: document.getElementById("roleTable"),
  docUploadName: document.getElementById("docUploadName"),
  addDoc: document.getElementById("addDoc"),
  docList: document.getElementById("docList"),

  vehicleModal: document.getElementById("vehicleModal"),
  closeVehicleModal: document.getElementById("closeVehicleModal"),
  vehicleModalTitle: document.getElementById("vehicleModalTitle"),
  vehicleForm: document.getElementById("vehicleForm"),
  vName: document.getElementById("vName"),
  vType: document.getElementById("vType"),
  vPerHour: document.getElementById("vPerHour"),
  vPerDay: document.getElementById("vPerDay"),
  vStatus: document.getElementById("vStatus"),
  vImages: document.getElementById("vImages"),
  vImagePreview: document.getElementById("vImagePreview"),

  sessionModal: document.getElementById("sessionModal"),
  stayLoggedIn: document.getElementById("stayLoggedIn"),
  skeletonOverlay: document.getElementById("skeletonOverlay"),
  toast: document.getElementById("toast")
};

function toast(message, kind = "info") {
  dom.toast.textContent = message;
  dom.toast.classList.remove("hidden");
  if (kind === "error") dom.toast.style.background = "linear-gradient(135deg, #ff6b6b, #ff9b6b)";
  else dom.toast.style.background = "linear-gradient(135deg, var(--accent), var(--accent-2))";
  setTimeout(() => dom.toast.classList.add("hidden"), 1800);
}

function withSkeleton(fn, delay = 400) {
  dom.skeletonOverlay.classList.remove("hidden");
  setTimeout(() => {
    fn();
    dom.skeletonOverlay.classList.add("hidden");
  }, delay);
}

function rippleSetup() {
  document.addEventListener("pointerdown", (e) => {
    const target = e.target.closest(".ripple");
    if (!target) return;
    const rect = target.getBoundingClientRect();
    target.style.setProperty("--x", `${e.clientX - rect.left}px`);
    target.style.setProperty("--y", `${e.clientY - rect.top}px`);
  });
}

function formatMoney(amount) {
  return `$${Math.round(amount).toLocaleString()}`;
}

function playTone(freq = 660, dur = 0.08) {
  if (!state.soundEnabled) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  const ctx = new Ctx();
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.frequency.value = freq;
  osc.type = "triangle";
  gain.gain.value = 0.03;
  osc.connect(gain);
  gain.connect(ctx.destination);
  osc.start();
  osc.stop(ctx.currentTime + dur);
}

function addActivity(message) {
  const stamp = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  state.activityFeed.unshift(`${stamp} • ${message}`);
  state.activityFeed = state.activityFeed.slice(0, 10);
  renderActivityFeed();
}

function openSection(sectionId) {
  const target = Array.from(dom.navItems).find((item) => item.dataset.section === sectionId);
  if (target) target.click();
}

function metrics() {
  const totalRevenue = state.payments
    .filter((p) => p.status === "Success")
    .reduce((s, p) => s + p.amount, 0);
  const totalBookings = state.bookings.length;
  const activeRentals = state.vehicles.filter((v) => v.status === "Rented").length;
  const availableVehicles = state.vehicles.filter((v) => v.status === "Available").length;

  animateValue(dom.mRevenue, 0, totalRevenue, formatMoney);
  animateValue(dom.mBookings, 0, totalBookings, (n) => String(Math.round(n)));
  animateValue(dom.mActive, 0, activeRentals, (n) => String(Math.round(n)));
  animateValue(dom.mAvailable, 0, availableVehicles, (n) => String(Math.round(n)));
}

function animateValue(el, from, to, formatter) {
  const steps = 24;
  let i = 0;
  const delta = (to - from) / steps;
  const timer = setInterval(() => {
    i += 1;
    const value = from + delta * i;
    el.textContent = formatter(value);
    if (i >= steps) clearInterval(timer);
  }, 20);
}

function drawLineChart(canvas, seriesA, seriesB) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const max = Math.max(...seriesA, ...(seriesB || [0])) * 1.1;

  const drawSeries = (arr, color) => {
    ctx.beginPath();
    arr.forEach((v, i) => {
      const x = 40 + (i / (arr.length - 1)) * (w - 70);
      const y = h - 30 - (v / max) * (h - 70);
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });
    ctx.strokeStyle = color;
    ctx.lineWidth = 3;
    ctx.stroke();
  };

  ctx.strokeStyle = "rgba(255,255,255,0.16)";
  for (let i = 0; i < 5; i += 1) {
    const y = 30 + i * ((h - 60) / 4);
    ctx.beginPath();
    ctx.moveTo(36, y);
    ctx.lineTo(w - 20, y);
    ctx.stroke();
  }

  drawSeries(seriesA, "#27d3cf");
  if (seriesB) drawSeries(seriesB, "#f7c86d");
}

function drawBarChart(canvas, bars) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const max = Math.max(...bars) * 1.1;
  const bw = (w - 60) / bars.length;

  bars.forEach((v, i) => {
    const bh = (v / max) * (h - 50);
    const x = 30 + i * bw + 10;
    const y = h - 20 - bh;
    const grad = ctx.createLinearGradient(0, y, 0, h);
    grad.addColorStop(0, "#1c84ff");
    grad.addColorStop(1, "#22d4cc");
    ctx.fillStyle = grad;
    ctx.fillRect(x, y, bw - 20, bh);
  });
}

function drawAreaChart(canvas, values) {
  const ctx = canvas.getContext("2d");
  const w = canvas.width;
  const h = canvas.height;
  ctx.clearRect(0, 0, w, h);

  const max = Math.max(...values) * 1.1;
  ctx.beginPath();
  values.forEach((v, i) => {
    const x = 40 + (i / (values.length - 1)) * (w - 70);
    const y = h - 30 - (v / max) * (h - 70);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.lineTo(w - 30, h - 20);
  ctx.lineTo(40, h - 20);
  ctx.closePath();

  const grad = ctx.createLinearGradient(0, 20, 0, h);
  grad.addColorStop(0, "rgba(34,212,204,0.45)");
  grad.addColorStop(1, "rgba(34,212,204,0.05)");
  ctx.fillStyle = grad;
  ctx.fill();

  ctx.beginPath();
  values.forEach((v, i) => {
    const x = 40 + (i / (values.length - 1)) * (w - 70);
    const y = h - 30 - (v / max) * (h - 70);
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  });
  ctx.strokeStyle = "#22d4cc";
  ctx.lineWidth = 3;
  ctx.stroke();
}

function renderCharts() {
  drawLineChart(dom.revenueChart, state.chartSeries.revenueDaily, state.chartSeries.revenueMonthly);
  drawBarChart(dom.usageChart, state.chartSeries.usage);
  drawAreaChart(dom.bookingChart, state.chartSeries.bookingTrend);
}

function renderInsights() {
  const top = [...state.vehicles].sort((a, b) => b.perDay - a.perDay)[0];
  dom.insightList.innerHTML = `
    <li>Top performing vehicle: ${top.name}</li>
    <li>High demand time slots: 6 PM - 9 PM</li>
    <li>Predictive alert: Demand surge expected this weekend.</li>
    <li>Recommendation: Increase premium vehicle prices by 8%.</li>
  `;

  ["8-10 AM", "1-3 PM", "6-9 PM", "Weekend Nights"].forEach((slot) => {
    const chip = document.createElement("span");
    chip.textContent = slot;
    dom.slotChips.append(chip);
  });
}

function renderActivityFeed() {
  dom.activityFeed.innerHTML = state.activityFeed.map((item) => `<li>${item}</li>`).join("");
}

function renderHealth() {
  const setMeter = (key, valueEl, barEl) => {
    const val = Math.max(70, Math.min(100, state.systemHealth[key]));
    valueEl.textContent = `${val}%`;
    barEl.style.width = `${val}%`;
  };
  setMeter("api", dom.apiHealthValue, dom.apiHealthBar);
  setMeter("payment", dom.paymentHealthValue, dom.paymentHealthBar);
  setMeter("tracking", dom.trackingHealthValue, dom.trackingHealthBar);
}

function renderTimeline() {
  const timeline = [
    `Today: Expected demand +${8 + Math.floor(Math.random() * 6)}%`,
    "Tomorrow: Airport segment likely to surge",
    "Weekend: Luxury bookings projected high",
    "Next week: EV segment stabilizing"
  ];
  dom.timelineList.innerHTML = timeline.map((t) => `<li>${t}</li>`).join("");
}

function renderGrowthGoals() {
  dom.growthGoals.innerHTML = state.growthGoals
    .map((g) => `<li>${g.name}: ${g.progress}% complete</li>`)
    .join("");
}

function renderRoles() {
  dom.roleTable.innerHTML = state.rolePermissions
    .map(
      (r, i) => `
      <tr>
        <td>${r.key}</td>
        <td><input type="checkbox" class="perm-toggle" data-role="admin" data-index="${i}" ${r.admin ? "checked" : ""} ${state.role !== "Admin" ? "disabled" : ""} /></td>
        <td><input type="checkbox" class="perm-toggle" data-role="manager" data-index="${i}" ${r.manager ? "checked" : ""} ${state.role !== "Admin" ? "disabled" : ""} /></td>
      </tr>
    `
    )
    .join("");

  dom.roleTable.querySelectorAll(".perm-toggle").forEach((box) => {
    box.addEventListener("change", () => {
      const idx = Number(box.dataset.index);
      const role = box.dataset.role;
      state.rolePermissions[idx][role] = box.checked;
      addActivity(`Permission updated: ${state.rolePermissions[idx].key}`);
      toast("Role matrix updated");
    });
  });
}

function renderDocuments() {
  dom.docList.innerHTML = state.documents
    .map((d) => `<li>${d.name}<button class="icon-btn del-doc" data-id="${d.id}">Delete</button></li>`)
    .join("");

  dom.docList.querySelectorAll(".del-doc").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.documents = state.documents.filter((d) => d.id !== Number(btn.dataset.id));
      renderDocuments();
      addActivity("Document deleted from vault");
      toast("Document removed");
    });
  });
}

function vehicleRow(v) {
  return `
    <tr>
      <td><input type="checkbox" class="veh-check" value="${v.id}" /></td>
      <td>${v.name}</td>
      <td>${v.type}</td>
      <td>${formatMoney(v.perHour)}</td>
      <td>${formatMoney(v.perDay)}</td>
      <td>
        <select class="status-select" data-id="${v.id}">
          <option ${v.status === "Available" ? "selected" : ""}>Available</option>
          <option ${v.status === "Rented" ? "selected" : ""}>Rented</option>
          <option ${v.status === "Maintenance" ? "selected" : ""}>Maintenance</option>
        </select>
      </td>
      <td>
        <button class="icon-btn edit-vehicle" data-id="${v.id}">Edit</button>
        <button class="icon-btn del-vehicle" data-id="${v.id}">Delete</button>
      </td>
    </tr>
  `;
}

function renderVehicles() {
  const query = dom.vehicleSearch.value.trim().toLowerCase();
  const filter = dom.vehicleTypeFilter.value;

  const filtered = state.vehicles.filter((v) => {
    const byQuery = v.name.toLowerCase().includes(query);
    const byFilter = filter === "all" || v.type === filter;
    return byQuery && byFilter;
  });

  dom.vehicleTable.innerHTML = filtered.map(vehicleRow).join("");

  dom.vehicleTable.querySelectorAll(".status-select").forEach((select) => {
    select.addEventListener("change", () => {
      const id = Number(select.dataset.id);
      const veh = state.vehicles.find((v) => v.id === id);
      veh.status = select.value;
      metrics();
      toast(`Status updated for ${veh.name}`);
    });
  });

  dom.vehicleTable.querySelectorAll(".edit-vehicle").forEach((btn) => {
    btn.addEventListener("click", () => openVehicleModal(Number(btn.dataset.id)));
  });

  dom.vehicleTable.querySelectorAll(".del-vehicle").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.vehicles = state.vehicles.filter((v) => v.id !== Number(btn.dataset.id));
      renderVehicles();
      metrics();
      toast("Vehicle deleted");
    });
  });

  dom.vehicleTable.querySelectorAll(".veh-check").forEach((check) => {
    check.addEventListener("change", () => {
      const id = Number(check.value);
      if (check.checked) state.selectedVehicleIds.push(id);
      else state.selectedVehicleIds = state.selectedVehicleIds.filter((v) => v !== id);
    });
  });
}

function bookingRow(b) {
  return `
    <tr>
      <td>${b.id}</td>
      <td>${b.user}</td>
      <td>${b.vehicle}</td>
      <td>${b.date}</td>
      <td><span class="status ${b.payment.toLowerCase()}">${b.payment}</span></td>
      <td>
        <select class="booking-status" data-id="${b.id}">
          <option ${b.status === "Pending" ? "selected" : ""}>Pending</option>
          <option ${b.status === "Confirmed" ? "selected" : ""}>Confirmed</option>
          <option ${b.status === "Completed" ? "selected" : ""}>Completed</option>
          <option ${b.status === "Cancelled" ? "selected" : ""}>Cancelled</option>
        </select>
      </td>
      <td><button class="icon-btn details-btn" data-id="${b.id}">Expand</button></td>
    </tr>
    <tr class="detail-row hidden" id="detail-${b.id}">
      <td colspan="7" class="muted">${b.details}</td>
    </tr>
  `;
}

function renderBookings() {
  dom.bookingTable.innerHTML = state.bookings.map(bookingRow).join("");

  dom.bookingTable.querySelectorAll(".booking-status").forEach((select) => {
    select.addEventListener("change", () => {
      const book = state.bookings.find((b) => b.id === select.dataset.id);
      book.status = select.value;
      toast(`Booking ${book.id} set to ${book.status}`);
    });
  });

  dom.bookingTable.querySelectorAll(".details-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.getElementById(`detail-${btn.dataset.id}`).classList.toggle("hidden");
    });
  });
}

function userRow(u) {
  return `
    <tr>
      <td>${u.name}<br /><span class="muted">${u.email}</span></td>
      <td>${u.license}</td>
      <td><span class="status ${u.status.toLowerCase()}">${u.status}</span></td>
      <td>
        <button class="icon-btn verify-user" data-id="${u.id}">Verify</button>
        <button class="icon-btn reject-user" data-id="${u.id}">Reject</button>
      </td>
    </tr>
  `;
}

function renderUsers() {
  const query = dom.userSearch.value.trim().toLowerCase();
  const users = state.users.filter((u) => u.name.toLowerCase().includes(query) || u.email.toLowerCase().includes(query));
  dom.userTable.innerHTML = users.map(userRow).join("");

  dom.userTable.querySelectorAll(".verify-user").forEach((btn) => {
    btn.addEventListener("click", () => updateKycStatus(Number(btn.dataset.id), "Verified"));
  });

  dom.userTable.querySelectorAll(".reject-user").forEach((btn) => {
    btn.addEventListener("click", () => updateKycStatus(Number(btn.dataset.id), "Rejected"));
  });

  const first = users[0] || state.users[0];
  if (first) {
    dom.kycPreview.src = first.idImage;
    dom.kycMeta.textContent = `${first.name} • ${first.license} • ${first.status}`;
  }
}

function updateKycStatus(id, status) {
  const user = state.users.find((u) => u.id === id);
  if (!user) return;
  user.status = status;
  dom.kycPreview.src = user.idImage;
  dom.kycMeta.textContent = `${user.name} • ${user.license} • ${user.status}`;
  renderUsers();
  toast(`KYC ${status.toLowerCase()} for ${user.name}`);
}

function paymentRow(p) {
  return `
    <tr>
      <td>${p.id}</td>
      <td>${p.user}</td>
      <td>${formatMoney(p.amount)}</td>
      <td><span class="status ${p.status.toLowerCase()}">${p.status}</span></td>
      <td><button class="icon-btn invoice-btn" data-id="${p.id}">Download</button></td>
      <td><button class="icon-btn refund-btn" data-id="${p.id}">Refund</button></td>
    </tr>
  `;
}

function renderPayments() {
  dom.paymentTable.innerHTML = state.payments.map(paymentRow).join("");

  const success = state.payments.filter((p) => p.status === "Success").length;
  const pending = state.payments.filter((p) => p.status === "Pending").length;
  const failed = state.payments.filter((p) => p.status === "Failed").length;

  dom.paySuccess.textContent = String(success);
  dom.payPending.textContent = String(pending);
  dom.payFailed.textContent = String(failed);

  dom.paymentTable.querySelectorAll(".invoice-btn").forEach((btn) => {
    btn.addEventListener("click", () => toast(`Invoice ${btn.dataset.id} generated`));
  });

  dom.paymentTable.querySelectorAll(".refund-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pay = state.payments.find((p) => p.id === btn.dataset.id);
      pay.status = "Pending";
      renderPayments();
      toast(`Refund initiated for ${pay.id}`);
    });
  });
}

function renderTrackingMap() {
  dom.trackMap.innerHTML = "";
  state.trackingDots = Array.from({ length: 12 }).map((_, i) => {
    const el = document.createElement("span");
    const type = i % 3 === 0 ? "ontrip" : i % 3 === 1 ? "idle" : "maintenance";
    el.className = `track-dot ${type}`;
    el.style.left = `${10 + Math.random() * 80}%`;
    el.style.top = `${8 + Math.random() * 80}%`;
    dom.trackMap.append(el);
    return el;
  });
}

function nudgeTracking() {
  state.trackingDots.forEach((dot) => {
    const x = Math.max(2, Math.min(92, parseFloat(dot.style.left) + (Math.random() * 10 - 5)));
    const y = Math.max(2, Math.min(92, parseFloat(dot.style.top) + (Math.random() * 10 - 5)));
    dot.style.left = `${x}%`;
    dot.style.top = `${y}%`;
  });
}

function renderAnalytics() {
  const type = dom.analyticType.value;
  const filtered = type === "all" ? state.vehicles : state.vehicles.filter((v) => v.type === type);
  dom.mostRented.innerHTML = filtered
    .sort((a, b) => b.perDay - a.perDay)
    .slice(0, 4)
    .map((v) => `<li>${v.name} (${v.type})</li>`)
    .join("");

  dom.peakHours.innerHTML = ["08:00 - 10:00", "13:00 - 15:00", "18:00 - 21:00", "22:00 - 00:00"]
    .map((h) => `<li>${h}</li>`)
    .join("");
}

function renderCoupons() {
  dom.couponList.innerHTML = state.coupons.map((c) => `<li>${c.code} - ${c.value}% OFF</li>`).join("");
}

function openVehicleModal(id = null) {
  state.editingVehicleId = id;
  dom.vehicleModal.classList.remove("hidden");

  if (!id) {
    dom.vehicleModalTitle.textContent = "Add Vehicle";
    dom.vehicleForm.reset();
    dom.vImagePreview.innerHTML = "";
    return;
  }

  const v = state.vehicles.find((x) => x.id === id);
  dom.vehicleModalTitle.textContent = "Edit Vehicle";
  dom.vName.value = v.name;
  dom.vType.value = v.type;
  dom.vPerHour.value = String(v.perHour);
  dom.vPerDay.value = String(v.perDay);
  dom.vStatus.value = v.status;
  dom.vImagePreview.innerHTML = v.images.map((src) => `<img src="${src}" alt="Preview" />`).join("");
}

function closeVehicleModal() {
  dom.vehicleModal.classList.add("hidden");
}

function runAiCommand(raw) {
  const cmd = raw.trim().toLowerCase();
  if (!cmd) return;

  let response = "Command not recognized. Try: verify pending kyc, show failed payments, increase surge 10, show demand forecast.";

  if (cmd.includes("verify") && cmd.includes("kyc")) {
    const pending = state.users.filter((u) => u.status === "Pending");
    pending.forEach((u) => {
      u.status = "Verified";
    });
    renderUsers();
    response = `${pending.length} pending KYC profiles verified.`;
  } else if (cmd.includes("failed") && cmd.includes("payment")) {
    const failed = state.payments.filter((p) => p.status === "Failed").length;
    response = `Detected ${failed} failed payments. Suggested action: trigger retry workflow.`;
  } else if (cmd.includes("increase") && cmd.includes("surge")) {
    const parts = cmd.match(/(\d+)/);
    const bump = parts ? Number(parts[1]) : 5;
    const current = Number(dom.surgeMultiplier.value) || 1;
    const next = (current * (1 + bump / 100)).toFixed(2);
    dom.surgeMultiplier.value = next;
    response = `Surge multiplier increased to ${next}.`;
  } else if (cmd.includes("demand") && cmd.includes("forecast")) {
    const score = 70 + Math.floor(Math.random() * 25);
    response = `Predicted demand confidence: ${score}%. Premium vehicles likely to saturate first.`;
  } else if (cmd.includes("luxury") && cmd.includes("mode")) {
    document.body.classList.add("luxury");
    response = "Luxury visual mode activated.";
  }

  dom.aiResponse.textContent = response;
  addActivity(`AI command: ${raw}`);
  renderAnalytics();
  metrics();
  playTone(820, 0.06);
}

function bindWidgetBoard() {
  if (!dom.widgetBoard) return;
  dom.widgetBoard.querySelectorAll(".widget").forEach((w) => {
    w.addEventListener("dragstart", () => {
      state.dragWidget = w;
      w.classList.add("dragging");
    });

    w.addEventListener("dragend", () => {
      w.classList.remove("dragging");
      state.dragWidget = null;
    });

    w.addEventListener("dragover", (e) => {
      e.preventDefault();
    });

    w.addEventListener("drop", (e) => {
      e.preventDefault();
      if (!state.dragWidget || state.dragWidget === w) return;
      const holder = document.createElement("div");
      dom.widgetBoard.insertBefore(holder, w);
      dom.widgetBoard.insertBefore(w, state.dragWidget);
      dom.widgetBoard.insertBefore(state.dragWidget, holder);
      dom.widgetBoard.removeChild(holder);
      addActivity("Widget board layout rearranged");
    });
  });
}

function bindKeyboardShortcuts() {
  window.addEventListener("keydown", (e) => {
    if (e.key === "/" && document.activeElement?.tagName !== "INPUT") {
      e.preventDefault();
      dom.aiCommandInput?.focus();
      return;
    }

    if (e.altKey && /^[1-8]$/.test(e.key)) {
      const order = ["overview", "vehicles", "bookings", "users", "payments", "tracking", "analytics", "settings"];
      const section = order[Number(e.key) - 1];
      if (section) openSection(section);
      return;
    }

    if (e.shiftKey && e.key.toLowerCase() === "b") {
      dom.simulateBooking.click();
      return;
    }

    if (e.shiftKey && e.key.toLowerCase() === "m") {
      dom.moveVehiclesBtn.click();
    }
  });
}

function bindNavigation() {
  dom.navItems.forEach((item) => {
    item.addEventListener("click", () => {
      dom.navItems.forEach((i) => i.classList.remove("active"));
      item.classList.add("active");

      const section = item.dataset.section;
      dom.views.forEach((v) => v.classList.remove("active"));
      document.getElementById(section).classList.add("active");
      dom.pageTitle.textContent = item.textContent;
      dom.subTitle.textContent = `Managing ${item.textContent.toLowerCase()}`;
    });
  });
}

function bindFormActions() {
  dom.addVehicleBtn.addEventListener("click", () => openVehicleModal());
  dom.closeVehicleModal.addEventListener("click", closeVehicleModal);

  dom.vImages.addEventListener("change", () => {
    dom.vImagePreview.innerHTML = "";
    Array.from(dom.vImages.files).forEach((file) => {
      const reader = new FileReader();
      reader.onload = () => {
        dom.vImagePreview.innerHTML += `<img src="${reader.result}" alt="Preview" />`;
      };
      reader.readAsDataURL(file);
    });
  });

  dom.vehicleForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const payload = {
      name: dom.vName.value.trim(),
      type: dom.vType.value,
      perHour: Number(dom.vPerHour.value),
      perDay: Number(dom.vPerDay.value),
      status: dom.vStatus.value,
      images:
        dom.vImagePreview.querySelector("img")?.src
          ? Array.from(dom.vImagePreview.querySelectorAll("img")).map((img) => img.src)
          : ["https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&w=1200&q=80"]
    };

    if (state.editingVehicleId) {
      const target = state.vehicles.find((v) => v.id === state.editingVehicleId);
      Object.assign(target, payload);
      toast("Vehicle updated");
      addActivity(`Vehicle updated: ${payload.name}`);
    } else {
      state.vehicles.push({ id: Date.now(), ...payload });
      toast("Vehicle added");
      addActivity(`Vehicle added: ${payload.name}`);
    }

    closeVehicleModal();
    renderVehicles();
    metrics();
  });

  dom.vehicleSearch.addEventListener("input", renderVehicles);
  dom.vehicleTypeFilter.addEventListener("change", renderVehicles);

  dom.selectAllVehicles.addEventListener("change", () => {
    state.selectedVehicleIds = [];
    dom.vehicleTable.querySelectorAll(".veh-check").forEach((c) => {
      c.checked = dom.selectAllVehicles.checked;
      if (c.checked) state.selectedVehicleIds.push(Number(c.value));
    });
  });

  dom.bulkDeleteBtn.addEventListener("click", () => {
    if (!state.selectedVehicleIds.length) {
      toast("No vehicles selected", "error");
      return;
    }
    state.vehicles = state.vehicles.filter((v) => !state.selectedVehicleIds.includes(v.id));
    state.selectedVehicleIds = [];
    dom.selectAllVehicles.checked = false;
    renderVehicles();
    metrics();
    toast("Bulk delete completed");
  });

  dom.simulateBooking.addEventListener("click", () => {
    const sampleUsers = ["Isha", "Rohan", "Neha", "Arjun"];
    const sampleVehicle = state.vehicles[Math.floor(Math.random() * state.vehicles.length)];
    const newBooking = {
      id: `BK-${Math.floor(1000 + Math.random() * 8999)}`,
      user: `${sampleUsers[Math.floor(Math.random() * sampleUsers.length)]} Singh`,
      vehicle: sampleVehicle.name,
      date: new Date().toLocaleString(),
      payment: Math.random() > 0.3 ? "Success" : "Pending",
      status: "Pending",
      details: "Auto-generated booking from real-time simulator"
    };
    state.bookings.unshift(newBooking);
    state.notifications.unshift(`New booking ${newBooking.id} received`);
    renderBookings();
    metrics();
    renderNotifications();
    toast("Real-time booking update");
    addActivity(`Booking created: ${newBooking.id}`);
    playTone(740, 0.07);
  });

  dom.userSearch.addEventListener("input", renderUsers);

  dom.exportCsvBtn.addEventListener("click", () => {
    toast("CSV export prepared (simulation)");
  });

  dom.moveVehiclesBtn.addEventListener("click", () => {
    nudgeTracking();
    toast("Live positions updated");
    addActivity("Tracking map manually refreshed");
  });

  dom.applyReportFilter.addEventListener("click", () => {
    renderAnalytics();
    toast("Analytics filters applied");
  });

  dom.savePricingRules.addEventListener("click", () => {
    toast("Pricing rules updated");
    addActivity("Pricing rules saved");
  });

  dom.addCoupon.addEventListener("click", () => {
    const code = dom.couponCode.value.trim().toUpperCase();
    const value = Number(dom.couponValue.value);
    if (!code || !value) {
      toast("Coupon details missing", "error");
      return;
    }
    state.coupons.push({ code, value });
    renderCoupons();
    dom.couponCode.value = "";
    dom.couponValue.value = "";
    toast("Coupon added");
    addActivity(`Coupon added: ${code}`);
  });

  dom.saveProfile.addEventListener("click", () => {
    toast(`Profile saved for ${dom.adminName.value}`);
    addActivity("Admin profile updated");
  });

  dom.stayLoggedIn.addEventListener("click", () => {
    dom.sessionModal.classList.add("hidden");
    resetSessionTimeout();
    toast("Session extended");
    addActivity("Session extended");
  });

  dom.runAiCommand?.addEventListener("click", () => {
    runAiCommand(dom.aiCommandInput.value);
    dom.aiCommandInput.value = "";
  });

  dom.aiCommandInput?.addEventListener("keydown", (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      runAiCommand(dom.aiCommandInput.value);
      dom.aiCommandInput.value = "";
    }
  });

  dom.aiQuickActions?.querySelectorAll("span").forEach((chip) => {
    chip.addEventListener("click", () => runAiCommand(chip.dataset.command || chip.textContent || ""));
  });

  dom.aiCommandBtn?.addEventListener("click", () => {
    dom.aiCommandCenter?.scrollIntoView({ behavior: "smooth", block: "center" });
    dom.aiCommandInput?.focus();
  });

  dom.soundToggle?.addEventListener("click", () => {
    state.soundEnabled = !state.soundEnabled;
    dom.soundToggle.textContent = state.soundEnabled ? "Sound On" : "Sound Off";
    toast(`Sound ${state.soundEnabled ? "enabled" : "disabled"}`);
  });

  dom.addDoc?.addEventListener("click", () => {
    const name = dom.docUploadName.value.trim();
    if (!name) {
      toast("Enter a document name", "error");
      return;
    }
    state.documents.unshift({ id: Date.now(), name });
    dom.docUploadName.value = "";
    renderDocuments();
    addActivity(`Document uploaded: ${name}`);
    toast("Document uploaded");
  });
}

function renderNotifications() {
  dom.notifList.innerHTML = state.notifications.slice(0, 6).map((n) => `<li>${n}</li>`).join("");
}

function bindTopActions() {
  dom.sidebarCollapse.addEventListener("click", () => {
    dom.sidebar.classList.toggle("collapsed");
  });

  dom.notifBtn.addEventListener("click", () => dom.notifPanel.classList.toggle("hidden"));

  dom.themeToggle.addEventListener("click", () => {
    const html = document.documentElement;
    html.dataset.theme = html.dataset.theme === "dark" ? "light" : "dark";
    toast(`${html.dataset.theme === "dark" ? "Dark" : "Light"} mode enabled`);
  });

  dom.luxuryToggle.addEventListener("click", () => {
    document.body.classList.toggle("luxury");
    toast("Luxury mode toggled");
    addActivity("Luxury mode toggled");
  });

  dom.logoutBtn.addEventListener("click", () => {
    dom.appShell.classList.add("hidden");
    dom.authScreen.classList.remove("hidden");
    toast("Logged out");
    addActivity("Operator logged out");
  });
}

function simulateRealtime() {
  setInterval(() => {
    const revenueShift = Math.round(Math.random() * 110);
    state.chartSeries.revenueDaily.push(state.chartSeries.revenueDaily.at(-1) + revenueShift);
    state.chartSeries.revenueDaily = state.chartSeries.revenueDaily.slice(-7);

    state.chartSeries.bookingTrend.push(Math.max(35, state.chartSeries.bookingTrend.at(-1) + Math.round(Math.random() * 10 - 5)));
    state.chartSeries.bookingTrend = state.chartSeries.bookingTrend.slice(-7);

    renderCharts();
    metrics();

    state.systemHealth.api = Math.max(88, Math.min(100, state.systemHealth.api + Math.round(Math.random() * 4 - 2)));
    state.systemHealth.payment = Math.max(85, Math.min(100, state.systemHealth.payment + Math.round(Math.random() * 5 - 2)));
    state.systemHealth.tracking = Math.max(84, Math.min(100, state.systemHealth.tracking + Math.round(Math.random() * 5 - 2)));
    renderHealth();
  }, 6000);

  setInterval(() => {
    const alerts = [
      "Payment received for booking BK-9042",
      "Vehicle maintenance alert: Hyundai Creta",
      "Demand surge expected this weekend"
    ];
    const message = alerts[Math.floor(Math.random() * alerts.length)];
    state.notifications.unshift(message);
    renderNotifications();
    addActivity(message);
  }, 10000);

  setInterval(nudgeTracking, 3000);
}

function resetSessionTimeout() {
  if (state.sessionTimer) clearTimeout(state.sessionTimer);
  state.sessionTimer = setTimeout(() => {
    dom.sessionModal.classList.remove("hidden");
  }, 45000);
}

function registerActivityWatch() {
  ["pointerdown", "keydown", "mousemove", "scroll"].forEach((evt) => {
    window.addEventListener(evt, resetSessionTimeout, { passive: true });
  });
}

function bindLogin() {
  dom.loginForm.addEventListener("submit", (e) => {
    e.preventDefault();
    state.role = dom.adminRole.value;
    withSkeleton(() => {
      dom.authScreen.classList.add("hidden");
      dom.appShell.classList.remove("hidden");
      dom.subTitle.textContent = `Signed in as ${state.role}`;
      toast(`Welcome ${state.role}`);
      resetSessionTimeout();
      renderRoles();
      addActivity(`Session started for ${state.role}`);
    }, 650);
  });
}

function initDashboard() {
  metrics();
  renderCharts();
  renderVehicles();
  renderBookings();
  renderUsers();
  renderPayments();
  renderTrackingMap();
  renderAnalytics();
  renderCoupons();
  renderNotifications();
  renderInsights();
  renderActivityFeed();
  renderHealth();
  renderTimeline();
  renderGrowthGoals();
  renderRoles();
  renderDocuments();
  bindWidgetBoard();
}

function boot() {
  rippleSetup();
  bindLogin();
  bindNavigation();
  bindFormActions();
  bindTopActions();
  bindKeyboardShortcuts();
  initDashboard();
  simulateRealtime();
  registerActivityWatch();
}

boot();
