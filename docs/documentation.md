# FontDale Website — Project Documentation
**COMP6800 — Human and Computer Interaction | Project**

---

## Application Description

**FontDale** is a premium lifestyle mall website designed for Franz Diego's iconic mall located at Arcadia Circle. The website serves as a digital platform for visitors to explore stores, discover events, and learn about FontDale's offerings.

The site consists of five pages:
1. **Home Page** (`index.html`) — Tagline, location, operational hours, and CTA to Directory
2. **Directory Page** (`pages/directory.html`) — Full tenant listing with name, image, description; filter and search
3. **Events Page** (`pages/events.html`) — Current and upcoming events with name, description, date
4. **About Us Page** (`pages/about.html`) — Founder Franz Diego, vision, values, timeline
5. **Newsletter Page** (`pages/newsletter.html`) — Registration form with 5 JavaScript validations (no regex)

---

## File Structure

```
fontdale/
├── index.html                  ← Home Page
├── css/
│   ├── style.css               ← Global styles (external CSS only)
│   ├── home.css                ← Home page-specific styles
│   └── pages.css               ← Inner pages styles
├── js/
│   ├── main.js                 ← Navigation, scroll, animations, filter, search
│   └── newsletter.js           ← Form validation (5 validations, no regex)
├── pages/
│   ├── directory.html          ← Directory Page
│   ├── events.html             ← Events Page
│   ├── about.html              ← About Us Page
│   └── newsletter.html         ← Newsletter Page
└── docs/
    └── documentation.md        ← This file
```

---

## Technical Implementation

### CSS (External Only)
All styling uses **external CSS** files only — no internal `<style>` tags or inline styles (except minimal structural overrides passed as HTML attributes where semantically necessary).

**5 CSS Properties used extensively:**
1. `display: grid` — All major layouts (footer, tenant grid, events grid, stats row)
2. `position: fixed / absolute / relative` — Header, hero overlays, decorative elements
3. `transform: translateY / scale / rotate` — Animations, hover effects, hamburger toggle
4. `transition` — Smooth hover states, mobile nav, card interactions
5. `background: linear-gradient / radial-gradient` — Hero sections, overlays, accents

### JavaScript
**main.js** handles:
- Header scroll behavior (adds `.scrolled` class)
- Hamburger mobile menu toggle
- Active nav link detection
- Scroll-to-top button visibility and click
- IntersectionObserver reveal animations
- Directory category filter (data-filter / data-category)
- Directory live search (by name and description)
- Events tab switching (Current / Upcoming)
- Home newsletter quick subscribe
- Counter animation with ease-out-cubic
- Smooth anchor scrolling

### Form Validation (newsletter.js — 5 validations, NO regex)

| # | Field | Validation Rules |
|---|-------|-----------------|
| 1 | **Full Name** | Not empty · Min 2 chars · No digit characters (checked via charCode 48–57) |
| 2 | **Email** | Not empty · Contains `@` · Text before `@` · Domain after `@` · Domain has `.` · No spaces (all via `indexOf` and `charCodeAt`) |
| 3 | **Phone Number** | Not empty · Only digits/+/-/space (charCode check) · Min 8 digits · Max 15 digits |
| 4 | **Topics of Interest** | At least one checkbox must be checked (`querySelectorAll('input:checked').length`) |
| 5 | **Update Preferences** | A radio button frequency must be selected (`querySelector('input:checked')`) |

Real-time validation on `blur` event; full validation on form `submit`.

### Responsive Design
- **Meta viewport tag** included on every page
- **`@media screen`** breakpoints at: 1024px (tablet), 768px (mobile), **540px** (required threshold)
- Below 540px: reduced spacing, single-column layouts, larger touch targets, scaled typography

---

## Design Theme

**Color Palette** (matching Figma screenshot — dark `#1E1E1E` base):
- Background: `#1E1E1E` (dark charcoal)
- Gold Accent: `#C9A84C`
- Gold Light: `#E2C97E`
- Cream Text: `#F5F0E8`
- Muted Text: `#8A8375`
- Card Background: `#2A2A2A`

**Typography:**
- Display: Cormorant Garamond (elegant, serif — for titles and hero)
- Heading: Playfair Display (editorial serif)
- Body: Montserrat (clean, modern sans-serif)

**Design Concept:** Luxury editorial — inspired by high-end mall branding (Pondok Indah Mall reference), using dark backgrounds, gold accents, generous whitespace, and refined typography to communicate premium positioning.

---

## Asset References

All images are sourced from **Unsplash** (free to use, no attribution required):

| Usage | Source URL |
|-------|-----------|
| Hero mall interior | https://images.unsplash.com/photo-1512453979798-5ea266f8880c |
| Shopping/fashion accent | https://images.unsplash.com/photo-1441984904996-e0b6ba687e04 |
| North Gallery wing panel | https://images.unsplash.com/photo-1567401893414-76b7b1e5a7a5 |
| South Pavilion wing panel | https://images.unsplash.com/photo-1555529669-e69e7aa0ba9a |
| Featured event (showcase) | https://images.unsplash.com/photo-1540575467063-178a50c2df87 |
| Event stage/performance | https://images.unsplash.com/photo-1475721027785-f74eccf877e2 |
| Culinary/fine dining | https://images.unsplash.com/photo-1414235077428-338989a2e8c0 |
| Live music session | https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f |
| About Us hero building | https://images.unsplash.com/photo-1486325212027-8081e485255e |
| Fashion (Maison Élite) | https://images.unsplash.com/photo-1445205170230-053b83016050 |
| Dining (Le Jardin) | https://images.unsplash.com/photo-1414235077428-338989a2e8c0 |
| Beauty (Lumière Studio) | https://images.unsplash.com/photo-1522335789203-aabd1fc54bc9 |
| Lifestyle (Atlas Living) | https://images.unsplash.com/photo-1555041469-a586c61ea9bc |
| Fashion (Verano & Co.) | https://images.unsplash.com/photo-1460353581641-37baddab0fa2 |
| Entertainment (Velocity) | https://images.unsplash.com/photo-1626814026160-2237a95fc5a0 |
| Dining (Nusantara) | https://images.unsplash.com/photo-1504674900247-0877df9cc836 |
| Fashion (Batik Raya) | https://images.unsplash.com/photo-1490481651871-ab68de25d43d |
| Lifestyle (Book Lounge) | https://images.unsplash.com/photo-1481487196290-c152efe083f5 |
| Beauty (Purity Spa) | https://images.unsplash.com/photo-1571782742888-a9b748b50de0 |
| Entertainment (GameVerse) | https://images.unsplash.com/photo-1511512578047-dfb367046420 |
| Dining (Brew & Ground) | https://images.unsplash.com/photo-1495474472287-4d71bcdd2085 |
| Summer showcase event | https://images.unsplash.com/photo-1558618666-fcd25c85cd64 |
| About page mall exterior | https://images.unsplash.com/photo-1486325212027-8081e485255e |
| Founder portrait | https://images.unsplash.com/photo-1560250097-0b93528c311a |

**Fonts:** Google Fonts — Cormorant Garamond, Playfair Display, Montserrat
**Icons:** Unicode/emoji characters (no external icon library dependency)

---

## How to Run

1. Extract all files to a folder on your computer
2. Open `index.html` in **Google Chrome** (or any modern browser)
3. Navigate through pages using the header navigation
4. All pages, styles, and scripts are self-contained — no server required

**Note:** Images are loaded from Unsplash CDN — an internet connection is required to view images.

---

*Prepared for COMP6800 — Human and Computer Interaction, Even Semester 2025/2026*
