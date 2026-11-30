# Welcome Point — First Fifteen Days at LPU

A responsive, four-page independent student project:

- `index.html` — Welcome home
- `journey.html` — 15-day journey with a progress-saving checklist
- `campus.html` — interactive OpenStreetMap campus locator and destination searches
- `care.html` — official LPU contact details, FAQs and an email-draft form

## Run locally

You can open `index.html` directly in a browser. For best results (especially map assets), run a local static server from this folder:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy

Upload this folder to a Git repository and import it into Vercel or Netlify. No build command is required; the project is static HTML/CSS/JavaScript.

## Notes on functionality and accuracy

- The journey checklist stores progress in the visitor's browser (`localStorage`).
- The campus map marks the university's general location only. Building-level coordinates and internal routes are not fabricated; landmark searches open Google Maps so visitors can confirm current results.
- The contact form prepares an email draft addressed to the official general LPU email. It does not send automatically and has no backend.
- LPU contact details are sourced from https://www.lpu.in/contact-us/contact-us.php. Confirm current details and schedules with LPU.
- Campus-tour video is embedded from YouTube and credited on the site.
- This is an independent student project and is not an official LPU website or service.

## External assets

Google Fonts, Unsplash photography, YouTube embed, Leaflet and OpenStreetMap tiles require an internet connection.
