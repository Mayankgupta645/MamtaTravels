const { destinations, packages } = window.MAMTA_TRAVEL_DATA;
const video = document.querySelector("#hero-video");
const heroPoster = document.querySelector("#hero-poster");
const heroTitle = document.querySelector("#hero-title");
const heroDescription = document.querySelector("#hero-description");
const heroEyebrow = document.querySelector("#hero-eyebrow");
const slideDots = document.querySelector("#slide-dots");
const packageGrid = document.querySelector("#package-grid");
const isLocalPreview = ["localhost", "127.0.0.1"].includes(window.location.hostname)
  && new URLSearchParams(window.location.search).get("vscode-livepreview") === "true";
const previewSeatsLeft = [24, 18, 31, 15, 28, 21, 34];
const activeFilter = { destination: "", origin: "", month: "", text: "" };
let activeSlide = 0;
let motionReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

function openPackage(packageId) {
  const selected = packages.find((item) => item.id === packageId);
  if (!selected) return;
  window.location.href = packageUrl(selected.id);
}

function packageUrl(packageId) {
  const params = new URLSearchParams({ package: packageId });
  const travellers = document.querySelector("#search-travellers").value;
  const month = document.querySelector("#search-date").value;
  if (travellers) params.set("travellers", travellers);
  if (month) params.set("month", month);
  return `./package.html#${params.toString()}`;
}

function updateSlide(index) {
  activeSlide = (index + destinations.length) % destinations.length;
  const destination = destinations[activeSlide];
  heroPoster.src = destination.image;
  if (heroTitle) heroTitle.innerHTML = destination.headline;
  if (heroDescription) heroDescription.textContent = destination.description;
  if (heroEyebrow) heroEyebrow.textContent = destination.eyebrow;
  const heroDetails = document.querySelector("#hero-details");
  if (heroDetails) heroDetails.dataset.package = destination.packageId;
  video.classList.remove("is-visible");
  video.pause();
  video.src = destination.video;
  video.load();

  if (!motionReduced) {
    video.play().then(() => video.classList.add("is-visible")).catch(() => {
      motionReduced = true;
      videoStatus.textContent = `Still image preview for ${destination.name}; video playback is unavailable.`;
    });
  }

  slideDots.querySelectorAll(".slide-dot").forEach((dot, dotIndex) => {
    dot.classList.toggle("is-active", dotIndex === activeSlide);
    dot.setAttribute("aria-current", dotIndex === activeSlide ? "true" : "false");
  });
}

function renderSlideDots() {
  slideDots.innerHTML = destinations.map((destination, index) =>
    `<button class="slide-dot${index === activeSlide ? " is-active" : ""}" type="button" data-slide="${index}" aria-label="Show ${destination.name}" aria-current="${index === activeSlide}"></button>`
  ).join("");
}

function packageCard(item) {
  const detailsUrl = packageUrl(item.id);
  const seatsLeft = previewSeatsLeft[packages.indexOf(item) % previewSeatsLeft.length];
  const availabilityPreview = isLocalPreview ? `
        <div class="seat-availability-preview" aria-label="Seat availability preview">
          <div class="seat-availability-summary">
            <span class="seats-left"><span class="seats-left-dot" aria-hidden="true"></span>${seatsLeft} seats left</span>
            <span class="seats-total">50 total</span>
          </div>
          <div class="seats-progress" role="progressbar" aria-label="Seats left" aria-valuemin="0" aria-valuemax="50" aria-valuenow="${seatsLeft}">
            <span style="width:${seatsLeft * 2}%"></span>
          </div>
        </div>
  ` : "";
  return `
    <article class="package-card">
      <a class="card-photo-wrap" href="${detailsUrl}" aria-label="View ${item.title}">
        <img class="card-photo" src="${item.image}" alt="${item.country} — ${item.cities}" loading="lazy" />
        <span class="card-label">${item.plan}</span>
      </a>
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
        ${availabilityPreview}
        <div class="card-price-row">
          <div><span class="price-caption">Starting from</span><span class="card-price">${item.startingPriceLabel || item.priceLabel}</span><span class="price-per">per person · ${item.departure}</span></div>
          <a class="small-button primary" href="${detailsUrl}">View package <span aria-hidden="true">↗</span></a>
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
  document.querySelector("#results-count").textContent = `${String(shown.length).padStart(2, "0")} ${shown.length === 1 ? "package" : "packages"}`;
  document.querySelector("#no-results").hidden = shown.length > 0;
}

function destinationFilter(value) {
  activeFilter.destination = value;
  document.querySelector("#search-destination").value = value;
  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.classList.toggle("is-active", pill.dataset.filter === value);
  });
  renderPackages();
}

const videoStatus = document.querySelector("#video-status");
renderSlideDots();
document.querySelector("#year").textContent = new Date().getFullYear();
renderPackages();
updateSlide(0);

video.addEventListener("ended", () => updateSlide(activeSlide + 1));
video.addEventListener("error", () => {
  motionReduced = true;
  video.classList.remove("is-visible");
  videoStatus.textContent = `Still image preview for ${destinations[activeSlide].name}; video could not be loaded.`;
});
document.querySelector("#slide-previous").addEventListener("click", () => updateSlide(activeSlide - 1));
document.querySelector("#slide-next").addEventListener("click", () => updateSlide(activeSlide + 1));
slideDots.addEventListener("click", (event) => {
  const button = event.target.closest("[data-slide]");
  if (button) updateSlide(Number(button.dataset.slide));
});
const heroDetails = document.querySelector("#hero-details");
if (heroDetails) {
  heroDetails.addEventListener("click", (event) => {
    openPackage(event.currentTarget.dataset.package);
  });
}

document.querySelector("#destination-filters").addEventListener("click", (event) => {
  const pill = event.target.closest("[data-filter]");
  if (pill) destinationFilter(pill.dataset.filter);
});
document.querySelector("#package-search").addEventListener("submit", (event) => {
  event.preventDefault();
  activeFilter.destination = document.querySelector("#search-destination").value;
  activeFilter.origin = document.querySelector("#search-origin").value;
  activeFilter.month = document.querySelector("#search-date").value;
  destinationFilter(activeFilter.destination);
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
document.querySelector("#search-travellers").addEventListener("change", renderPackages);
document.querySelector("#package-keyword").addEventListener("input", (event) => {
  activeFilter.text = event.target.value;
  renderPackages();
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
