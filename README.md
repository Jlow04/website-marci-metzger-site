# Marci Metzger Homes

A single-page homepage revamp for Marci Metzger and The Ridge Realty Group, built with semantic HTML, CSS, and vanilla JavaScript.

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static server:

```powershell
npx serve .
```

## Deploy to Vercel

1. Import this folder into a Git repository.
2. Create a new Vercel project from that repository.
3. Use the default settings. No build command is required.
4. Deploy and confirm the production URL at desktop and mobile widths.

## Implementation notes

- The original `old website page source` is kept as a reference artifact and is not used as the page implementation.
- The page preserves the reference business content, contact details, office hours, social links, and property gallery.
- The hero and featured property gallery use downloaded local assets in `assets/` for a stable review build. Additional approved brand/compliance assets can be added there before final launch.
- The about section includes a locally downloaded Marci portrait, and the contact section includes an interactive Google Maps embed plus a directions fallback link.
- The gallery lightbox supports previous/next buttons, keyboard arrow navigation, Escape to close, and focus restoration.
- The contact form validates in the browser and displays a demo success state. It needs a real endpoint before production use.
- The listings button points to the existing listings page rather than presenting fabricated MLS data.

## QA checklist

- Check at 375px, 768px, 1280px, and 1440px widths.
- Test keyboard focus, skip link, mobile navigation, gallery lightbox, form validation, and cookie dismissal.
- Verify image loading, social links, phone link, map link, metadata, and JSON-LD.
- Confirm the deployed page has no horizontal overflow or console errors.
