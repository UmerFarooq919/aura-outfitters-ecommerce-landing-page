# Aura Outfitters — Modern E-Commerce Storefront

A responsive, modern e-commerce storefront built with **React**, **Vite**, **Tailwind CSS**, and **Lucide React**, designed with a clean edge-to-edge layout, smooth anchor navigation, dynamic search, and mobile-first responsiveness.

## ✨ Key Features

- **Dynamic Navigation Bar (`Navbar`)**
  - Sticky header with smooth scrolling across key page sections (`#home`, `#shop`, `#collections`, `#footer`).
  - Active link indicator with smooth scroll-to-top support on **Home** and logo click.
  - Expandable search bar that shifts top navigation smoothly when opened, with instant clear and close controls.
  - Mobile-ready hamburger drawer and full-width mobile search input.
- **Hero Showcase (`HeroBanner`)**
  - Full-width modern banner with gradient overlay, clear value proposition, and quick call-to-action links (`Shop Collection`, `New Arrivals`).
- **Interactive Storefront & Category Filtering (`StoreLayout`)**
  - Category filter sidebar on desktop (`All Collections`, `Shirts`, `Pants`, `Shoes`, `Accessories`, `Outerwear`, `New Arrivals`, `Best Sellers`) that converts into horizontal scrollable category pills on mobile and tablet screens.
  - Responsive product grid with hover zoom effects, pricing, category tags, and quick-bag actions.
- **Category Spotlights (`CategorySpotlight`)**
  - Two-column curated showcase highlighting signature seasonal collections and direct shop links.
- **Responsive Across Devices**
  - Tuned spacing, typography scaling, and horizontal overflow prevention (`overflow-x: clip`) for smooth viewing from small mobile screens (`375px`) to wide desktop displays.

## 🛠️ Tech Stack

- **Frontend Library:** React (Vite)
- **Styling:** Tailwind CSS & custom CSS (`src/index.css`)
- **Icons:** Lucide React
- **Version Control & Hosting:** Git, GitHub, Vercel

## 📁 Project Structure

```text
├── public/
├── src/
│   ├── components/
│   │   ├── Navbar.jsx
│   │   ├── HeroBanner.jsx
│   │   ├── StoreLayout.jsx
│   │   ├── CategorySpotlight.jsx
│   │   └── Footer.jsx
│   ├── App.jsx
│   ├── index.css
│   └── main.jsx
├── index.html
├── package.json
└── README.md
```

## 🚀 Getting Started Locally

1. **Clone the repository**
   ```bash
   git clone [https://github.com/UmerFarooq919/aura-outfitters-ecommerce-landing-page.git](https://github.com/UmerFarooq919/aura-outfitters-ecommerce-landing-page.git)
   cd aura-outfitters-ecommerce-landing-page
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm run dev
   ```

4. **Build for production**
   ```bash
   npm run build
   ```

## 💡 Development Notes

- **Tailwind Setup:** Currently using Tailwind CSS via CDN in `index.html` for rapid prototyping; for a production release, consider migrating to a local PostCSS / Tailwind CSS plugin setup to avoid CDN production warnings.
- **OneDrive Tip (Windows):** If working inside a OneDrive-synced folder on Windows and encountering Git file locks, pause OneDrive sync briefly while running `git` commands.

## 👤 Author

**Umer Farooq**
- GitHub: [github.com/UmerFarooq919](https://github.com/UmerFarooq919)
