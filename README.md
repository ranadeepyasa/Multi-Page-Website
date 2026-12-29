# FORMA Atelier — Interior Architecture & Design Studio

**Synent Technologies Web Development Internship — Task 7**

FORMA Atelier is a responsive, multi-page editorial website for a fictional boutique interior architecture and design studio. Built strictly with **HTML5**, **CSS3**, and **Vanilla JavaScript**, it showcases an art-directed warm-neutral design system, cohesive navigation across four pages, curated architectural photography, subtle scroll-reveal motion, and a transparent frontend-only contact inquiry flow.

> **Disclaimer:** FORMA Atelier and its featured studies (*The Quiet Residence*, *The Courtyard House*, and *The Modern Retreat*) are fictional conceptual projects created solely for demonstration. Contact details are editable placeholders.

---

## Pages Included

1. **`index.html` — Home**  
   Editorial hero (`"Spaces shaped around life."`), studio introduction split, staggered Selected Work showcase of three conceptual projects, hairline Design Philosophy rows (*Purposeful Simplicity*, *Natural Materials*, *Thoughtful Living*), closing CTA, and shared footer.
2. **`about.html` — About**  
   Full-width architectural banner, studio story, four-step approach (*Discover*, *Define*, *Design*, *Deliver*), four core design values, and closing CTA.
3. **`services.html` — Services**  
   Five alternating monograph-style service bands (*Residential Interiors*, *Commercial Spaces*, *Space Planning*, *Material & Finish Selection*, *Consultation*), dark charcoal Project Workflow strip, and CTA.
4. **`contact.html` — Contact**  
   Studio inquiry page with editable placeholder details, architectural still-life image, client-side validated form, inline error messages, and transparent `mailto:` draft generation + one-click clipboard copy.

---

## Key Features

- **Unified Design System**: Warm ivory (`#F6F4EF`), soft white (`#FFFFFF`), charcoal (`#242521`), muted olive (`#777B64` / `#585C48`), sand beige (`#D8CBB8`), and light stone (`#E8E4DC`) paired with **Playfair Display** headings and **DM Sans** body text.
- **Sticky Responsive Navigation**: Consistent header across all four pages with active-page indicators, smooth underline hovers, and a full-height accessible mobile drawer (closes on link selection, `Escape`, or resize to desktop).
- **Editorial Visual Language**: Sharp architectural frames (`object-fit: cover`), varied aspect ratios, unique verified Unsplash interior photography across every slot, subtle zoom hover, and graceful CSS fallback if any image fails to load.
- **Subtle Progressive Interactions**: `IntersectionObserver` scroll-reveal animations respecting `prefers-reduced-motion`, dynamic copyright year via JavaScript, and keyboard-accessible focus indicators.
- **Transparent Contact Form**: Validates required fields, email syntax, optional phone format, and minimum message length inline before opening a prefilled `mailto:` draft (or letting visitors copy the formatted text).

---

## Technologies Used

- **HTML5** — Semantic landmarks, heading hierarchy, accessible forms, unique SEO meta tags per page
- **CSS3** — Custom properties, CSS Grid & Flexbox, fluid `clamp()` typography, media queries (`1440px` to `320px`)
- **Vanilla JavaScript (ES6+)** — Navigation state, mobile drawer, `IntersectionObserver` reveals, image fallbacks, dynamic year, form validation, and `mailto:` builder
- **Google Fonts** — `Playfair Display` and `DM Sans`

No frameworks, no CSS libraries (no Bootstrap/Tailwind), and no backend required.

---

## Project Structure

```text
synent-task7-multipage-website-ranadeep/
├── index.html                        # Home page
├── about.html                        # About page
├── services.html                     # Services page
├── contact.html                      # Contact page
├── css/
│   └── style.css                     # Shared editorial design system & responsive styles
├── js/
│   └── main.js                       # Shared navigation, reveal, footer & form logic
├── assets/
│   └── images/
│       └── forma-favicon.svg         # Brand monogram favicon
├── README.md                         # Project documentation
└── .gitignore                        # Clean repository ignore rules
```

---

## How to Run Locally

### Option 1 — VS Code Live Server (Recommended)
1. Open `synent-task7-multipage-website-ranadeep` in **Visual Studio Code**.
2. Install the **Live Server** extension if not already installed.
3. Right-click `index.html` and select **Open with Live Server**.
4. Browse between **Home**, **About**, **Services**, and **Contact** in your browser.

### Option 2 — Direct File Open
Double-click `index.html` to open it directly in any modern browser (all links are relative and work offline aside from external Google Fonts / Unsplash photography).

---

## Contact Form Limitation & Configuration

This project has **no backend server, database, or email API** configured. Submitting the form on `contact.html` does **not** store or automatically transmit messages; instead, it validates the input locally and generates:
1. A prefilled **`mailto:`** link that opens the visitor's email client.
2. A **Copy Inquiry Text** button as a convenient fallback.

To customize the recipient email address before deploying, update the single constant in `js/main.js`:

```js
const STUDIO_CONFIG = {
  name: 'FORMA Atelier',
  email: 'your-real-email@domain.com'
};
```

Also replace the placeholder location, phone note, and social links in the footer and `contact.html`.

---

## Screenshots

Add captured screenshots to `assets/images/` and embed them here before submission:

- **Home Page (Desktop 1440px):** `assets/images/screenshot-home.png`
- **About Page:** `assets/images/screenshot-about.png`
- **Services Page:** `assets/images/screenshot-services.png`
- **Contact Page & Form Validation:** `assets/images/screenshot-contact.png`
- **Mobile Navigation & Layout (390px):** `assets/images/screenshot-mobile.png`

---

## Author

**Ranadeep Reddy Yasa**  
Synent Technologies — Web Development Internship (Task 7)
