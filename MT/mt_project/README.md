# Mamta International Travels — frontend

This is a static, frontend-only prototype. The home page is `frontend/index.html`; every package's full flight, stay, inclusion, itinerary, and terms information is on its own `frontend/package.html` page. There is intentionally no backend, database, or seller-margin information in this project.

## Run locally

From this directory, serve the `frontend` folder with any static file server. For example:

```sh
python3 -m http.server 4173 --directory frontend
```

Then open <http://localhost:4173>.

The destination videos and cover images are copied from the five destination folders in `MT`. The `Extra` folder is not used. Separate package-card stills are taken from the supplied destination videos. Package descriptions, inclusions, hotels, airlines, cancellation terms, and displayed starting rates are based on the public [TravClan Trusted Getaways](https://trustedgetaways.travclan.ai/) package pages, checked on 24 December 2026. City-specific packages are shown only for routes captured in those pages; package rates and availability can change, so confirm them with Mamta Travels before offering a quote. The Mamta logo and footer contact details are from the [Mamta Travels website](https://www.mamtatravels.com/). Bangkok packages have been left out.

The package enquiry collects customer contact details and opens a pre-filled WhatsApp message to Mamta Travels for review and sending. The browser does not submit or store form information.
