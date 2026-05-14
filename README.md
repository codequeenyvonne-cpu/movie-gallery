# Movie Gallery

[![Live site](https://img.shields.io/badge/GitHub%20Pages-live-222?style=flat-square&logo=github)](https://codequeenyvonne-cpu.github.io/movie-gallery/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=flat-square&logo=html5&logoColor=white)](https://developer.mozilla.org/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=flat-square&logo=css3&logoColor=white)](https://developer.mozilla.org/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=flat-square&logo=javascript&logoColor=000)](https://developer.mozilla.org/docs/Web/JavaScript)
[![Bootstrap](https://img.shields.io/badge/Bootstrap-5.3-7952B3?style=flat-square&logo=bootstrap&logoColor=white)](https://getbootstrap.com/)

A polished, **dark-themed** movie streaming gallery frontend: browse titles, filter by category, watch trailer embeds, and explore membership-style pricing—all as a **static demo** (no backend or real payments).

**Author:** [@codequeenyvonne-cpu](https://github.com/codequeenyvonne-cpu)

---

## Live preview

**[Open the site on GitHub Pages](https://codequeenyvonne-cpu.github.io/movie-gallery/)**

> Enable **GitHub Pages** in the repository: **Settings → Pages → Build and deployment → Branch `main` / `master`, folder `/ (root)`**. The root `index.html` redirects visitors into `movie-stream/`.

---

## Screenshots

| Home — cinematic hero & rows | Movies — search, chips & grid |
| :---: | :---: |
| ![Home — hero, featured and trending](assets/screenshots/screenshot-home.png) | ![Movies — browse grid and filters](assets/screenshots/screenshot-movies.png) |

---

## Highlights

- **Responsive layout** from mobile to desktop, with a sticky cinema-style navbar and footer.
- **Dynamic UI** powered by vanilla JavaScript: featured / trending rails, category tiles, and a marquee-style ticker in the nav.
- **Movies catalog** with live **search**, **category chips**, and URL query params (`?q=`, `?category=`).
- **Movie detail** pages driven by `?id=` with synopsis, poster, and trailer action.
- **Bootstrap 5 modals** for **YouTube trailer** playback (iframe, cleaned up on close).
- **Forms** (login, register, contact) with **client-side validation** and demo-only alerts—no data is sent to a server.
- **Pricing** page with plan tiers and **MTN Mobile Money**, **Airtel Money**, and **PayPal** callouts (layout/demo only).
- **Accessibility-minded** touches: `aria` labels, semantic regions, lazy-loaded posters, and escape-safe HTML rendering for dynamic strings.
- **Custom CSS** layer on top of Bootstrap for a cohesive **Netflix-inspired** cinema aesthetic (gradients, cards, chips, hero treatment).

---

## Tech stack

| Layer | Technologies |
|--------|----------------|
| **Markup** | HTML5 |
| **Styling** | CSS3, **Bootstrap 5.3** (`data-bs-theme="dark"`), **Bootstrap Icons** |
| **Behavior** | JavaScript (ES5-style IIFE, no build step) |
| **Fonts & icons** | Bootstrap Icons (CDN) |
| **Delivery** | Static files; ready for **GitHub Pages** or any static host |

---

## Pages

| File | Purpose |
|------|---------|
| `movie-stream/index.html` | Home — hero, featured, trending, categories |
| `movie-stream/movies.html` | Catalog — search & category filters |
| `movie-stream/movie-details.html` | Single title — poster, copy, trailer |
| `movie-stream/pricing.html` | Plans & payment methods (demo) |
| `movie-stream/login.html` / `register.html` | Auth UI with validation (demo) |
| `movie-stream/contact.html` | Contact form (demo) |

---

## Project structure

```
movie-gallery/
├── index.html                 # GitHub Pages entry → redirects to movie-stream/
├── README.md
├── LICENSE
├── assets/
│   └── screenshots/           # README preview images
└── movie-stream/
    ├── index.html
    ├── movies.html
    ├── movie-details.html
    ├── pricing.html
    ├── login.html
    ├── register.html
    ├── contact.html
    ├── css/style.css
    ├── js/script.js
    └── images/                # Logo & hero assets
```

---

## Run locally

1. Clone the repository.
2. Open `movie-stream/index.html` in a browser **or** serve the folder with any static server (e.g. VS Code Live Server).

```bash
# Example with Python
cd movie-stream
python -m http.server 8080
# Visit http://localhost:8080
```

---

## Repository

**[github.com/codequeenyvonne-cpu/movie-gallery](https://github.com/codequeenyvonne-cpu/movie-gallery)**

---

## Disclaimer

This project is a **frontend demonstration**. Trailers, posters, and copy use placeholders or demo embeds. **No accounts, billing, or streaming rights** are implemented.

---

## License

Released under the [MIT License](LICENSE).
