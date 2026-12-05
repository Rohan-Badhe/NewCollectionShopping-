<div align="center">

<a href="https://new-collection-shopp.vercel.app/" <img src="assets/images/favicon.png" alt="New Collection Shopping Monogram" width="88" height="88" />/>

  <h1>NEW COLLECTION SHOPPING</h1>

  <p>
    <em>Jewellery with a quiet soul.</em>
  </p>

  <p>
    Contemporary Indian jewellery inspired by heritage — crafted slowly, presented in a minimal editorial storefront.
  </p>
  https://new-collection-shopp.vercel.app/

  <p>
    <img src="https://img.shields.io/badge/HTML5-Semantic-2a221b?style=flat-square" alt="HTML5" />
    <img src="https://img.shields.io/badge/CSS3-Editorial%20Grid-b08d57?style=flat-square" alt="CSS3" />
    <img src="https://img.shields.io/badge/JavaScript-Vanilla%20ES6-6b5e53?style=flat-square" alt="Vanilla JavaScript" />
    <img src="https://img.shields.io/badge/Responsive-Desktop%20%26%20Mobile-2a221b?style=flat-square" alt="Responsive" />
  </p>

</div>

---

## Philosophy

**New Collection Shopping** is a static luxury jewellery showcase built with zero frameworks and an editorial, restraint-first aesthetic. Every proportion, hairline divider, and interaction is designed to let the pieces breathe — pairing warm alabaster surfaces with antique champagne gold and expressive serif typography across both desktop and mobile viewports.

---

## Visual Design System

| Token | Value | Role |
| :--- | :--- | :--- |
| `--ivory` | `#f7f4ee` | Primary canvas background |
| `--ivory-light` | `#fbf9f5` | Elevated editorial sections & inputs |
| `--stone` | `#efeae0` | Warm contrast bands (Film & Instagram) |
| `--brown` | `#2a221b` | Primary espresso ink & Story backdrop |
| `--brown-deep` | `#1b1510` | Cinema stage, hero base & footer |
| `--gold` | `#b08d57` | Hairlines, accents & active indicators |
| `--serif` | `Cormorant Garamond` | Display headlines, quotes & titles (Regular & Italic) |
| `--sans` | `DM Sans` | Navigation, metadata & editorial body copy |

---

## Experience & Features

- **Adaptive Header & Mobile Drawer**
  - Transparent over the hero with an inverted warm-white brand mark (`assets/images/logo.png`), transitioning smoothly into a frosted ivory bar (`backdrop-filter: blur(14px)`) with dark espresso ink on scroll.
  - Full-screen indexed mobile navigation (`01`–`07`) with animated `×` toggle and keyboard `Escape` support.
- **01 · Cinematic `9:16` Atelier Film Stage (`#craft`)**
  - Dedicated portrait studio frame tailored specifically for vertical `9:16` jewellery film (`assets/videos/new-collection-film.mp4`) so pieces stay sharp and uncropped.
  - Minimal glass HUD with **Sound Off / On**, **Pause / Play**, and a live playback progress bar.
- **02 · New Collection Gallery (`#collection`)**
  - Balanced 3-column staggered gallery (`Quiet Gold`, `The Heirloom Edit`, `After Dusk`) on desktop, adapting cleanly to tablet and mobile.
  - Clicking any card image, title, or `↗` arrow opens a **Quick View Modal** with craft specifications and direct enquiry handoff.
- **03 · Curated Edits (`#shop`)**
  - Hairline category rows (**Everyday**, **Festive**, **Bridal**, **Bespoke**) that open the **Private Concierge Enquiry Modal** pre-filled for the chosen category.
- **04 · Our Story & `05` · Journal (`#story`, `#journal`)**
  - Editorial storytelling sections with subtle desktop parallax, seamless dual-group brand marquee, and full article reader modals.
- **Crisp Multi-Size Tab Icons**
  - Custom-cropped `NC` monogram favicons (`16×16`, `32×32`, `180×180`, `512×512`) framed on warm ivory with a champagne-gold border for clear visibility in both light and dark browser tabs.
- **Refined Micro-Interactions**
  - Fine-pointer custom cursor & magnetic CTAs, IntersectionObserver scroll reveals, `prefers-reduced-motion` support, and Open Graph metadata for clean social link previews.

---

## Project Structure

```text
New Collection Shopping/
├── index.html                        # Semantic markup, Open Graph meta, modals & designer card
├── README.md                         # Project documentation
├── css/
│   └── style.css                     # Design tokens, responsive layouts & editorial modal styles
├── js/
│   └── script.js                     # Preloader, scroll spy, film HUD, parallax & modal system
└── assets/
    ├── images/
    │   ├── logo.png                  # Primary brand crest & wordmark
    │   ├── favicon.png               # 512×512 NC monogram tab icon
    │   ├── favicon-32x32.png         # 32×32 sharpened browser tab icon
    │   ├── favicon-16x16.png         # 16×16 sharpened browser tab icon
    │   ├── apple-touch-icon.png      # 180×180 iOS home screen icon
    │   ├── hero.jpg                  # Hero portrait photography
    │   ├── collection-01.jpg         # Quiet Gold piece
    │   ├── collection-02.jpg         # The Heirloom Edit piece
    │   ├── collection-03.jpg         # After Dusk piece
    │   ├── craftsmanship.jpg         # Story artisan craftsmanship portrait
    │   ├── journal.jpg               # Journal editorial portrait
    │   └── bridal.jpg                # Contact section backdrop
    └── videos/
        └── new-collection-film.mp4   # Vertical 9:16 atelier showcase film
```

---

## Running Locally

No build step or package installation is required.

1. **Clone or download** this repository.
2. **Open directly** by double-clicking `index.html`, or serve locally for optimal video playback:

   ```bash
   # Using Python
   python -m http.server 8080

   # Or using Node.js
   npx serve .
   ```

3. Visit `http://localhost:8080` in your browser and test across desktop and mobile viewports.

---

## Customization Notes

- **Brand Contact**: Update `hello@newcollectionshopping.com` in `index.html` and `js/script.js` with your live inbox or add a WhatsApp link.
- **Collection Pieces & Articles**: Edit the `PIECES` and `ARTICLES` objects inside `js/script.js` to add new silhouettes, descriptions, or journal stories.
- **Media Assets**: Swap files in `assets/images/` and `assets/videos/new-collection-film.mp4` keeping the same filenames (or update paths in `index.html` and `js/script.js`).

---

## Designed & Developed By

<div align="center">

**Rohan Suresh Badhe**  
*Freelance Web Designer & Frontend Developer*

[Portfolio](https://portfolio-ahis.vercel.app/) · [Instagram (`@rohanbadhe1806`)](https://www.instagram.com/rohanbadhe1806/) · [Email (`rohanbadhe97@gmail.com`)](mailto:rohanbadhe97@gmail.com) · [WhatsApp (`+91 70573 38057`)](https://wa.me/917057338057)

</div>

---

<p align="center">
  <sub>© 2026 New Collection Shopping Jewels · Made in India</sub>
</p>
