# Nepal Yoga: Homepage (frontend only)

Pure HTML5, CSS3 and vanilla JavaScript. No frameworks, no build step, no backend.

## Run it
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000   # then visit http://localhost:8000
```

Fonts (Cormorant Garamond, DM Sans) load from Google Fonts, so an internet connection is needed to see them.

## Set your WhatsApp number
Edit **one line** in `js/config.js`:

```js
const WHATSAPP_NUMBER = "977XXXXXXXXXX";   // e.g. "9779812345678" (digits only)
```

Every booking button (retreat cards, nav "Book Now", "Chat With Us", footer, floating button, details dialog) calls `bookViaWhatsApp(programName)` in `js/booking.js`. The message text template is also in `config.js`.

## Placeholder content to replace before launch
- **Images**: all artwork in `assets/images/` is original, generated SVG illustration used as a stand-in. Replace with real photography by swapping files (keep the same file names, or update the `src` attributes). A 1200x630 `og-image.jpg` is referenced for social sharing.
- **Retreats, instructors, testimonials**: clearly marked "Sample". Retreat details live in `js/config.js` (`RETREATS`). Do not publish sample names, bios or reviews as real.
- **Contact details**, social links, canonical URL (`index.html` head) and the Blog link (shows a "coming soon" notice) are placeholders.
- **Logo** in `assets/logo/` is temporary (full, icon, light icon, footer versions). The full logos use a serif fallback font because SVG files loaded as images cannot use web fonts. The site header and footer render the wordmark as live text.

## Structure
```
index.html
assets/{images,icons,logo}
css/style.css        base + components
css/animations.css   reveal, hero, floating motion
css/responsive.css   breakpoints (1200 / 1024 / 720 / 420)
js/config.js         WhatsApp number, message, sample retreat data
js/booking.js        bookViaWhatsApp()
js/navigation.js     sticky header, mobile menu, back-to-top, toasts
js/main.js           scroll reveal, testimonial slider, details dialog
```
