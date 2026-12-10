# Homesic · Hinged Wardrobe Quote Builder

**Live:** https://aryan-homesic.github.io/homesic-wardrobe-estimator/

Single-page wardrobe estimator for Homesic Interiors & Design Pvt Ltd.

- Static HTML, inline CSS and JavaScript
- No build step, no backend
- Mobile-first at 390 × 844
- Deployed with GitHub Pages
- Kitchen quote builder is the visual and flow reference

## Files

```
index.html              the complete app
assets/                 hero and card images reused from the kitchen builder
apps-script.gs          Google Sheet lead endpoint
README.md
```

## Configure before launch

Open `index.html` and edit the `CONFIG` object near the top of the script:

```js
const CONFIG = {
  whatsapp: '918527025058',
  leadEndpoint: '',   // Google Apps Script Web app URL
  leadToken: '',      // same secret as apps-script.gs
  leadCompany: 'Homesic',
  calendly: ''
};
```

- `whatsapp` uses country code and no spaces. It is already set to the studio number.
- `leadEndpoint` is empty by default. Until it is filled, every send uses the local fallback and the page reports **Saved on this device.**
- `leadToken` must match `SECRET` in `apps-script.gs`.
- `calendly` can stay empty.

## Google Sheet lead capture

1. Create a Google Sheet named **Homesic Wardrobe Leads**.
2. Name the tab **Leads**.
3. Row 1 headers, in this exact order:

```
Timestamp | Quote ID | Name | Phone | Email | City | Length (ft) | Height (ft) | Board | Finish | Handles | Hinge function | Lighting | Chitkini | Door lock | Hanger rods | Total | Breakdown | Line items | Floor plan | Reactions | Budget | Budget touched | Delivery mode | Feedback time
```

4. Open **Extensions → Apps Script** and paste `apps-script.gs`.
5. Replace `SECRET` with a long random string.
6. Deploy → New deployment → Web app. Execute as **Me**, access **Anyone**.
7. Copy the Web app URL into `CONFIG.leadEndpoint`.
8. Copy the same secret into `CONFIG.leadToken`.
9. Every Apps Script change needs a new deployment version.

The page posts JSON with `fetch(url, { method: 'POST', body: JSON.stringify(payload) })` and no custom headers, so there is no CORS preflight. On success the status reads **Request sent to the studio.** On failure it reads **Could not reach the studio. Your request is saved on this device.**

## Local fallback

Up to 100 leads are stored in browser storage under:

```
homesic.wardrobe.leads.v1
```

Open `?leads=1` on the same device to view them.

## Built-in checks

- 6 × 7 ft, no accessories: 42 sq ft carcass, 3 shutters, 12 legs, 1 skirting strip, total **₹82,635** including 5% design.
- 6.5 ft length: 4 shutters, 16 legs, 1 skirting strip.
- Rates live only in `RATES`; changing a board or finish changes woodwork immediately.
- Chitkini and door lock are off by default and cost per shutter.
- Hanger rods start at 0 and have no maximum.
- Lighting is fixed at ₹10,000 / ₹20,000 / ₹30,000.
- No glass, drawers, depth or breadth anywhere.
- Quote includes four payment stages: 10% / 50% / 35% / 5%.
- Quote and feedback print without the feedback block; one A4 page for the standard quote.

## Rate card

Rates are in `RATES` and must be confirmed with the studio before the live link is sent to customers. The internal design charge is 5% and there is no tax line, matching the kitchen builder.

## Deploy

The site is GitHub Pages compatible from the repository root. No build command is needed.
