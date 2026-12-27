const searchParams = new URLSearchParams(window.location.search);
const hashParams = new URLSearchParams(window.location.hash.slice(1));
for (const [key, value] of hashParams) {
  if (!searchParams.has(key)) searchParams.set(key, value);
}
const packageId = searchParams.get("package");
const travelPackage = window.MAMTA_TRAVEL_DATA.packages.find((item) => item.id === packageId);
const detailPage = document.querySelector("#trip-detail");
const notFound = document.querySelector("#package-not-found");

function escapeHtml(value) {
  return String(value).replace(/[&<>"']/g, (character) => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  })[character]);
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
  document.querySelector("#flight-details").innerHTML = `
    <div><span class="trip-info-label">AIRLINE</span><strong>${escapeHtml(travelPackage.airline)}</strong></div>
    <div><span class="trip-info-label">FLIGHT ROUTE</span><strong>${escapeHtml(travelPackage.flightDetails)}</strong></div>
    <div><span class="trip-info-label">DEPARTURE</span><strong>${escapeHtml(travelPackage.departure)}</strong></div>
  `;
  document.querySelector("#hotel-details").innerHTML = travelPackage.hotels.map(([nights, hotel]) => `
    <article class="trip-stay-card">
      <span class="trip-stay-nights">${escapeHtml(nights)}</span>
      <h3>${escapeHtml(hotel.split(" · ")[0])}</h3>
      <p>${escapeHtml(hotel.split(" · ").slice(1).join(" · "))}</p>
    </article>
  `).join("");
  document.querySelector("#meal-plan").textContent = travelPackage.meals;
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
  document.querySelector("#trip-price").textContent = travelPackage.priceLabel;
  document.querySelector("#summary-departure").textContent = travelPackage.departureCity;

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
      `Route: ${travelPackage.cities}`,
      `Starting package rate: ${travelPackage.priceLabel} per person`,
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
