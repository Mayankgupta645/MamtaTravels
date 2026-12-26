const destinations = [
  {
    id: "japan",
    name: "Japan",
    headline: "Japan, <em>in bloom.</em>",
    description: "Find your way from the quiet of Kyoto to the bright pulse of Tokyo.",
    caption: "Spring light over Japan",
    eyebrow: "A slower kind of wonder · Asia",
    video: "./assets/japan/hero.mp4",
    image: "./assets/japan/cover.jpeg",
    packageId: "japan-spring",
  },
  {
    id: "thailand",
    name: "Thailand",
    headline: "Thailand, <em>your way.</em>",
    description: "Island mornings, city nights, and the freedom to find your own rhythm.",
    caption: "Warm water, longer days",
    eyebrow: "A little sun goes a long way · Asia",
    video: "./assets/thailand/hero.mp4",
    image: "./assets/thailand/cover.jpeg",
    packageId: "thailand-pattaya",
  },
  {
    id: "bali",
    name: "Bali",
    headline: "Bali, <em>slowly.</em>",
    description: "A little beach, a little green, and a private pool villa in the hills.",
    caption: "Let the island set the pace",
    eyebrow: "Find your own kind of stillness · Indonesia",
    video: "./assets/bali/hero.mp4",
    image: "./assets/bali/cover.jpeg",
    packageId: "bali-kuta-ubud",
  },
  {
    id: "singapore",
    name: "Singapore",
    headline: "Singapore, <em>after dark.</em>",
    description: "A garden city, a little time at sea, and a skyline that never stands still.",
    caption: "City lights meet open water",
    eyebrow: "A city break, with a twist · Singapore",
    video: "./assets/singapore/hero.mp4",
    image: "./assets/singapore/cover.jpeg",
    packageId: "singapore-cruise",
  },
  {
    id: "sri-lanka",
    name: "Sri Lanka",
    headline: "Sri Lanka, <em>unhurried.</em>",
    description: "Hill-country mornings, ocean air, and the many shades in between.",
    caption: "From tea country to the coast",
    eyebrow: "A thousand shades of wonder · Sri Lanka",
    video: "./assets/sri-lanka/hero.mp4",
    image: "./assets/sri-lanka/cover.jpeg",
    packageId: "sri-lanka-getaway",
  },
];

const packages = [
  {
    id: "thailand-pattaya",
    destination: "thailand",
    country: "Thailand",
    cities: "Pattaya + Bangkok",
    title: "4 nights · Pattaya & Bangkok",
    duration: "4 nights / 5 days",
    dateRange: "Jan – Jun 2027",
    departureCity: "Delhi",
    departure: "Ex-Delhi · more cities available",
    price: 42000,
    priceLabel: "₹42,000",
    airline: "Air India · nonstop Delhi–Bangkok",
    flightDetails: "Air India AI-2355 outbound · AI-2335 return",
    hotels: [
      ["Pattaya · 2 nights", "Journeyhub Pattaya Central · 4-star · Deluxe Room"],
      ["Bangkok · 2 nights", "Best Western Sukhumvit 20 · 4-star · Superior Room"],
    ],
    meals: "Daily breakfast",
    inclusions: ["Return Air India flights from Delhi", "2 nights in Pattaya + 2 nights in Bangkok", "Daily breakfast", "Free eSIM and travel insurance"],
    extras: "Trusted Combo includes flights and hotels; airport/inter-hotel transfers and sightseeing are not included. Other Trusted plans have different inclusions and rates.",
    highlights: ["4-star stays", "Breakfast included", "Small-group package"],
    plan: "Trusted Combo · starting rate shown",
    image: "./assets/thailand/cover.jpeg",
    months: ["2027-01", "2027-02", "2027-03", "2027-04", "2027-05", "2027-06"],
  },
  {
    id: "thailand-pattaya-mumbai",
    destination: "thailand",
    country: "Thailand",
    cities: "Pattaya + Bangkok",
    title: "4 nights · Pattaya & Bangkok",
    duration: "4 nights / 5 days",
    dateRange: "Jan – Mar 2027",
    departureCity: "Mumbai",
    departure: "Ex-Mumbai · VietJet",
    price: 36000,
    priceLabel: "₹36,000",
    airline: "VietJet · nonstop Mumbai–Bangkok",
    flightDetails: "VietJet VZ-761 Mumbai–Bangkok · VZ-760 Bangkok–Mumbai",
    hotels: [
      ["Pattaya · 2 nights", "Journeyhub Pattaya Central · 4-star · Classic Room"],
      ["Bangkok · 2 nights", "Away Bangkok Riverside · 4-star · Chill Room"],
    ],
    meals: "Daily breakfast",
    inclusions: ["Return nonstop VietJet flights from Mumbai", "2 nights in Pattaya + 2 nights in Bangkok", "Daily breakfast", "Free eSIM and travel insurance"],
    extras: "Trusted Combo includes flights and hotels; airport/inter-hotel transfers and sightseeing are not included. Other Trusted plans have different inclusions and rates.",
    highlights: ["4-star stays", "Breakfast included", "Small-group package"],
    plan: "Trusted Combo · Ex-Mumbai",
    image: "./assets/thailand/cover.jpeg",
    months: ["2027-01", "2027-02", "2027-03"],
  },
  {
    id: "japan-spring",
    destination: "japan",
    country: "Japan",
    cities: "Osaka + Tokyo",
    title: "7 nights · Cherry Blossom Japan",
    duration: "7 nights / 8 days",
    dateRange: "Mar – Apr 2027",
    departureCity: "Delhi",
    departure: "Ex-Delhi · more cities available",
    price: 225000,
    priceLabel: "₹2,25,000",
    airline: "Air India · nonstop Delhi–Osaka",
    flightDetails: "Air India AI 360 Delhi–Osaka · AI 357 Tokyo–Delhi",
    hotels: [
      ["Osaka · 4 nights", "RIHGA Royal Hotel Osaka · 4-star · Cosy Room"],
      ["Tokyo · 3 nights", "Mercure Tokyo Haneda · 4-star · Superior Room"],
    ],
    meals: "All meals included",
    inclusions: ["Round-trip nonstop Air India flights from Delhi", "4 nights Osaka + 3 nights Tokyo", "All meals, including 5 Indian lunches and 7 Indian dinners", "Osaka–Tokyo Shinkansen bullet train", "Airport and railway transfers, sightseeing and listed entry tickets"],
    extras: "Visa fees, travel insurance and personal expenses are not included. Rates vary by departure date; the displayed starting rate is for the listed Ex-Delhi plan.",
    highlights: ["4-star stays", "Bullet train included", "Guided sightseeing"],
    plan: "7N Japan · Ex-DEL",
    image: "./assets/japan/cover.jpeg",
    months: ["2027-03", "2027-04"],
  },
  {
    id: "japan-spring-bengaluru",
    destination: "japan",
    country: "Japan",
    cities: "Osaka + Tokyo",
    title: "7 nights · Cherry Blossom Japan",
    duration: "7 nights / 8 days",
    dateRange: "Mar – Apr 2027",
    departureCity: "Bengaluru",
    departure: "Ex-Bengaluru · Air India via Delhi",
    price: 240000,
    priceLabel: "₹2,40,000",
    airline: "Air India · Bengaluru–Delhi–Osaka",
    flightDetails: "Air India via Delhi · Bengaluru to Osaka / Tokyo to Bengaluru",
    hotels: [
      ["Osaka · 4 nights", "RIHGA Royal Hotel Osaka · 4-star · Cosy Room"],
      ["Tokyo · 3 nights", "Mercure Tokyo Haneda · 4-star · Superior Room"],
    ],
    meals: "All meals included",
    inclusions: ["Round-trip Air India flights from Bengaluru via Delhi", "4 nights Osaka + 3 nights Tokyo", "All meals, including 5 Indian lunches and 7 Indian dinners", "Osaka–Tokyo Shinkansen bullet train", "Airport and railway transfers, sightseeing and listed entry tickets"],
    extras: "The Bengaluru route connects via Delhi and has its own departure-specific fare. Visa fees, travel insurance and personal expenses are not included. Dates and final availability are reconfirmed when you enquire.",
    highlights: ["4-star stays", "Bullet train included", "Guided sightseeing"],
    plan: "7N Japan · Ex-BLR",
    image: "./assets/japan/cover.jpeg",
    months: ["2027-03", "2027-04"],
  },
  {
    id: "bali-kuta-ubud",
    destination: "bali",
    country: "Bali",
    cities: "Kuta + Ubud",
    title: "6 nights · Kuta & Ubud",
    duration: "6 nights / 7 days",
    dateRange: "Jan – Mar 2027",
    departureCity: "Delhi",
    departure: "Ex-Delhi · more cities available",
    price: 59000,
    priceLabel: "₹59,000",
    airline: "Malaysia Airlines · via Kuala Lumpur",
    flightDetails: "Malaysia Airlines Delhi–Kuala Lumpur–Bali return",
    hotels: [
      ["Kuta · 4 nights", "Bliss Surfer, Kuta · 4-star · Deluxe Room"],
      ["Ubud · 2 nights", "Alam Puisi, Ubud · 4-star · One Bedroom Pool Villa"],
    ],
    meals: "Daily breakfast",
    inclusions: ["Return flights from Delhi to Bali", "4 nights in Kuta + 2 nights in Ubud", "Daily breakfast", "Free eSIM and travel insurance"],
    extras: "Trusted Combo includes flights and hotels; transfers and sightseeing are not included. Bali visa fees are extra. Other Trusted plans include additional experiences and have different rates.",
    highlights: ["Kuta + Ubud stay", "Pool villa in Ubud", "Breakfast included"],
    plan: "Trusted Combo · starting rate shown",
    image: "./assets/bali/cover.jpeg",
    months: ["2027-01", "2027-02", "2027-03"],
  },
  {
    id: "singapore-cruise",
    destination: "singapore",
    country: "Singapore",
    cities: "Singapore + Genting Dream Cruise",
    title: "5 nights · Singapore with cruise",
    duration: "5 nights / 6 days",
    dateRange: "Jan – Apr 2027",
    departureCity: "Delhi",
    departure: "Ex-Delhi · more cities available",
    price: 78000,
    priceLabel: "₹78,000",
    airline: "Air India · nonstop Delhi–Singapore",
    flightDetails: "Air India AI-2118 Delhi–Singapore · AI-2383 Singapore–Delhi",
    hotels: [
      ["Singapore · 3 nights", "Village Hotel Albert Court · 4-star · Superior Room"],
      ["At sea · 2 nights", "Genting Dream Cruise · Interior Cabin"],
    ],
    meals: "All cruise meals; hotel meals depend on plan",
    inclusions: ["Return economy Air India flights from Delhi", "3 nights at Village Hotel Albert Court", "2 nights aboard Genting Dream Cruise", "All meals while onboard the cruise"],
    extras: "The displayed rate is a starting fare and varies by sailing date. In the Trusted Combo, hotel breakfast, transfers and sightseeing are not included; cruise gratuity and fuel surcharge are payable separately.",
    highlights: ["4-star city stay", "Two nights on a cruise", "Cruise meals included"],
    plan: "Trusted Combo · starting rate shown",
    image: "./assets/singapore/cover.jpeg",
    months: ["2027-01", "2027-02", "2027-03", "2027-04"],
  },
  {
    id: "sri-lanka-getaway",
    destination: "sri-lanka",
    country: "Sri Lanka",
    cities: "Colombo + Kandy + Nuwara Eliya + Bentota",
    title: "6 nights · Sri Lanka getaway",
    duration: "6 nights / 7 days",
    dateRange: "Feb – Mar 2027",
    departureCity: "Delhi",
    departure: "Ex-Delhi · more cities available",
    price: 68000,
    priceLabel: "₹68,000",
    airline: "Air India · Delhi–Colombo return",
    flightDetails: "Air India AI 283 Delhi–Colombo · AI 278 Colombo–Delhi",
    hotels: [
      ["Colombo · 1 night", "Mirage Hotel Colombo · 4-star · Deluxe Room"],
      ["Kandy · 2 nights", "Royal Kandyan Hotel · 4-star · Deluxe Room"],
      ["Nuwara Eliya · 1 night", "Mirage Kings Cottages · 4-star · Deluxe Room"],
      ["Bentota · 2 nights", "Tangerine Beach Hotel · 4-star · Deluxe Room"],
    ],
    meals: "Daily breakfast",
    inclusions: ["Round-trip Air India flights from Delhi", "6 hotel nights across four destinations", "Daily breakfast", "Airport and mini-coach transfers", "English-speaking national guide and listed highway tolls"],
    extras: "Many attraction entry tickets, lunches, dinners and water sports are optional or excluded. Price shown is per person for a listed departure; availability is reconfirmed at enquiry.",
    highlights: ["Four destinations", "4-star hotels", "Guide + transfers included"],
    plan: "6N Sri Lanka Getaway · Ex-DEL",
    image: "./assets/sri-lanka/cover.jpeg",
    months: ["2027-02", "2027-03"],
  },
];

const video = document.querySelector("#hero-video");
const heroPoster = document.querySelector("#hero-poster");
const heroTitle = document.querySelector("#hero-title");
const heroDescription = document.querySelector("#hero-description");
const heroEyebrow = document.querySelector("#hero-eyebrow");
const slideCaption = document.querySelector("#slide-caption");
const slideDots = document.querySelector("#slide-dots");
const videoStatus = document.querySelector("#video-status");
const packageGrid = document.querySelector("#package-grid");
const activeFilter = { destination: "", origin: "", month: "", travellers: "2", text: "" };
let activeSlide = 0;
let currentEnquiry = packages[0];
let videoPaused = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function updateSlide(index) {
  activeSlide = (index + destinations.length) % destinations.length;
  const destination = destinations[activeSlide];
  heroPoster.src = destination.image;
  heroPoster.alt = "";
  heroTitle.innerHTML = destination.headline;
  heroDescription.textContent = destination.description;
  heroEyebrow.textContent = destination.eyebrow;
  slideCaption.textContent = destination.caption;
  document.querySelector("#slide-current").textContent = String(activeSlide + 1).padStart(2, "0");
  document.querySelector("#hero-details").dataset.package = destination.packageId;
  video.classList.remove("is-visible");
  video.pause();
  video.src = destination.video;
  video.load();
  if (!videoPaused) {
    video.play().then(() => {
      video.classList.add("is-visible");
      videoStatus.textContent = "";
    }).catch(() => {
      videoPaused = true;
      syncVideoControls();
      videoStatus.textContent = `Still image preview for ${destination.name}; video playback is unavailable.`;
    });
  }
  slideDots.querySelectorAll(".slide-dot").forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === activeSlide);
    dot.setAttribute("aria-current", dotIndex === activeSlide ? "true" : "false");
  });
}

function syncVideoControls() {
  const button = document.querySelector("#video-toggle");
  document.querySelector("#video-toggle-icon").textContent = videoPaused ? "▶" : "Ⅱ";
  button.setAttribute("aria-label", videoPaused ? "Play destination video" : "Pause destination video");
  button.title = videoPaused ? "Play video" : "Pause video";
}

function renderSlideDots() {
  slideDots.innerHTML = destinations.map((destination, index) =>
    `<button class="slide-dot${index === activeSlide ? " is-active" : ""}" type="button" data-slide="${index}" aria-label="Show ${destination.name}" aria-current="${index === activeSlide}"></button>`
  ).join("");
}

function packageCard(item) {
  return `
    <article class="package-card">
      <div class="card-photo-wrap">
        <img class="card-photo" src="${item.image}" alt="${item.country} — ${item.cities}" loading="lazy" />
        <span class="card-label">${item.plan}</span>
      </div>
      <div class="card-body">
        <p class="card-destination">${item.country} <span aria-hidden="true">·</span> ${item.dateRange}</p>
        <h3 class="card-title">${item.title}</h3>
        <p class="card-route">${item.cities}</p>
        <div class="card-facts">
          <span><b class="fact-icon" aria-hidden="true">◷</b>${item.duration}</span>
          <span><b class="fact-icon" aria-hidden="true">✈</b>${item.airline.split(" · ")[0]}</span>
          <span><b class="fact-icon" aria-hidden="true">⌂</b>${item.hotels.length} included stays</span>
        </div>
        <p class="card-hotel">Stay highlights: <strong>${item.hotels.map((stay) => stay[1].split(" · ")[0]).join(" & ")}</strong></p>
        <div class="card-price-row">
          <div><span class="price-caption">Starting from</span><span class="card-price">${item.priceLabel}</span><span class="price-per">per person · ${item.departure}</span></div>
          <div class="card-buttons">
            <button class="small-button" type="button" data-details="${item.id}">Details</button>
            <button class="small-button primary" type="button" data-enquire="${item.id}">Enquire</button>
          </div>
        </div>
      </div>
    </article>
  `;
}

function renderPackages() {
  const query = activeFilter.text.trim().toLocaleLowerCase();
  const shown = packages.filter((item) => {
    const matchesDestination = !activeFilter.destination || item.destination === activeFilter.destination;
    const matchesOrigin = !activeFilter.origin || item.departureCity === activeFilter.origin;
    const matchesMonth = !activeFilter.month || item.months.includes(activeFilter.month);
    const searchable = `${item.country} ${item.cities} ${item.title} ${item.airline} ${item.hotels.flat().join(" ")}`.toLocaleLowerCase();
    return matchesDestination && matchesOrigin && matchesMonth && (!query || searchable.includes(query));
  });
  packageGrid.innerHTML = shown.map(packageCard).join("");
  document.querySelector("#results-count").textContent = `${String(shown.length).padStart(2, "0")} ${shown.length === 1 ? "journey" : "journeys"}`;
  document.querySelector("#no-results").hidden = shown.length > 0;
}

function showDetails(packageId) {
  const item = packages.find((entry) => entry.id === packageId);
  if (!item) return;
  const dialog = document.querySelector("#detail-dialog");
  const stays = item.hotels.map(([location, hotel]) =>
    `<div class="stay-item"><strong>${location}</strong><span>${hotel}</span></div>`
  ).join("");
  const inclusions = item.inclusions.map((inclusion) => `<li>${inclusion}</li>`).join("");
  document.querySelector("#detail-content").innerHTML = `
    <div class="detail-hero" style="background-image:url('${item.image}')">
      <p class="eyebrow">${item.country} · ${item.plan}</p>
      <h2 id="detail-title">${item.title}</h2>
      <p>${item.cities} · ${item.duration}</p>
    </div>
    <div class="detail-main">
      <div class="detail-pricebar">
        <div><span class="price-caption">Starting from</span><strong>${item.priceLabel}</strong> <span class="price-per">per person</span></div>
        <button class="button button-dark" type="button" data-enquire="${item.id}">Ask about this trip ↗</button>
      </div>
      <section class="detail-section">
        <h3>Flights</h3>
        <div class="detail-flight"><span class="detail-chip">${item.airline}</span><span class="detail-chip">${item.flightDetails}</span><span class="detail-chip">${item.departure}</span></div>
      </section>
      <section class="detail-section">
        <h3>Where you’ll stay</h3>
        <div class="stay-grid">${stays}</div>
        <p class="detail-note">Meal plan: ${item.meals}. Hotel names, categories and room types reflect the listed package plan and are subject to reconfirmation.</p>
      </section>
      <section class="detail-section">
        <h3>Included in this package</h3>
        <ul class="inclusion-grid">${inclusions}</ul>
      </section>
      <section class="detail-section">
        <h3>Before you enquire</h3>
        <p class="detail-note">${item.extras} Dates and final availability are confirmed by the travel team. The displayed price is a customer-facing package rate; no seller margin or earnings estimate is shown.</p>
      </section>
      <div class="detail-actions">
        <button class="button button-light" type="button" data-close="detail-dialog">Back to journeys</button>
        <button class="button button-dark" type="button" data-enquire="${item.id}">Enquire about this trip ↗</button>
      </div>
    </div>
  `;
  dialog.showModal();
}

function openEnquiry(packageId) {
  const item = packages.find((entry) => entry.id === packageId) || packages[0];
  currentEnquiry = item;
  document.querySelector("#enquiry-summary").innerHTML = `
    <div><strong>${item.title}</strong><span>${item.country} · ${item.departureCity} departure · ${activeFilter.travellers} ${activeFilter.travellers === "1" ? "traveller" : "travellers"}${activeFilter.month ? ` · ${activeFilter.month}` : ""}</span></div>
    <b>${item.priceLabel}<small class="price-per"> / person</small></b>
  `;
  const form = document.querySelector("#enquiry-form");
  form.reset();
  document.querySelector("#form-status").textContent = "";
  const fallback = document.querySelector("#whatsapp-fallback");
  fallback.hidden = true;
  document.querySelector("#enquiry-dialog").showModal();
}

function destinationFilter(value) {
  activeFilter.destination = value;
  document.querySelector("#search-destination").value = value;
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.filter === value);
  });
  renderPackages();
}

renderSlideDots();
document.querySelector("#slide-total").textContent = String(destinations.length).padStart(2, "0");
document.querySelector("#year").textContent = new Date().getFullYear();
renderPackages();
syncVideoControls();
updateSlide(0);

video.addEventListener("ended", () => {
  if (!videoPaused) updateSlide(activeSlide + 1);
});
video.addEventListener("error", () => {
  videoPaused = true;
  syncVideoControls();
  video.classList.remove("is-visible");
  videoStatus.textContent = `Still image preview for ${destinations[activeSlide].name}; video could not be loaded.`;
});
document.querySelector("#slide-previous").addEventListener("click", () => updateSlide(activeSlide - 1));
document.querySelector("#slide-next").addEventListener("click", () => updateSlide(activeSlide + 1));
slideDots.addEventListener("click", (event) => {
  const button = event.target.closest("[data-slide]");
  if (button) updateSlide(Number(button.dataset.slide));
});
document.querySelector("#video-toggle").addEventListener("click", (event) => {
  videoPaused = !videoPaused;
  if (videoPaused) {
    video.pause();
    videoStatus.textContent = "Destination video paused.";
  } else {
    video.play().then(() => {
      video.classList.add("is-visible");
      videoStatus.textContent = "";
    }).catch(() => {
      videoPaused = true;
      syncVideoControls();
      videoStatus.textContent = "Video playback is unavailable; the destination still image remains visible.";
    });
  }
  syncVideoControls();
});
document.querySelector("#hero-details").addEventListener("click", (event) => showDetails(event.currentTarget.dataset.package));

document.querySelector("#package-grid").addEventListener("click", (event) => {
  const detailsButton = event.target.closest("[data-details]");
  const enquiryButton = event.target.closest("[data-enquire]");
  if (detailsButton) showDetails(detailsButton.dataset.details);
  if (enquiryButton) openEnquiry(enquiryButton.dataset.enquire);
});
document.querySelector("#detail-content").addEventListener("click", (event) => {
  const enquiryButton = event.target.closest("[data-enquire]");
  if (enquiryButton) openEnquiry(enquiryButton.dataset.enquire);
});
document.addEventListener("click", (event) => {
  const closeButton = event.target.closest("[data-close]");
  if (closeButton) document.querySelector(`#${closeButton.dataset.close}`).close();
});
document.querySelectorAll("dialog").forEach((dialog) => {
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
});

document.querySelector("#destination-filters").addEventListener("click", (event) => {
  const pill = event.target.closest("[data-filter]");
  if (pill) destinationFilter(pill.dataset.filter);
});
document.querySelector("#package-search").addEventListener("submit", (event) => {
  event.preventDefault();
  activeFilter.destination = document.querySelector("#search-destination").value;
  activeFilter.origin = document.querySelector("#search-origin").value;
  activeFilter.month = document.querySelector("#search-date").value;
  activeFilter.travellers = document.querySelector("#search-travellers").value;
  destinationFilter(activeFilter.destination);
  activeFilter.origin = document.querySelector("#search-origin").value;
  activeFilter.month = document.querySelector("#search-date").value;
  renderPackages();
  document.querySelector("#results-count").scrollIntoView({ behavior: "smooth", block: "center" });
});
document.querySelector("#search-destination").addEventListener("change", (event) => destinationFilter(event.target.value));
document.querySelector("#search-origin").addEventListener("change", (event) => {
  activeFilter.origin = event.target.value;
  renderPackages();
});
document.querySelector("#search-date").addEventListener("change", (event) => {
  activeFilter.month = event.target.value;
  renderPackages();
});
document.querySelector("#package-keyword").addEventListener("input", (event) => {
  activeFilter.text = event.target.value;
  renderPackages();
});
document.querySelector("#search-travellers").addEventListener("change", (event) => {
  activeFilter.travellers = event.target.value;
});

document.querySelector("#enquiry-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const formData = new FormData(event.currentTarget);
  const message = [
    "Mamta International Travels — package enquiry",
    `Package: ${currentEnquiry.title} (${currentEnquiry.country})`,
    `Starting package rate: ${currentEnquiry.priceLabel} per person`,
    `Departure city: ${currentEnquiry.departureCity}`,
    `Travel month: ${activeFilter.month || "Please suggest available dates"}`,
    `Travellers: ${activeFilter.travellers}`,
    `Agent name: ${formData.get("agent")}`,
    `Agency: ${formData.get("agency")}`,
    `Mobile: ${formData.get("mobile")}`,
    `Email: ${formData.get("email")}`,
    `Special requests: ${formData.get("requests") || "None"}`,
  ].join("\n");
  const whatsappUrl = `https://wa.me/918979741166?text=${encodeURIComponent(message)}`;
  const fallback = document.querySelector("#whatsapp-fallback");
  fallback.href = whatsappUrl;
  fallback.hidden = false;
  document.querySelector("#form-status").textContent = "Your enquiry is ready. WhatsApp will open so you can review and send it.";
  window.open(whatsappUrl, "_blank", "noopener,noreferrer");
});

const menuToggle = document.querySelector(".menu-toggle");
menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  menuToggle.setAttribute("aria-label", isExpanded ? "Open menu" : "Close menu");
  menuToggle.querySelector(".sr-only").textContent = isExpanded ? "Open menu" : "Close menu";
  document.querySelector("#main-nav").classList.toggle("is-open", !isExpanded);
});
document.querySelectorAll("#main-nav a").forEach((link) => {
  link.addEventListener("click", () => {
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open menu");
    menuToggle.querySelector(".sr-only").textContent = "Open menu";
    document.querySelector("#main-nav").classList.remove("is-open");
  });
});
