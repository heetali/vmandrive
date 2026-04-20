const vehicles = [
  {
    id: 1,
    name: "Tesla Model S Plaid",
    type: "car",
    category: "luxury",
    fuel: "Electric",
    mileage: "610 km/charge",
    transmission: "Automatic",
    perHour: 40,
    perDay: 240,
    seats: 5,
    rating: 4.9,
    trend: 95,
    available: true,
    typeImage: "https://img.icons8.com/fluency/96/sedan.png",
    images: [
      "https://images.unsplash.com/photo-1619767886558-efdc259cde1a?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1593941707882-a5bac6861d75?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1617788138017-80ad40651399?auto=format&fit=crop&w=1200&q=80"
    ],
    interior: "https://images.unsplash.com/photo-1549399542-7e82138bc9f1?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 2,
    name: "BMW X5",
    type: "suv",
    category: "luxury",
    fuel: "Petrol",
    mileage: "11 km/l",
    transmission: "Automatic",
    perHour: 33,
    perDay: 205,
    seats: 7,
    rating: 4.8,
    trend: 88,
    available: true,
    typeImage: "https://img.icons8.com/fluency/96/suv.png",
    images: [
      "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1549923746-c502d488b3ea?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1494976388531-d1058494cdd8?auto=format&fit=crop&w=1200&q=80"
    ],
    interior: "https://images.unsplash.com/photo-1542282088-fe8426682b8f?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 3,
    name: "Ather 450X",
    type: "bike",
    category: "electric",
    fuel: "Electric",
    mileage: "150 km/charge",
    transmission: "Automatic",
    perHour: 11,
    perDay: 68,
    seats: 2,
    rating: 4.7,
    trend: 75,
    available: true,
    typeImage: "https://img.icons8.com/fluency/96/motorcycle.png",
    images: [
      "https://images.unsplash.com/photo-1621961458348-f013d219b50c?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1573855619003-97b4799dcd8b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1622185135505-2d7950039945?auto=format&fit=crop&w=1200&q=80"
    ],
    interior: "https://images.unsplash.com/photo-1568772585407-9361f9bf3a87?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 4,
    name: "Kawasaki Ninja H2",
    type: "bike",
    category: "luxury",
    fuel: "Petrol",
    mileage: "18 km/l",
    transmission: "Manual",
    perHour: 20,
    perDay: 125,
    seats: 2,
    rating: 4.8,
    trend: 82,
    available: false,
    typeImage: "https://img.icons8.com/fluency/96/motorcycle.png",
    images: [
      "https://images.unsplash.com/photo-1558981806-ec527fa84c39?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1591637333184-19aa84b3e01f?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1571607388263-1044f9ea01dd?auto=format&fit=crop&w=1200&q=80"
    ],
    interior: "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 5,
    name: "Mercedes EQS",
    type: "car",
    category: "electric",
    fuel: "Electric",
    mileage: "770 km/charge",
    transmission: "Automatic",
    perHour: 36,
    perDay: 220,
    seats: 5,
    rating: 4.9,
    trend: 90,
    available: true,
    typeImage: "https://img.icons8.com/fluency/96/electric-car.png",
    images: [
      "https://images.unsplash.com/photo-1616789916437-bbf724d10e4b?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1493238792000-8113da705763?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1546443046-ed1ce6ffd1ab?auto=format&fit=crop&w=1200&q=80"
    ],
    interior: "https://images.unsplash.com/photo-1603386329225-868f9b1ee6ea?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 6,
    name: "Hyundai Creta",
    type: "suv",
    category: "car",
    fuel: "Diesel",
    mileage: "19 km/l",
    transmission: "Automatic",
    perHour: 15,
    perDay: 92,
    seats: 5,
    rating: 4.6,
    trend: 70,
    available: true,
    typeImage: "https://img.icons8.com/fluency/96/suv.png",
    images: [
      "https://images.unsplash.com/photo-1542362567-b07e54358753?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1533473359331-0135ef1b58bf?auto=format&fit=crop&w=1200&q=80",
      "https://images.unsplash.com/photo-1485463611174-f302f6a5c1c9?auto=format&fit=crop&w=1200&q=80"
    ],
    interior: "https://images.unsplash.com/photo-1503376780353-7e6692767b70?auto=format&fit=crop&w=1200&q=80"
  }
];

const locations = [
  { name: "Downtown Hub", x: 18, y: 35 },
  { name: "Airport Terminal", x: 76, y: 24 },
  { name: "Tech Park", x: 58, y: 66 },
  { name: "Beach Boulevard", x: 24, y: 72 },
  { name: "City Mall", x: 45, y: 42 }
];

const coupons = { VX20: 0.2, WEEKEND10: 0.1, GOLD30: 0.3 };
const levels = ["Bronze", "Silver", "Gold", "Platinum"];

const state = {
  compare: [],
  viewed: [],
  wishlist: ["Tesla Model S Plaid", "Ather 450X"],
  activeBookings: ["BMW X5 - 10 Apr, 2:00 PM"],
  history: ["Ather 450X - 23 Mar, Completed"],
  selectedVehicle: 1,
  pickup: "Downtown Hub",
  drop: "Airport Terminal",
  discount: 0,
  paymentMethod: "UPI",
  bookingStep: 1,
  trackingStep: 0,
  rideTimerSec: 0,
  rideTimerRef: null,
  points: 28,
  moneySpent: 420,
  distanceKm: 142,
  authMode: "login",
  userName: "Heetali",
  luxuryMode: false,
  neonMode: false,
  soundOn: false,
  dailyClaimed: false,
  bookingsUntilUnlock: 2,
  otpVerified: false,
  mapPickup: locations[0],
  mapDrop: locations[1],
  viewerInterior: false
};

const dom = {
  introOverlay: document.getElementById("introOverlay"),
  enterSite: document.getElementById("enterSite"),
  introText: document.getElementById("introText"),
  vehicleGrid: document.getElementById("vehicleGrid"),
  compareArea: document.getElementById("compareArea"),
  recentList: document.getElementById("recentList"),
  aiSuggestion: document.getElementById("aiSuggestion"),
  recommendedList: document.getElementById("recommendedList"),
  trendingList: document.getElementById("trendingList"),
  alsoBookedList: document.getElementById("alsoBookedList"),
  predictiveStrip: document.getElementById("predictiveStrip"),
  welcomeBanner: document.getElementById("welcomeBanner"),
  bookedToday: document.getElementById("bookedToday"),
  liveTicker: document.getElementById("liveTicker"),
  scrollCar: document.getElementById("scrollCar"),
  priceRange: document.getElementById("priceRange"),
  priceValue: document.getElementById("priceValue"),
  typeFilter: document.getElementById("typeFilter"),
  availabilityFilter: document.getElementById("availabilityFilter"),
  intentInput: document.getElementById("intentInput"),
  clearFilters: document.getElementById("clearFilters"),
  clearCompare: document.getElementById("clearCompare"),

  wizardSteps: document.getElementById("wizardSteps"),
  wizardBar: document.getElementById("wizardBar"),
  bookingSteps: document.querySelectorAll(".booking-step"),
  prevStep: document.getElementById("prevStep"),
  nextStep: document.getElementById("nextStep"),

  bookingVehicle: document.getElementById("bookingVehicle"),
  vehicleAvailability: document.getElementById("vehicleAvailability"),
  pickupSelect: document.getElementById("pickupSelect"),
  dropSelect: document.getElementById("dropSelect"),
  mapCanvas: document.getElementById("mapCanvas"),
  distanceText: document.getElementById("distanceText"),
  nearVehicleText: document.getElementById("nearVehicleText"),
  fastAvailability: document.getElementById("fastAvailability"),
  heatmap: document.getElementById("heatmap"),

  startTime: document.getElementById("startTime"),
  endTime: document.getElementById("endTime"),
  calendarGrid: document.getElementById("calendarGrid"),

  couponInput: document.getElementById("couponInput"),
  applyCoupon: document.getElementById("applyCoupon"),
  baseCost: document.getElementById("baseCost"),
  taxCost: document.getElementById("taxCost"),
  insuranceCost: document.getElementById("insuranceCost"),
  surgeCost: document.getElementById("surgeCost"),
  discountCost: document.getElementById("discountCost"),
  totalCost: document.getElementById("totalCost"),
  predictiveHint: document.getElementById("predictiveHint"),
  confirmBooking: document.getElementById("confirmBooking"),

  payOptions: document.getElementById("payOptions"),
  otpInput: document.getElementById("otpInput"),
  verifyOtp: document.getElementById("verifyOtp"),
  paymentSuccess: document.getElementById("paymentSuccess"),
  confirmCar: document.getElementById("confirmCar"),
  confettiLayer: document.getElementById("confettiLayer"),
  invoiceBox: document.getElementById("invoiceBox"),
  qrCode: document.getElementById("qrCode"),

  activeBookings: document.getElementById("activeBookings"),
  bookingHistory: document.getElementById("bookingHistory"),
  wishlist: document.getElementById("wishlist"),
  rideTimer: document.getElementById("rideTimer"),
  startRideTimer: document.getElementById("startRideTimer"),
  rebookBtn: document.getElementById("rebookBtn"),
  statDistance: document.getElementById("statDistance"),
  statSpent: document.getElementById("statSpent"),
  levelBadge: document.getElementById("levelBadge"),
  levelProgress: document.getElementById("levelProgress"),
  pointsText: document.getElementById("pointsText"),

  dropZone: document.getElementById("dropZone"),
  licenseInput: document.getElementById("licenseInput"),
  uploadBtn: document.getElementById("uploadBtn"),
  verifyProgress: document.getElementById("verifyProgress"),
  verifyStatus: document.getElementById("verifyStatus"),
  licensePreview: document.getElementById("licensePreview"),

  trackStages: document.getElementById("trackStages"),
  trackBar: document.getElementById("trackBar"),
  trackCar: document.getElementById("trackCar"),
  simulateTracking: document.getElementById("simulateTracking"),

  viewerImage: document.getElementById("viewerImage"),
  viewerRange: document.getElementById("viewerRange"),
  interiorToggle: document.getElementById("interiorToggle"),
  zoomRange: document.getElementById("zoomRange"),
  urgencyText: document.getElementById("urgencyText"),
  demandGraph: document.getElementById("demandGraph"),

  claimReward: document.getElementById("claimReward"),
  dailyRewardText: document.getElementById("dailyRewardText"),
  spinWheel: document.getElementById("spinWheel"),
  spinBtn: document.getElementById("spinBtn"),
  spinResult: document.getElementById("spinResult"),
  mysteryDeal: document.getElementById("mysteryDeal"),
  mysteryText: document.getElementById("mysteryText"),
  bookingProgress: document.getElementById("bookingProgress"),
  storyStrip: document.getElementById("storyStrip"),
  storyModal: document.getElementById("storyModal"),
  closeStory: document.getElementById("closeStory"),
  storyTitle: document.getElementById("storyTitle"),
  storySlides: document.getElementById("storySlides"),
  emojiRates: document.querySelectorAll(".emoji-rate"),
  ratingFeedback: document.getElementById("ratingFeedback"),
  exploreMap: document.getElementById("exploreMap"),
  luckyPopup: document.getElementById("luckyPopup"),

  chatbotFab: document.getElementById("chatbotFab"),
  chatbotPanel: document.getElementById("chatbotPanel"),
  chatSuggestions: document.getElementById("chatSuggestions"),
  chatMessages: document.getElementById("chatMessages"),
  chatInput: document.getElementById("chatInput"),
  chatSend: document.getElementById("chatSend"),

  authModal: document.getElementById("authModal"),
  authToggle: document.getElementById("authToggle"),
  closeAuth: document.getElementById("closeAuth"),
  authTabs: document.querySelectorAll(".auth-tabs button"),
  nameField: document.getElementById("nameField"),
  authForm: document.getElementById("authForm"),

  themeToggle: document.getElementById("themeToggle"),
  neonToggle: document.getElementById("neonToggle"),
  luxuryToggle: document.getElementById("luxuryToggle"),
  soundToggle: document.getElementById("soundToggle"),
  voiceSearchBtn: document.getElementById("voiceSearchBtn"),
  voiceResult: document.getElementById("voiceResult"),
  notifToggle: document.getElementById("notifToggle"),
  notificationPanel: document.getElementById("notificationPanel"),
  notificationList: document.getElementById("notificationList"),
  loader: document.getElementById("loader")
};

function currency(num) {
  return `$${Math.round(num)}`;
}

function playBeep(freq = 440, duration = 0.08) {
  if (!state.soundOn) return;
  try {
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    gain.gain.value = 0.03;
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Browser audio can be blocked until user interaction.
  }
}

function setupIntro() {
  const text = "Your Ride. Your Rules.";
  let i = 0;
  dom.introText.textContent = "";
  const writer = setInterval(() => {
    i += 1;
    dom.introText.textContent = text.slice(0, i);
    if (i >= text.length) clearInterval(writer);
  }, 55);

  dom.enterSite.addEventListener("click", () => {
    dom.introOverlay.classList.add("hidden");
    playBeep(520, 0.12);
  });

  setTimeout(() => dom.introOverlay.classList.add("hidden"), 3500);
}

function setupPersonalization() {
  const hr = new Date().getHours();
  dom.welcomeBanner.textContent = `Welcome back, ${state.userName} 👋`;

  if (hr < 12) {
    document.body.classList.add("morning-theme");
    dom.welcomeBanner.textContent = `Good morning, ${state.userName} ☀️`;
  } else {
    document.body.classList.add("night-theme");
    dom.welcomeBanner.textContent = `Good evening, ${state.userName} 🌙`;
  }
}

function setupSocialProof() {
  const names = ["Rahul", "Aanya", "Kabir", "Meera", "Arjun", "Isha"];
  const models = ["BMW X5", "Tesla Model S", "Ather 450X", "Mercedes EQS", "Ninja H2"];
  setInterval(() => {
    const n = names[Math.floor(Math.random() * names.length)];
    const m = models[Math.floor(Math.random() * models.length)];
    dom.liveTicker.textContent = `${n} just booked a ${m}`;
    dom.bookedToday.textContent = `${20 + Math.floor(Math.random() * 15)} people booked this today`;
  }, 4200);
}

function setupGamification() {
  if (dom.bookingProgress) {
    dom.bookingProgress.style.width = `${Math.max(10, (2 - state.bookingsUntilUnlock) * 50)}%`;
  }

  dom.claimReward?.addEventListener("click", () => {
    if (state.dailyClaimed) {
      dom.dailyRewardText.textContent = "Reward already claimed today.";
      return;
    }
    state.dailyClaimed = true;
    updateLoyalty(10);
    dom.dailyRewardText.textContent = "+10 points added. Come back tomorrow!";
    pushNotification("Daily reward claimed: +10 points.");
    playBeep(640, 0.1);
  });

  dom.spinBtn?.addEventListener("click", () => {
    const prizes = ["5% OFF", "10% OFF", "Free Helmet", "15% OFF", "No luck, try again"];
    const angle = 1080 + Math.floor(Math.random() * 720);
    dom.spinWheel.style.transform = `rotate(${angle}deg)`;
    const won = prizes[Math.floor(Math.random() * prizes.length)];
    setTimeout(() => {
      dom.spinResult.textContent = `You won: ${won}`;
      if (won.includes("OFF")) dom.couponInput.value = "WEEKEND10";
      playBeep(700, 0.1);
    }, 900);
  });

  dom.mysteryDeal?.addEventListener("click", () => {
    dom.mysteryText.textContent = "Lucky unlock: Use GOLD30 for your next booking.";
    dom.couponInput.value = "GOLD30";
    pushNotification("Mystery deal unlocked.");
    playBeep(780, 0.12);
  });
}

function setupStories() {
  const storyContent = {
    "Top Picks": ["Tesla Model S - Premium electric comfort", "BMW X5 - Family SUV top rated"],
    "Luxury Deals": ["Up to 20% OFF on premium segment today", "Complimentary priority delivery"],
    "Weekend Offers": ["Weekend bundle: extra 2 hours free", "Hot routes get fast dispatch"]
  };

  dom.storyStrip?.querySelectorAll(".story-card").forEach((btn) => {
    btn.addEventListener("click", () => {
      const key = btn.dataset.story;
      dom.storyTitle.textContent = key;
      dom.storySlides.innerHTML = storyContent[key].map((s) => `<p>• ${s}</p>`).join("");
      dom.storyModal.classList.remove("hidden");
    });
  });

  dom.closeStory?.addEventListener("click", () => dom.storyModal.classList.add("hidden"));
}

function setupRatings() {
  dom.emojiRates?.forEach((btn) => {
    btn.addEventListener("click", () => {
      const map = {
        love: "Awesome! +5 loyalty points earned.",
        neutral: "Thanks for rating. We will improve your next ride.",
        bad: "Sorry to hear that. Support has been notified."
      };
      dom.ratingFeedback.textContent = map[btn.dataset.rate];
      if (btn.dataset.rate === "love") updateLoyalty(5);
      pushNotification("New ride review submitted.");
    });
  });
}

function setupExploreMode() {
  if (!dom.exploreMap) return;
  dom.exploreMap.innerHTML = locations
    .map((l) => `<span class="explore-node" style="left:${l.x}%;top:${l.y}%" title="${l.name}"></span>`)
    .join("");
}

function setupSurprises() {
  setInterval(() => {
    if (Math.random() > 0.7) {
      dom.luckyPopup.classList.remove("hidden");
      setTimeout(() => dom.luckyPopup.classList.add("hidden"), 2600);
      playBeep(600, 0.1);
    }
  }, 15000);
}

function levelFromPoints(points) {
  if (points < 100) return { level: levels[0], min: 0, max: 100 };
  if (points < 220) return { level: levels[1], min: 100, max: 220 };
  if (points < 380) return { level: levels[2], min: 220, max: 380 };
  return { level: levels[3], min: 380, max: 600 };
}

function getFilters() {
  return {
    maxPrice: Number(dom.priceRange.value),
    type: dom.typeFilter.value,
    availability: dom.availabilityFilter.value,
    intent: dom.intentInput.value.trim().toLowerCase()
  };
}

function smartFilterIntent(list, intent) {
  if (!intent) return list;
  if (intent.includes("cheap") || intent.includes("budget")) return list.filter((v) => v.perDay <= 110);
  if (intent.includes("premium") || intent.includes("luxury")) return list.filter((v) => v.category === "luxury");
  if (intent.includes("weekend")) return list.filter((v) => v.type === "suv" || v.type === "car");
  if (intent.includes("electric")) return list.filter((v) => v.fuel === "Electric");
  return list;
}

function filteredVehicles() {
  const filters = getFilters();
  let list = vehicles.filter((v) => {
    const byPrice = v.perDay <= filters.maxPrice;
    const byType = filters.type === "all" || v.type === filters.type || v.category === filters.type;
    const byAvailability =
      filters.availability === "all" || (filters.availability === "available" ? v.available : !v.available);
    const byLuxuryMode = !state.luxuryMode || v.category === "luxury";
    return byPrice && byType && byAvailability && byLuxuryMode;
  });

  list = smartFilterIntent(list, filters.intent);
  return list;
}

function renderMiniList(el, list) {
  el.innerHTML = list
    .map((v) => `<div class="mini-item">${v.name} • ${currency(v.perDay)}/day</div>`)
    .join("");
}

function renderSmartSections(list) {
  const recommended = [...list].sort((a, b) => b.rating - a.rating).slice(0, 3);
  const trending = [...vehicles].sort((a, b) => b.trend - a.trend).slice(0, 3);
  const alsoBooked = [...vehicles].filter((v) => v.type !== "bike").slice(0, 3);

  renderMiniList(dom.recommendedList, recommended);
  renderMiniList(dom.trendingList, trending);
  renderMiniList(dom.alsoBookedList, alsoBooked);

  const urgency = list.length <= 2 ? `Only ${list.length} vehicles left in this filter.` : "High demand expected in next 2 hours.";
  const weekendHint = [0, 6].includes(new Date().getDay()) ? "You usually book on weekends. SUV picks are hot." : "Weekday premium pricing is stable now.";
  dom.predictiveStrip.textContent = `${weekendHint} ${urgency} Price may increase soon.`;
  dom.urgencyText.textContent = `${urgency} Smart suggestion: complete checkout quickly for current rates.`;
}

function renderVehicles() {
  const list = filteredVehicles();

  dom.vehicleGrid.innerHTML = list
    .map(
      (v) => `
      <article class="vehicle-card glass" data-id="${v.id}">
        <div class="vehicle-media">
          <img src="${v.images[0]}" loading="lazy" alt="${v.name}" data-index="0" />
          <div class="slide-controls">
            <button class="prev">‹</button>
            <button class="next">›</button>
          </div>
        </div>
        <div class="type-chip">
          <img src="${v.typeImage}" alt="${v.type} type" loading="lazy" />
          <span>${v.type.toUpperCase()}</span>
        </div>
        <h4>${v.name}</h4>
        <p>${currency(v.perHour)}/hr • ${currency(v.perDay)}/day</p>
        <div class="meta">
          <span>Fuel: ${v.fuel}</span>
          <span>Mileage: ${v.mileage}</span>
          <span>Transmission: ${v.transmission}</span>
          <span>${v.available ? "Available" : "Busy"}</span>
        </div>
        <div class="vehicle-actions">
          <button class="btn ghost ripple compare-btn">Compare</button>
          <button class="btn primary ripple view-btn">Book</button>
          <button class="btn ghost ripple wish-btn">Save</button>
        </div>
      </article>
    `
    )
    .join("");

  bindVehicleCardActions();
  renderSmartSections(list);
  updateAISuggestion(list);
  fillBookingSelect(list.length ? list : vehicles);
  bindTiltEffects();
}

function bindVehicleCardActions() {
  document.querySelectorAll(".vehicle-card").forEach((card) => {
    const id = Number(card.dataset.id);
    const vehicle = vehicles.find((v) => v.id === id);
    const img = card.querySelector("img");
    const prev = card.querySelector(".prev");
    const next = card.querySelector(".next");

    prev.addEventListener("click", () => {
      const i = (Number(img.dataset.index) - 1 + vehicle.images.length) % vehicle.images.length;
      img.dataset.index = i;
      img.src = vehicle.images[i];
    });

    next.addEventListener("click", () => {
      const i = (Number(img.dataset.index) + 1) % vehicle.images.length;
      img.dataset.index = i;
      img.src = vehicle.images[i];
    });

    card.querySelector(".compare-btn").addEventListener("click", () => {
      if (!state.compare.includes(vehicle.id) && state.compare.length < 3) state.compare.push(vehicle.id);
      renderCompare();
    });

    card.querySelector(".view-btn").addEventListener("click", () => {
      state.selectedVehicle = vehicle.id;
      dom.bookingVehicle.value = String(vehicle.id);
      addRecentlyViewed(vehicle.name);
      updateWizard(1);
      updatePricing();
      pushNotification(`${vehicle.name} selected for booking.`);
      location.href = "#booking";
    });

    card.querySelector(".wish-btn").addEventListener("click", () => {
      if (!state.wishlist.includes(vehicle.name)) state.wishlist.push(vehicle.name);
      renderDashboard();
      pushNotification(`${vehicle.name} saved.`);
    });
  });
}

function updateAISuggestion(list) {
  if (!list.length) {
    dom.aiSuggestion.textContent = "No matches found. Try wider filters for better AI recommendations.";
    return;
  }
  const filters = getFilters();
  const isWeekend = [0, 6].includes(new Date().getDay());
  let target = [...list].sort((a, b) => a.perDay - b.perDay)[0];

  if (filters.intent.includes("cheap")) target = [...list].sort((a, b) => a.perDay - b.perDay)[0];
  else if (isWeekend) target = list.find((v) => v.type === "suv") || target;
  else target = [...list].sort((a, b) => b.rating - a.rating)[0];

  dom.aiSuggestion.innerHTML = `Best vehicle for you: <strong>${target.name}</strong> at ${currency(
    target.perDay
  )}/day. People with similar behavior booked this ride frequently.`;
}

function renderCompare() {
  const list = state.compare.map((id) => vehicles.find((v) => v.id === id)).filter(Boolean);
  dom.compareArea.innerHTML = list
    .map(
      (v) => `
      <article class="compare-tile glass">
        <h4>${v.name}</h4>
        <p>Price: ${currency(v.perDay)}/day</p>
        <p>Fuel: ${v.fuel}</p>
        <p>Mileage: ${v.mileage}</p>
        <p>Transmission: ${v.transmission}</p>
        <p>Seats: ${v.seats}</p>
      </article>
    `
    )
    .join("");
}

function addRecentlyViewed(name) {
  state.viewed = [name, ...state.viewed.filter((v) => v !== name)].slice(0, 6);
  dom.recentList.innerHTML = state.viewed.map((v) => `<span class="recent-chip">${v}</span>`).join("");
}

function fillBookingSelect(list = vehicles) {
  dom.bookingVehicle.innerHTML = list
    .map((v) => `<option value="${v.id}">${v.name} (${currency(v.perDay)}/day)</option>`)
    .join("");
  if (!list.find((v) => v.id === state.selectedVehicle)) state.selectedVehicle = list[0].id;
  dom.bookingVehicle.value = String(state.selectedVehicle);
  updateVehicleAvailability();
}

function updateWizard(step) {
  state.bookingStep = Math.min(4, Math.max(1, step));
  dom.bookingSteps.forEach((pane) => pane.classList.toggle("hidden", Number(pane.dataset.step) !== state.bookingStep));
  Array.from(dom.wizardSteps.children).forEach((s, i) => s.classList.toggle("active", i + 1 <= state.bookingStep));
  dom.wizardBar.style.width = `${state.bookingStep * 25}%`;
  dom.prevStep.disabled = state.bookingStep === 1;
  dom.nextStep.textContent = state.bookingStep === 4 ? "Finish" : "Next";
}

function populateLocationSelects() {
  const opts = locations.map((l) => `<option value="${l.name}">${l.name}</option>`).join("");
  dom.pickupSelect.innerHTML = opts;
  dom.dropSelect.innerHTML = opts;
  dom.pickupSelect.value = state.pickup;
  dom.dropSelect.value = state.drop;
}

function renderMap() {
  dom.mapCanvas.innerHTML = locations
    .map(
      (l) =>
        `<button class="map-node ${l.name === state.drop ? "drop" : ""}" style="left:${l.x}%; top:${l.y}%" data-name="${l.name}" title="${l.name}"></button>`
    )
    .join("");

  dom.mapCanvas.querySelectorAll(".map-node").forEach((node) => {
    node.addEventListener("click", () => {
      const name = node.dataset.name;
      if (state.pickup === name) {
        state.drop = name;
      } else {
        state.pickup = name;
      }
      dom.pickupSelect.value = state.pickup;
      dom.dropSelect.value = state.drop;
      state.mapPickup = locations.find((l) => l.name === state.pickup);
      state.mapDrop = locations.find((l) => l.name === state.drop);
      renderMap();
      updateDistanceAndNearest();
      updatePricing();
    });
  });
}

function updateDistanceAndNearest() {
  state.mapPickup = locations.find((l) => l.name === state.pickup);
  state.mapDrop = locations.find((l) => l.name === state.drop);
  if (!state.mapPickup || !state.mapDrop) return;

  const dx = state.mapPickup.x - state.mapDrop.x;
  const dy = state.mapPickup.y - state.mapDrop.y;
  const distance = Math.sqrt(dx * dx + dy * dy) * 0.45;
  dom.distanceText.textContent = `Distance: ${distance.toFixed(1)} km`;

  const nearest = vehicles.filter((v) => v.available).sort((a, b) => a.perHour - b.perHour)[0];
  dom.nearVehicleText.textContent = `Nearest available vehicle: ${nearest.name}`;

  const mins = Math.max(3, Math.min(12, Math.round(distance + 3)));
  dom.fastAvailability.textContent = `Vehicle available near you in ${mins} mins`;
}

function renderHeatmap() {
  dom.heatmap.innerHTML = Array.from({ length: 32 })
    .map(() => {
      const intensity = Math.random();
      const alpha = 0.2 + intensity * 0.75;
      return `<span class="heat" style="background: rgba(255,120,80,${alpha.toFixed(2)})"></span>`;
    })
    .join("");
}

function buildCalendar() {
  const today = new Date();
  const days = [];
  for (let i = 0; i < 35; i += 1) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);
    const busy = Math.random() > 0.75;
    days.push(`<div class="day ${busy ? "busy" : ""}" data-date="${d.toISOString()}">${d.getDate()}</div>`);
  }
  dom.calendarGrid.innerHTML = days.join("");

  dom.calendarGrid.querySelectorAll(".day").forEach((day) => {
    day.addEventListener("click", () => {
      if (day.classList.contains("busy")) return;
      dom.calendarGrid.querySelectorAll(".day").forEach((d) => d.classList.remove("selected"));
      day.classList.add("selected");
      const selected = new Date(day.dataset.date);
      const start = new Date(selected);
      start.setHours(10, 0, 0, 0);
      const end = new Date(start);
      end.setHours(18, 0, 0, 0);
      dom.startTime.value = toInputDate(start);
      dom.endTime.value = toInputDate(end);
      updatePricing();
    });
  });
}

function toInputDate(date) {
  const z = (n) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${z(date.getMonth() + 1)}-${z(date.getDate())}T${z(date.getHours())}:${z(
    date.getMinutes()
  )}`;
}

function getSurgeMultiplier(start) {
  if (!start) return 1;
  const weekend = [0, 6].includes(start.getDay()) ? 1.22 : 1;
  const peak = start.getHours() >= 17 && start.getHours() <= 21 ? 1.17 : 1;
  return Number((weekend * peak).toFixed(2));
}

function updateVehicleAvailability() {
  const vehicle = vehicles.find((v) => v.id === Number(dom.bookingVehicle.value));
  if (!vehicle) return;
  dom.vehicleAvailability.textContent = vehicle.available
    ? `${vehicle.name} is available now near ${state.pickup}.`
    : `${vehicle.name} is currently busy. Alternate vehicle recommended.`;
}

function updatePricing() {
  const vehicle = vehicles.find((v) => v.id === Number(dom.bookingVehicle.value));
  if (!vehicle) return;

  const start = dom.startTime.value ? new Date(dom.startTime.value) : null;
  const end = dom.endTime.value ? new Date(dom.endTime.value) : null;
  let hours = 0;
  if (start && end && end > start) hours = (end - start) / (1000 * 60 * 60);

  const base = hours > 24 ? (hours / 24) * vehicle.perDay : hours * vehicle.perHour;
  const taxes = base * 0.12;
  const insurance = base * 0.08;
  const surge = getSurgeMultiplier(start);
  const preDiscount = (base + taxes + insurance) * surge;
  const discount = preDiscount * state.discount;
  const total = Math.max(0, preDiscount - discount);

  dom.baseCost.textContent = currency(base);
  dom.taxCost.textContent = currency(taxes);
  dom.insuranceCost.textContent = currency(insurance);
  dom.surgeCost.textContent = `x${surge.toFixed(2)}`;
  dom.discountCost.textContent = `-${currency(discount)}`;
  dom.totalCost.textContent = currency(total);

  const predictive = [0, 6].includes(start ? start.getDay() : new Date().getDay())
    ? "Predictive: You usually rent on weekends. Demand is rising quickly."
    : "Predictive: Weekday evening bookings are increasing, current price may change soon.";
  dom.predictiveHint.textContent = predictive;

  buildInvoice(total, vehicle.name);
}

function buildInvoice(total, vehicleName) {
  const bookingId = `VMAN-${Date.now().toString().slice(-6)}`;
  dom.invoiceBox.innerHTML = `
    <p><strong>Invoice ID:</strong> ${bookingId}</p>
    <p><strong>Vehicle:</strong> ${vehicleName}</p>
    <p><strong>Pickup:</strong> ${state.pickup}</p>
    <p><strong>Drop:</strong> ${state.drop}</p>
    <p><strong>Method:</strong> ${state.paymentMethod}</p>
    <p><strong>Total:</strong> ${currency(total)}</p>
  `;

  const qrData = encodeURIComponent(`VMAN Drive|${bookingId}|${vehicleName}|${currency(total)}|${state.pickup}->${state.drop}`);
  dom.qrCode.src = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${qrData}`;
}

function updateLoyalty(pointsDelta) {
  state.points += pointsDelta;
  const levelInfo = levelFromPoints(state.points);
  const progress = ((state.points - levelInfo.min) / (levelInfo.max - levelInfo.min)) * 100;
  dom.levelBadge.textContent = levelInfo.level;
  dom.levelProgress.style.width = `${Math.max(5, Math.min(100, progress))}%`;
  dom.pointsText.textContent = `Points: ${state.points} / ${levelInfo.max}`;
}

function renderDashboard() {
  dom.activeBookings.innerHTML = state.activeBookings
    .map((v) => `<li>${v} <button class="mini-rebook" data-name="${v}">Rebook</button></li>`)
    .join("");
  dom.bookingHistory.innerHTML = state.history.map((v) => `<li>${v}</li>`).join("");
  dom.wishlist.innerHTML = state.wishlist.map((v) => `<li>${v}</li>`).join("");

  dom.statDistance.textContent = `${state.distanceKm} km`;
  dom.statSpent.textContent = currency(state.moneySpent);

  dom.activeBookings.querySelectorAll(".mini-rebook").forEach((btn) => {
    btn.addEventListener("click", () => {
      const pick = vehicles.find((v) => btn.dataset.name.includes(v.name)) || vehicles[0];
      state.selectedVehicle = pick.id;
      dom.bookingVehicle.value = String(pick.id);
      updateWizard(1);
      updatePricing();
      pushNotification(`Rebook initialized for ${pick.name}.`);
      location.href = "#booking";
    });
  });
}

function startRideTimer() {
  if (state.rideTimerRef) return;
  state.rideTimerRef = setInterval(() => {
    state.rideTimerSec += 1;
    const h = String(Math.floor(state.rideTimerSec / 3600)).padStart(2, "0");
    const m = String(Math.floor((state.rideTimerSec % 3600) / 60)).padStart(2, "0");
    const s = String(state.rideTimerSec % 60).padStart(2, "0");
    dom.rideTimer.textContent = `${h}:${m}:${s}`;
  }, 1000);
}

function bindVerification() {
  const open = () => dom.licenseInput.click();
  dom.uploadBtn.addEventListener("click", open);
  dom.dropZone.addEventListener("click", open);

  ["dragenter", "dragover"].forEach((evt) => {
    dom.dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      dom.dropZone.classList.add("dragover");
    });
  });

  ["dragleave", "drop"].forEach((evt) => {
    dom.dropZone.addEventListener(evt, (e) => {
      e.preventDefault();
      dom.dropZone.classList.remove("dragover");
    });
  });

  dom.dropZone.addEventListener("drop", (e) => processLicense(e.dataTransfer.files[0]));
  dom.licenseInput.addEventListener("change", (e) => processLicense(e.target.files[0]));
}

function processLicense(file) {
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    dom.licensePreview.src = reader.result;
  };
  reader.readAsDataURL(file);

  dom.verifyStatus.textContent = "Pending";
  dom.verifyStatus.className = "status pending";
  dom.verifyProgress.style.width = "0%";

  let progress = 0;
  const t = setInterval(() => {
    progress += 10;
    dom.verifyProgress.style.width = `${Math.min(100, progress)}%`;
    if (progress >= 100) {
      clearInterval(t);
      const ok = Math.random() > 0.18;
      dom.verifyStatus.textContent = ok ? "Verified" : "Rejected";
      dom.verifyStatus.className = `status ${ok ? "verified" : "rejected"}`;
      pushNotification(`ID verification ${ok ? "approved" : "rejected"}.`);
    }
  }, 130);
}

function bindPayment() {
  dom.payOptions.querySelectorAll("button").forEach((btn) => {
    btn.addEventListener("click", () => {
      dom.payOptions.querySelectorAll("button").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      state.paymentMethod = btn.dataset.method;
      updatePricing();
    });
  });

  dom.verifyOtp.addEventListener("click", () => {
    state.otpVerified = dom.otpInput.value.trim() === "123456";
    dom.verifyOtp.textContent = state.otpVerified ? "Verified" : "Retry";
    pushNotification(state.otpVerified ? "OTP verified successfully." : "OTP failed. Try again.");
  });
}

function finalizePayment() {
  if (!state.otpVerified && state.bookingStep === 4) {
    pushNotification("Complete OTP verification before confirmation.");
    updateWizard(4);
    location.href = "#booking";
    return;
  }

  dom.paymentSuccess.classList.remove("hidden");
  dom.confirmCar.style.left = "calc(100% - 48px)";
  dom.confettiLayer.innerHTML = Array.from({ length: 28 })
    .map(
      () =>
        `<span class="confetti" style="background:hsl(${Math.floor(Math.random() * 360)} 90% 65%);"></span>`
    )
    .join("");
  playBeep(880, 0.12);
  setTimeout(() => dom.paymentSuccess.classList.add("hidden"), 1800);
  setTimeout(() => {
    dom.confirmCar.style.left = "6px";
    dom.confettiLayer.innerHTML = "";
  }, 1900);
  pushNotification("Payment success. Booking confirmed.");
}

function bindTracking() {
  dom.simulateTracking.addEventListener("click", () => {
    state.trackingStep = (state.trackingStep + 1) % 5;
    const steps = Array.from(dom.trackStages.children);
    steps.forEach((el, i) => el.classList.toggle("active", i <= state.trackingStep));
    const progress = ((state.trackingStep + 1) / 5) * 100;
    dom.trackBar.style.width = `${progress}%`;
    dom.trackCar.style.left = `calc(${progress}% - 28px)`;
    pushNotification(`Tracking: ${steps[state.trackingStep].textContent}`);
  });
}

function bindViewer() {
  const currentVehicle = () => vehicles.find((v) => v.id === Number(dom.bookingVehicle.value)) || vehicles[0];

  const frameSet = (vehicle) => vehicle.images.concat(vehicle.images.slice(0, 5));

  const renderViewer = () => {
    const vehicle = currentVehicle();
    if (state.viewerInterior) {
      dom.viewerImage.src = vehicle.interior;
      return;
    }
    const frames = frameSet(vehicle);
    dom.viewerImage.src = frames[Number(dom.viewerRange.value)] || frames[0];
  };

  dom.viewerRange.addEventListener("input", renderViewer);
  dom.interiorToggle.addEventListener("click", () => {
    state.viewerInterior = !state.viewerInterior;
    dom.interiorToggle.textContent = state.viewerInterior ? "Exterior View" : "Interior View";
    renderViewer();
  });

  dom.zoomRange.addEventListener("input", () => {
    dom.viewerImage.style.transform = `scale(${dom.zoomRange.value})`;
  });

  let dragStart = null;
  dom.viewerImage.addEventListener("pointerdown", (e) => {
    dragStart = e.clientX;
  });
  dom.viewerImage.addEventListener("pointermove", (e) => {
    if (dragStart === null || state.viewerInterior) return;
    const delta = e.clientX - dragStart;
    if (Math.abs(delta) > 18) {
      const max = Number(dom.viewerRange.max);
      let next = Number(dom.viewerRange.value) + (delta > 0 ? 1 : -1);
      if (next > max) next = 0;
      if (next < 0) next = max;
      dom.viewerRange.value = String(next);
      dragStart = e.clientX;
      renderViewer();
    }
  });
  dom.viewerImage.addEventListener("pointerup", () => {
    dragStart = null;
  });

  dom.bookingVehicle.addEventListener("change", () => {
    dom.viewerRange.value = "0";
    state.viewerInterior = false;
    dom.interiorToggle.textContent = "Interior View";
    renderViewer();
  });

  renderViewer();
}

function bindChatbot() {
  const bot = (text) => {
    dom.chatMessages.innerHTML += `<div class="msg bot">${text}</div>`;
    dom.chatMessages.scrollTop = dom.chatMessages.scrollHeight;
  };
  const user = (text) => {
    dom.chatMessages.innerHTML += `<div class="msg">${text}</div>`;
    dom.chatMessages.scrollTop = dom.chatMessages.scrollHeight;
  };

  bot("Hi, I can suggest vehicles, pricing, and availability instantly.");

  dom.chatbotFab.addEventListener("click", () => dom.chatbotPanel.classList.toggle("hidden"));

  dom.chatSend.addEventListener("click", () => {
    const q = dom.chatInput.value.trim();
    if (!q) return;
    user(q);
    const lower = q.toLowerCase();

    let reply = "Recommended: Mercedes EQS for comfort and smooth electric ride.";
    if (lower.includes("cheap") || lower.includes("budget")) reply = "Best budget options are Ather 450X and Hyundai Creta.";
    if (lower.includes("availability")) reply = "Nearest available vehicle can reach in under 5-8 minutes.";
    if (lower.includes("luxury")) reply = "Try Tesla Model S Plaid or BMW X5 in Luxury Mode.";
    if (lower.includes("bike")) reply = "For bikes, Ather 450X is affordable and usually available.";

    setTimeout(() => bot(reply), 250);
    dom.chatInput.value = "";
  });

  dom.chatSuggestions?.querySelectorAll(".suggest-chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      dom.chatInput.value = chip.textContent;
      dom.chatSend.click();
    });
  });

  setTimeout(() => {
    if (dom.chatbotPanel.classList.contains("hidden")) {
      dom.chatbotPanel.classList.remove("hidden");
      bot("Need help picking a ride? I can personalize options.");
    }
  }, 12000);
}

function bindAuth() {
  dom.authToggle.addEventListener("click", () => dom.authModal.classList.remove("hidden"));
  dom.closeAuth.addEventListener("click", () => dom.authModal.classList.add("hidden"));

  dom.authTabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      dom.authTabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");
      state.authMode = tab.dataset.auth;
      dom.nameField.classList.toggle("hidden", state.authMode !== "signup");
    });
  });

  dom.authForm.addEventListener("submit", (e) => {
    e.preventDefault();
    dom.authModal.classList.add("hidden");
    dom.authToggle.textContent = "Profile";
    pushNotification(state.authMode === "signup" ? "Account created." : "Login successful.");
  });
}

function bindThemeAndMode() {
  dom.themeToggle.addEventListener("click", () => {
    const root = document.documentElement;
    root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
    pushNotification(`${root.dataset.theme === "dark" ? "Dark" : "Light"} theme enabled.`);
  });

  dom.luxuryToggle.addEventListener("click", () => {
    state.luxuryMode = !state.luxuryMode;
    document.body.classList.toggle("luxury", state.luxuryMode);
    dom.luxuryToggle.textContent = state.luxuryMode ? "Normal Mode" : "Luxury Mode";
    renderVehicles();
    pushNotification(state.luxuryMode ? "Luxury mode activated. Showing premium fleet." : "Luxury mode off.");
  });

  dom.neonToggle?.addEventListener("click", () => {
    state.neonMode = !state.neonMode;
    document.body.classList.toggle("neon", state.neonMode);
    pushNotification(state.neonMode ? "Neon mode enabled." : "Neon mode disabled.");
  });

  dom.soundToggle?.addEventListener("click", () => {
    state.soundOn = !state.soundOn;
    dom.soundToggle.textContent = state.soundOn ? "Sound On" : "Sound";
    pushNotification(state.soundOn ? "Sound effects enabled." : "Sound effects disabled.");
    playBeep(560, 0.08);
  });
}

function bindVoiceSearch() {
  dom.voiceSearchBtn.addEventListener("click", () => {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      dom.voiceResult.textContent = "Voice search is unavailable in this browser.";
      return;
    }
    const rec = new SR();
    rec.lang = "en-US";
    rec.start();
    rec.onresult = (e) => {
      const phrase = e.results[0][0].transcript.toLowerCase();
      dom.voiceResult.textContent = `Heard: ${phrase}`;
      dom.intentInput.value = phrase;
      if (phrase.includes("bike")) dom.typeFilter.value = "bike";
      if (phrase.includes("car")) dom.typeFilter.value = "car";
      if (phrase.includes("electric")) dom.typeFilter.value = "electric";
      if (phrase.includes("luxury")) dom.typeFilter.value = "luxury";
      if (phrase.includes("suv")) dom.typeFilter.value = "suv";
      renderVehicles();
    };
  });
}

function bindNotifications() {
  dom.notifToggle.addEventListener("click", () => dom.notificationPanel.classList.toggle("hidden"));
  renderNotifications([
    "Welcome to VMAN Drive premium system",
    "Weekend demand trend up by 28%",
    "3 electric vehicles now near Airport Terminal"
  ]);

  setInterval(() => {
    pushNotification("⚡ 30% OFF for next 10 mins!");
  }, 30000);
}

function renderNotifications(items) {
  dom.notificationList.innerHTML = items.map((n) => `<li>${n}</li>`).join("");
}

function pushNotification(text) {
  const curr = Array.from(dom.notificationList.querySelectorAll("li")).map((li) => li.textContent);
  curr.unshift(text);
  renderNotifications(curr.slice(0, 8));
  playBeep(520, 0.06);
}

function renderBars(el, values) {
  el.innerHTML = values.map((v) => `<span class="bar" style="height:${v}%"></span>`).join("");
}

function bindWizardFlow() {
  dom.nextStep.addEventListener("click", () => {
    if (state.bookingStep < 4) {
      updateWizard(state.bookingStep + 1);
      return;
    }
    finalizePayment();
  });

  dom.prevStep.addEventListener("click", () => updateWizard(state.bookingStep - 1));
}

function bindGlobalEvents() {
  dom.priceRange.addEventListener("input", () => {
    dom.priceValue.textContent = dom.priceRange.value;
    renderVehicles();
  });
  dom.typeFilter.addEventListener("change", renderVehicles);
  dom.availabilityFilter.addEventListener("change", renderVehicles);
  dom.intentInput.addEventListener("input", renderVehicles);

  dom.clearFilters.addEventListener("click", () => {
    dom.priceRange.value = 220;
    dom.priceValue.textContent = "220";
    dom.typeFilter.value = "all";
    dom.availabilityFilter.value = "all";
    dom.intentInput.value = "";
    renderVehicles();
  });

  dom.clearCompare.addEventListener("click", () => {
    state.compare = [];
    renderCompare();
  });

  dom.bookingVehicle.addEventListener("change", () => {
    state.selectedVehicle = Number(dom.bookingVehicle.value);
    updateVehicleAvailability();
    updatePricing();
  });

  dom.pickupSelect.addEventListener("change", () => {
    state.pickup = dom.pickupSelect.value;
    renderMap();
    updateDistanceAndNearest();
    updatePricing();
  });

  dom.dropSelect.addEventListener("change", () => {
    state.drop = dom.dropSelect.value;
    renderMap();
    updateDistanceAndNearest();
    updatePricing();
  });

  dom.startTime.addEventListener("change", updatePricing);
  dom.endTime.addEventListener("change", updatePricing);

  dom.applyCoupon.addEventListener("click", () => {
    const code = dom.couponInput.value.trim().toUpperCase();
    state.discount = coupons[code] || 0;
    dom.applyCoupon.textContent = state.discount ? "Applied" : "Invalid";
    setTimeout(() => {
      dom.applyCoupon.textContent = "Apply";
    }, 900);
    updatePricing();
  });

  dom.confirmBooking.addEventListener("click", () => {
    const selected = vehicles.find((v) => v.id === Number(dom.bookingVehicle.value));
    if (!selected) return;
    const stamp = new Date().toLocaleString();
    state.activeBookings.unshift(`${selected.name} - ${stamp}`);
    state.activeBookings = state.activeBookings.slice(0, 5);
    state.history.unshift(`${selected.name} - ${stamp}, Confirmed`);
    state.history = state.history.slice(0, 6);
    state.moneySpent += Math.round(Number(dom.totalCost.textContent.replace(/[^0-9]/g, "")) || 0);
    state.distanceKm += Math.round(Math.random() * 30 + 5);

    updateLoyalty(24);
    state.bookingsUntilUnlock = Math.max(0, state.bookingsUntilUnlock - 1);
    dom.bookingProgress.style.width = `${Math.max(10, (2 - state.bookingsUntilUnlock) * 50)}%`;
    renderDashboard();
    updateWizard(4);
    location.href = "#booking";
    pushNotification("Booking saved. Finish payment in step 4.");
  });

  dom.startRideTimer.addEventListener("click", () => {
    startRideTimer();
    pushNotification("Active ride timer started.");
  });

  dom.rebookBtn.addEventListener("click", () => {
    const recent = state.history[0];
    const vehicle = vehicles.find((v) => recent && recent.includes(v.name)) || vehicles[0];
    state.selectedVehicle = vehicle.id;
    dom.bookingVehicle.value = String(vehicle.id);
    updateWizard(1);
    updatePricing();
    location.href = "#booking";
    pushNotification(`Rebook one-click for ${vehicle.name}.`);
  });

  document.addEventListener("pointerdown", (e) => {
    if (!e.target.classList.contains("ripple")) return;
    const rect = e.target.getBoundingClientRect();
    e.target.style.setProperty("--x", `${e.clientX - rect.left}px`);
    e.target.style.setProperty("--y", `${e.clientY - rect.top}px`);
  });

  window.addEventListener("scroll", () => {
    const y = window.scrollY;
    document.querySelector(".hero-video").style.transform = `translateY(${Math.min(40, y * 0.08)}px)`;
    dom.scrollCar.style.transform = `translateX(${-Math.min(500, y * 0.5)}px)`;
  });
}

function bindTiltEffects() {
  document.querySelectorAll(".vehicle-card").forEach((card) => {
    card.addEventListener("pointermove", (e) => {
      const r = card.getBoundingClientRect();
      const rx = ((e.clientY - r.top) / r.height - 0.5) * -6;
      const ry = ((e.clientX - r.left) / r.width - 0.5) * 6;
      card.style.transform = `perspective(600px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
    });
    card.addEventListener("pointerleave", () => {
      card.style.transform = "perspective(600px) rotateX(0deg) rotateY(0deg)";
    });
  });
}

function revealOnScroll() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("on");
        io.unobserve(entry.target);
      });
    },
    { threshold: 0.12 }
  );
  document.querySelectorAll(".reveal").forEach((el) => io.observe(el));
}

function initDefaults() {
  dom.priceValue.textContent = dom.priceRange.value;

  const now = new Date();
  now.setHours(now.getHours() + 1);
  const later = new Date(now);
  later.setHours(now.getHours() + 6);
  dom.startTime.value = toInputDate(now);
  dom.endTime.value = toInputDate(later);

  populateLocationSelects();
  renderMap();
  updateDistanceAndNearest();
  renderHeatmap();
  buildCalendar();
  renderVehicles();
  renderCompare();
  renderDashboard();
  renderBars(dom.demandGraph, [35, 42, 39, 47, 68, 85, 61]);
  setupExploreMode();
  setupPersonalization();
  setupSocialProof();
  setupGamification();
  setupStories();
  setupRatings();
  setupSurprises();
  updateLoyalty(0);
  updateWizard(1);
  updatePricing();

  setTimeout(() => {
    dom.loader.classList.add("hidden");
    revealOnScroll();
  }, 850);
}

function boot() {
  setupIntro();
  bindGlobalEvents();
  bindWizardFlow();
  bindVerification();
  bindPayment();
  bindTracking();
  bindViewer();
  bindChatbot();
  bindAuth();
  bindThemeAndMode();
  bindVoiceSearch();
  bindNotifications();
  initDefaults();
}

boot();
