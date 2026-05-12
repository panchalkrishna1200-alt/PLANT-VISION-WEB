# PlantVision — Frontend Internship Test

A pixel-perfect, responsive Plant Product Listing Page built with **Next.js**, **React**, and **Tailwind CSS**, based on the provided Figma design.

## 🚀 Live Demo

> Deploy to Vercel and add URL here.

## 🛠 Tech Stack

- **Next.js 14** — React framework with file-based routing
- **React 18** — Component-based UI
- **Tailwind CSS 3** — Utility-first styling
- **Google Fonts** — Playfair Display + DM Sans

## 📦 Setup & Installation

### Prerequisites
- Node.js 18+ installed
- npm or yarn

### Steps

```bash
# 1. Clone the repository
git clone https://github.com/YOUR_USERNAME/plantvision.git
cd plantvision

# 2. Install dependencies
npm install

# 3. Run development server
npm run dev

# 4. Open in browser
# http://localhost:3000
```

### Build for Production

```bash
npm run build
npm start
```

## 🌿 Project Structure

```
plantvision/
├── src/
│   ├── components/
│   │   ├── Navbar.js          # Navigation with mobile drawer
│   │   ├── HeroBanner.js      # Hero section with CTA
│   │   ├── PlantCard.js       # Reusable plant product card
│   │   ├── SectionTitle.js    # Reusable section heading
│   │   ├── TestimonialCard.js # Customer review card
│   │   ├── Button.js          # Reusable button (primary/outline)
│   │   └── Footer.js          # Footer with newsletter form
│   ├── pages/
│   │   ├── _app.js
│   │   ├── _document.js
│   │   └── index.js           # Main page
│   └── styles/
│       └── globals.css        # Global styles + CSS variables
├── public/
├── tailwind.config.js
├── next.config.js
└── package.json
```

## 📋 Features

- ✅ **Navbar** — Logo, nav links, search/cart/user icons, responsive hamburger menu
- ✅ **Hero Section** — Banner with heading, subtext, CTA buttons, stats, floating plant visuals
- ✅ **Trending Plants** — 3-column plant card grid
- ✅ **Desk Decoration Banner** — Promotional section with CTA
- ✅ **Top Selling Plants** — 6-column product grid with hover effects
- ✅ **Customer Reviews** — Testimonial cards with ratings and avatars
- ✅ **O₂ Plants Section** — Featured plant with description and CTA
- ✅ **Footer** — Links, newsletter form, social icons
- ✅ **Fully responsive** — 320px to 1440px
- ✅ **Hover & focus states** on all interactive elements
- ✅ **Keyboard accessible** navigation
- ✅ **Smooth animations** — float, fade-up, hover transitions

## 🎨 Design System

| Token | Value |
|---|---|
| Primary BG | `#162216` |
| Card Dark | `#1c2b1c` |
| Accent | `#ff6b35` |
| Text Primary | `#e8f0e8` |
| Text Secondary | `#a8c4a8` |
| Display Font | Playfair Display |
| Body Font | DM Sans |

## 🚀 Deploy to Vercel

```bash
npm i -g vercel
vercel --prod
```

Or connect the GitHub repo directly at [vercel.com](https://vercel.com).
