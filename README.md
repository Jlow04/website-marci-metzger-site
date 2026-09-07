# Marci Metzger Homes

A single-page homepage revamp for Marci Metzger and The Ridge Realty Group, built with semantic HTML, CSS, and vanilla JavaScript.

## Run locally

Open `index.html` directly in a browser, or serve the folder with any static server:

```powershell
npx serve .
```

## Implementation notes

- The original `old website page source` is kept as a reference artifact and is not used as the page implementation.
- The page preserves the reference business content, contact details, office hours, social links, and property gallery.
- The hero and featured property gallery use downloaded local assets in `assets/` for a stable review build. Additional approved brand/compliance assets can be added there before final launch.
- The about section includes a locally downloaded Marci portrait, and the contact section includes an interactive Google Maps embed plus a directions fallback link.
- The gallery lightbox supports previous/next buttons, keyboard arrow navigation, Escape to close, and focus restoration.
- The map uses the verified business coordinates from the original structured data so the office is centered more precisely.
- The footer includes accessible Facebook, Instagram, LinkedIn, and Yelp icon links.
- The seller net-proceeds estimator calculates a planning estimate from sale price, mortgage payoff, selling costs, and repairs or credits. It is not a formal appraisal, net sheet, tax calculation, or financial advice.
- The contact form validates in the browser and displays a demo success state. It needs a real endpoint before production use.
- The listings button points to the existing listings page rather than presenting fabricated MLS data.

