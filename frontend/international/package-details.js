const searchParams = new URLSearchParams(window.location.search);
const hashParams = new URLSearchParams(window.location.hash.slice(1));
for (const [key, value] of hashParams) {
  if (!searchParams.has(key)) searchParams.set(key, value);
}
const packageId = searchParams.get("package");
const travelPackage = window.MAMTA_TRAVEL_DATA.packages.find((item) => item.id === packageId);
const detailPage = document.querySelector("#trip-detail");
const notFound = document.querySelector("#package-not-found");
let selectedPlan = null;

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
}

function updateSelectedPlan(plan) {
  selectedPlan = plan;
  document.querySelectorAll(".trip-plan-option").forEach((option) => {
    const isSelected = option.dataset.planId === plan.id;
    option.classList.toggle("is-selected", isSelected);
    option.setAttribute("aria-pressed", String(isSelected));
    option.querySelector(".trip-plan-comparison").textContent = isSelected
      ? "Selected"
      : option.dataset.planId === travelPackage.selectedPlanId
        ? "Popular plan"
        : option.dataset.comparison;
  });
  document.querySelector("#trip-price").textContent = plan.priceLabel;
  document.querySelector("#trip-price-caption").textContent = "Selected plan";
  document.querySelector("#summary-plan").textContent = ` · ${plan.name}`;
  document.querySelector("#trip-plan-note").textContent = plan.id === travelPackage.selectedPlanId
    ? `Detailed flight, hotel, sightseeing, and itinerary information below is for ${plan.name}.`
    : `The detailed information below is for ${travelPackage.plans.find((item) => item.id === travelPackage.selectedPlanId).name}. Flight, hotel, and sightseeing details for ${plan.name} need to be confirmed for your departure.`;
}

if (!travelPackage) {
  notFound.hidden = false;
} else {
  detailPage.hidden = false;
  document.title = `${travelPackage.title} — Mamta International Travels`;
  document.querySelector("#trip-breadcrumb-name").textContent = travelPackage.title;
  document.querySelector("#trip-image").src = travelPackage.image;
  document.querySelector("#trip-image").alt = `${travelPackage.country} · ${travelPackage.cities}`;
  document.querySelector("#trip-kicker").textContent = `${travelPackage.country} · ${travelPackage.plan} · ${travelPackage.dateRange}`;
  document.querySelector("#trip-title").textContent = travelPackage.title;
  document.querySelector("#trip-route").textContent = `${travelPackage.cities} · ${travelPackage.duration}`;
  document.querySelector("#flight-details").innerHTML = travelPackage.flightSegments
    ? `${travelPackage.flightSegments.map((segment) => `
        <div class="trip-flight-segment">
          <span class="trip-info-label">${escapeHtml(segment.label)}</span>
          <strong>${escapeHtml(segment.airline)}</strong>
          <strong>${escapeHtml(segment.route)}</strong>
          <p>${escapeHtml(segment.schedule)}</p>
        </div>
      `).join("")}
      <div><span class="trip-info-label">DEPARTURE OPTIONS</span><strong>${escapeHtml(travelPackage.departure)}</strong></div>`
    : `
      <div><span class="trip-info-label">AIRLINE</span><strong>${escapeHtml(travelPackage.airline)}</strong></div>
      <div><span class="trip-info-label">FLIGHT ROUTE</span><strong>${escapeHtml(travelPackage.flightDetails)}</strong></div>
      <div><span class="trip-info-label">DEPARTURE</span><strong>${escapeHtml(travelPackage.departure)}</strong></div>
    `;
  const flightHighlights = document.querySelector("#flight-highlights");
  if (travelPackage.flightHighlights) {
    flightHighlights.hidden = false;
    flightHighlights.innerHTML = `<span class="trip-highlights-label">Why these flights?</span><ul class="trip-highlight-list">${travelPackage.flightHighlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }
  document.querySelector("#hotel-details").innerHTML = travelPackage.hotels.map(([nights, hotel]) => `
    <article class="trip-stay-card">
      <span class="trip-stay-nights">${escapeHtml(nights)}</span>
      <h3>${escapeHtml(hotel.split(" · ")[0])}</h3>
      <p>${escapeHtml(hotel.split(" · ").slice(1).join(" · "))}</p>
    </article>
  `).join("");
  document.querySelector("#meal-plan").textContent = travelPackage.meals;
  const hotelHighlights = document.querySelector("#hotel-highlights");
  if (travelPackage.hotelHighlights) {
    hotelHighlights.hidden = false;
    hotelHighlights.innerHTML = `<span class="trip-highlights-label">Why these hotels?</span><ul class="trip-highlight-list">${travelPackage.hotelHighlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
  }
  const sightseeingSection = document.querySelector("#sightseeing-section");
  if (travelPackage.sightseeing) {
    sightseeingSection.hidden = false;
    document.querySelector("#sightseeing-details").innerHTML = travelPackage.sightseeing.map((item) =>
      `<li>${escapeHtml(item)}</li>`
    ).join("");
    const sightseeingHighlights = document.querySelector("#sightseeing-highlights");
    if (travelPackage.sightseeingHighlights) {
      sightseeingHighlights.hidden = false;
      sightseeingHighlights.innerHTML = `<span class="trip-highlights-label">Why these experiences?</span><ul class="trip-highlight-list">${travelPackage.sightseeingHighlights.map((item) => `<li>${escapeHtml(item)}</li>`).join("")}</ul>`;
    }
    document.querySelectorAll(".trip-section .eyebrow").forEach((label, index) => {
      if (index >= 3) label.textContent = label.textContent.replace(/^0[3-6]/, (number) => `0${Number(number) + 1}`);
    });
  }
  if (travelPackage.plans) {
    const planSelector = document.querySelector("#trip-plan-selector");
    const planOptions = document.querySelector("#trip-plan-options");
    planSelector.hidden = false;
    planOptions.innerHTML = travelPackage.plans.map((plan) => `
      <button class="trip-plan-option" type="button" data-plan-id="${escapeHtml(plan.id)}" data-comparison="${escapeHtml(plan.comparison)}" aria-pressed="false">
        <span class="trip-plan-option-heading"><strong>${escapeHtml(plan.name)}</strong><strong>${escapeHtml(plan.priceLabel)}</strong></span>
        <span class="trip-plan-comparison">${escapeHtml(plan.comparison)}</span>
        <span class="trip-plan-description">${escapeHtml(plan.description)}</span>
      </button>
    `).join("");
    const initialPlan = travelPackage.plans.find((plan) => plan.id === searchParams.get("plan"))
      || travelPackage.plans.find((plan) => plan.id === travelPackage.selectedPlanId)
      || travelPackage.plans[0];
    updateSelectedPlan(initialPlan);
    planOptions.addEventListener("click", (event) => {
      const option = event.target.closest("[data-plan-id]");
      if (!option) return;
      const plan = travelPackage.plans.find((item) => item.id === option.dataset.planId);
      if (plan) updateSelectedPlan(plan);
    });
  }
  document.querySelector("#itinerary-details").innerHTML = travelPackage.itinerary.map((stop) =>
    `<li>${escapeHtml(stop)}</li>`
  ).join("");
  document.querySelector("#included-details").innerHTML = travelPackage.inclusions.map((item) =>
    `<li>${escapeHtml(item)}</li>`
  ).join("");
  document.querySelector("#excluded-details").innerHTML = travelPackage.exclusions.map((item) =>
    `<li>${escapeHtml(item)}</li>`
  ).join("");
  document.querySelector("#package-notes").textContent = travelPackage.notes;
  document.querySelector("#payment-terms").textContent = travelPackage.payment;
  document.querySelector("#cancellation-terms").textContent = travelPackage.cancellation;
  document.querySelector("#summary-title").textContent = travelPackage.title;
  document.querySelector("#summary-route").textContent = `${travelPackage.cities} · ${travelPackage.duration}`;
  document.querySelector("#trip-price").textContent = selectedPlan ? selectedPlan.priceLabel : travelPackage.priceLabel;
  if (selectedPlan) document.querySelector("#trip-price-caption").textContent = "Selected plan";
  document.querySelector("#summary-departure").textContent = travelPackage.departureCity;
  document.querySelector("#summary-plan").textContent = selectedPlan ? ` · ${selectedPlan.name}` : "";

  const form = document.querySelector("#customer-form");
  const monthInput = document.querySelector("#customer-month");
  const travellersInput = document.querySelector("#customer-travellers");
  const requestedTravellers = searchParams.get("travellers");
  const requestedMonth = searchParams.get("month");
  if ([...travellersInput.options].some((option) => option.value === requestedTravellers)) {
    travellersInput.value = requestedTravellers;
  }
  if (travelPackage.months.includes(requestedMonth)) monthInput.value = requestedMonth;
  monthInput.min = travelPackage.months[0];
  monthInput.max = travelPackage.months[travelPackage.months.length - 1];

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const values = new FormData(form);
    const message = [
      "Mamta International Travels — customer trip enquiry",
      `Package: ${travelPackage.title} (${travelPackage.country})`,
      ...(selectedPlan ? [`Selected plan: ${selectedPlan.name}`] : []),
      `Route: ${travelPackage.cities}`,
      `Package rate: ${selectedPlan ? selectedPlan.priceLabel : travelPackage.priceLabel} per person`,
      `Departure city: ${travelPackage.departureCity}`,
      `Travel month: ${values.get("travelMonth") || "Please suggest available dates"}`,
      `Travellers: ${values.get("travellers")}`,
      `Customer name: ${values.get("customerName")}`,
      `Customer mobile: ${values.get("customerMobile")}`,
      `Customer email: ${values.get("customerEmail")}`,
      `Special requests: ${values.get("requests") || "None"}`,
    ].join("\n");
    const whatsappUrl = `https://wa.me/918979741166?text=${encodeURIComponent(message)}`;
    const fallback = document.querySelector("#whatsapp-fallback");
    fallback.href = whatsappUrl;
    fallback.hidden = false;
    document.querySelector("#customer-form-status").textContent = "The customer's enquiry is ready. WhatsApp will open so you can review and send it.";
    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
  });
}

document.querySelector("#year").textContent = new Date().getFullYear();
