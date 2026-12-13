# NutriLens — Smart Food Barcode Scanner & Nutritional Intelligence

**NutriLens** is a modern, responsive web platform built with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** that empowers consumers to make informed, healthier grocery choices. By scanning a product barcode via device camera, entering a code manually, uploading a package photo, or searching by product name, users gain instant access to nutritional grades, food processing levels, additive safety insights, and healthier category alternatives powered by the **Open Food Facts API**.

- **Repository:** [github.com/Engy2003/nutrilens](https://github.com/Engy2003/nutrilens)
- **Live Demo:** `https://nutrilens.vercel.app` *(Deployable via Vercel)*

---

## Key Features

### 1. Multi-Mode Barcode Scanner (`/scan`)
- **Live Camera Viewfinder:** Real-time browser-based barcode detection (`EAN-13`, `EAN-8`, `UPC`) with camera switching and flashlight support.
- **Manual Barcode Keypad:** Responsive on-screen numeric keypad and keyboard input with quick sample barcodes for instant desktop testing.
- **Image Upload Decoding:** Extract and decode barcodes directly from uploaded product photos.

### 2. Deep Nutritional & Ingredient Analysis (`/product/[barcode]`)
- **3-Score Rating System:** Displays official **Nutri-Score (A–E)**, **NOVA Processing Group (1–4)**, and **Eco-Score (A–E)** badges.
- **Traffic-Light Nutrient Breakdown:** Per-100g visual indicators (`Low`, `Moderate`, `High`) for sugars, saturated fat, calories, salt, protein, and fiber.
- **Allergens & E-Number Decoder:** Highlights common food allergens and maps detected additives (`E-numbers`) to plain-English explanations and safety risk levels.
- **Healthier Category Alternatives:** Automatically queries top-rated alternatives (`Nutri-Score A/B`) within the exact same food category and calculates sugar reduction percentages.

### 3. Smart Discovery & Search (`/` & `/search`)
- **Unified Intelligent Search:** Automatically distinguishes numeric barcodes (routing directly to product analysis) from product names (routing to paginated search results).
- **Recent Scans Strip:** Displays recently inspected items for one-click re-analysis.

### 4. Local Scan History & Dual Theme (`/history`)
- **Client-Side Persistence:** Saves scanned products locally in `localStorage` with grade-based filtering (`All Scans`, `Healthy A–B`, `Moderate C`, `Limit D–E`) and individual or bulk deletion.
- **Seamless Light & Dark Mode:** Adaptive UI built with `next-themes` and Tailwind CSS custom variants.

---

## Architecture & Engineering Highlights

- **Server-Side Rendered Product Pages (SSR & SEO):** Product routes (`/product/[barcode]`) render on the server with dynamic `generateMetadata` (`title`, `description`, `canonical`, and Open Graph tags), making every scanned product discoverable by search engines.
- **API Rate-Limit & Caching Strategy:** Leverages Next.js `fetch` revalidation (`revalidate: 86400`), field filtering (`fields=...`), and dedicated Route Handlers (`/api/search`) with a compliant `User-Agent` header to respect Open Food Facts API rate limits and minimize payload size.
- **Zero-Backend Serverless Architecture:** Combines Next.js server capabilities with client-side barcode decoding (`html5-qrcode`) and `localStorage` state management, eliminating external database or backend hosting overhead.
- **Contract-First Parallel Development:** Designed around shared TypeScript interfaces (`src/types/product.ts`), centralized API clients (`src/lib/api.ts`), and modular feature directories so multiple contributors can develop routes concurrently without merge conflicts.

---

## Tech Stack

| Layer | Technologies |
| :--- | :--- |
| **Framework** | Next.js (App Router, Server Components, Route Handlers) |
| **Language** | TypeScript (Strict Mode) |
| **Styling & UI** | Tailwind CSS v4, `next-themes`, Lucide React |
| **Typography** | Plus Jakarta Sans, JetBrains Mono |
| **Barcode Engine** | `html5-qrcode` (Camera & File Decoding) |
| **Data Source** | Open Food Facts REST API v2 & Search API |

---

## Project Structure

```text
nutrilens/
├── public/
│   └── placeholder-product.svg   # Branded fallback graphic for products without photos
├── src/
│   ├── app/
│   │   ├── api/search/           # Server Route Handler for text search queries
│   │   ├── history/              # Client scan history page with grade filters
│   │   ├── product/[barcode]/    # SSR product analysis, additives & alternatives
│   │   ├── scan/                 # Multi-mode barcode scanner (Camera, Keypad, Upload)
│   │   ├── search/               # Product search results page
│   │   ├── globals.css           # Tailwind CSS v4 & Dark/Light theme rules
│   │   ├── icon.svg              # Custom NutriLens SVG favicon
│   │   ├── layout.tsx            # Root layout, SEO metadata, Navbar & Mobile Nav
│   │   └── page.tsx              # Home page (Hero, Quick Test, Recent Scans)
│   ├── components/
│   │   ├── history/              # History cards, filters & empty state
│   │   ├── home/                 # Hero, search bar, sample chips & feature grid
│   │   ├── layout/               # Navbar, MobileBottomNav & ThemeToggle
│   │   ├── product/              # Score widgets, nutrient bars, additives & alternatives
│   │   ├── providers/            # ThemeProvider wrapper
│   │   └── scanner/              # Camera viewfinder, numeric keypad & dropzone
│   ├── data/
│   │   ├── additives.ts          # E-number additive dictionary & risk mapper
│   │   └── mock-products.ts      # Sample product fixtures for parallel UI development
│   ├── hooks/
│   │   └── useScanHistory.ts     # Custom localStorage hook for scan persistence
│   ├── lib/
│   │   ├── api.ts                # Open Food Facts API client & caching logic
│   │   └── nutri-utils.ts        # Nutri-Score, NOVA & Eco-Score styling helpers
│   └── types/
│       └── product.ts            # Shared TypeScript interfaces
├── .env.example                  # Environment variable template
├── next.config.ts                # Remote image domain allowlist
└── README.md