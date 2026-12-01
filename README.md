# Bean N Beyond: café website

A clean, animated website for **Bean N Beyond**, a café in Thurakkal, Kondotty. It's built with React, Vite and React Router.

## Run it

```bash
npm install
npm run dev      # local dev server
npm run build    # production build in dist/
npm run preview  # preview the production build
```

## Pages

| Route      | File                    | What's on it                                         |
| ---------- | ----------------------- | ---------------------------------------------------- |
| `/`        | `src/pages/Home.jsx`    | Hero, story, what we serve, video and gallery, guest wall, CTA |
| `/about`   | `src/pages/About.jsx`   | Story, three pillars, gallery                         |
| `/menu`    | `src/pages/Services.jsx`| Menu with category tabs                               |
| `/contact` | `src/pages/Contact.jsx` | Location, Instagram, hours, directions card           |
| `*`        | `src/pages/NotFound.jsx`| Friendly 404                                          |

## Edit the content

- **Café details** (hours, phone, Instagram, maps search): `src/data/navigation.js` → `siteInfo`.
  Add a `phone` number and a call button shows up on the Footer and Contact page.
- **Menu**: `src/data/services.js` → `menu`. Add `price: 149` to an item to show its price.
  The menu that ships here is only a sample. Once it matches the real menu, set `menuIsSample = false`.
- **Guest reviews**: `src/data/services.js` → `testimonials`. Add real reviews only.
  While the list is empty, the site shows an Instagram "tag us" guest wall in their place.
- **Images and video**: `src/assets/images/` and `src/assets/videos/`. All of them come from the café's own photos and reel.

## Motion

You don't need an animation library. Everything runs on CSS and one small hook:

- An intro loader that wipes away to show the site
- Hero lines that slide up, a slow Ken Burns zoom, parallax on scroll and a running marquee
- Scroll reveals through `data-reveal="up | clip | pop | rise | stripes"` and `useReveal()` in `src/hooks/useScroll.js`
- A navbar that shrinks and blurs on scroll, plus a circular mobile menu with staggered links
- Hover fills on buttons, lifting cards, image zooms and a crossfade on the menu tabs
- Fade-in page transitions on every route change
- Support for `prefers-reduced-motion`: anyone who turns motion off gets a still site

## Deploying

The site uses client-side routing. On Netlify, add a `_redirects` file to `public/` containing `/* /index.html 200`. On Vercel, add a rewrite that sends every path to `/index.html`.
