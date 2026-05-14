# GreenTech Solutions

A multi-page static website for a fictional sustainability consultancy that helps businesses reduce their environmental footprint through green technology and expert guidance.

## Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Landing page with hero, flagship products, feature highlights, and newsletter signup |
| About | `about.html` | Company mission, values, and sustainability commitments |
| Products | `products.html` | Full product catalogue across Energy, Software, and Consulting categories |
| Resources | `blog.html` | Filterable blog/article grid with links to real external green-tech resources |
| Contact | `contact.html` | Contact form and office location details |

## Tech Stack

- **HTML5** — semantic markup with ARIA roles and accessibility attributes throughout
- **CSS3** — custom properties, CSS Grid, Flexbox, scroll-reveal animations (`styles.css`)
- **Vanilla JavaScript** — mobile nav toggle, filter bar, scroll animations, accessibility toolbar (`main.js`)
- **Google Fonts** — Cinzel (logo), Playfair Display (headings), Outfit (body)
- **Unsplash CDN** — real photography for product cards, feature cards, and article thumbnails

## Project Structure

```
GreenTech/
├── index.html          # Home page
├── about.html          # About page
├── products.html       # Products page
├── blog.html           # Resources / blog page
├── contact.html        # Contact page
├── styles.css          # Main stylesheet
├── main.js             # Main JavaScript
├── css/
│   └── styles.css      # Mirror stylesheet (kept in sync with root styles.css)
├── js/
│   └── main.js         # Mirror JS file
└── images/
    ├── greentech.jpg   # Navbar / footer logo image
    └── tree.png        # Hero background image
```

## Design

- **Color palette** — earthy brown tones (`#6b4226`, `#9c6644`, `#c49a6c`) with a warm off-white background (`#faf5ef`)
- **Logo** — greentech.jpg thumbnail paired with the word "GreenTech" in Cinzel serif, kept in forest green (`#2d6a4f`) to contrast the brown palette
- **Hero** — full-viewport background using `tree.png` with a dark brown gradient overlay
- **Accessibility** — skip-to-content link, high-contrast toggle, font-size toggle, `aria-label` on all interactive elements

## Features

- Responsive layout with hamburger mobile navigation
- Category filter bar on the Resources page (Energy, Waste, Carbon, Policy, Tips)
- Newsletter signup form on the Home and Resources pages
- Scroll-reveal entrance animations on cards and sections
- Accessibility toolbar (high contrast mode + larger text toggle)
