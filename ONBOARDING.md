# Bymoor Coffee — Developer Onboarding Guide

Welcome to the **Bymoor Coffee (Chikkamagaluru)** project! This document gives you a complete overview of the **project goal**, **tech stack**, **architecture**, and **how to run it locally**.

---

## 1. Project Goal

**Bymoor Coffee** is a full-stack **D2C E-Commerce Website & Operations Application** for an authentic South Indian filter coffee brand from **Chikkamagaluru, Karnataka**.

It combines three proven business models into one unified platform:
1. **D2C E-Commerce Storefront (inspired by `levista.in`):**
   * Browse & filter coffee blends (`80:20`, `70:30`, `60:40`, `100% Pure Arabica`, `Specialty Grade AAA`, `Freeze-Dried Instant`, `Cold Brew Steep Bags`, and `Heritage Brassware`).
   * Dedicated product detail pages (`/products/:slug`) with tasting profiles, grind & weight selectors, **One-Time vs. Monthly Estate Refill (+10% OFF)**, and verified customer reviews.
   * Cart drawer, wishlist, coupon codes (`FESTIVE35`, `FIRSTSIP`, `CHIKMAGALUR`), **Razorpay** online payments (UPI/Cards/Netbanking) + Cash on Delivery (COD), and live Order Tracking (`/orders`).
   * Brewing guides, café recipes, and Chikmagalur Coffee Journal (`/recipes`), plus Razorpay-ready store policies (`/policies`).
2. **Franchise & Store Locator Portal (inspired by `kumbakonamcoffeeindia.com`):**
   * Franchise partnership models (*Kaapi Kiosk*, *Express Degree Cafe*, *Flagship Roastery Lounge*), live city/state cafe & stockist locator, and franchise application form (`/franchise`).
3. **B2B / Wholesale & Estate Scale (inspired by `vidyacoffee.com`):**
   * Berry-to-cup Chikmagalur estate infrastructure showcase and bulk/HORECA quote request portal (`/wholesale`).
4. **Operations & Admin Dashboard (`/admin`):**
   * Manage live PostgreSQL & session orders, update fulfillment statuses (`Order Confirmed` → `Roasting & Packing` → `Dispatched` → `Delivered`), and review Franchise, Wholesale, Contact, and Newsletter leads.

---

## 2. Tech Stack

### Frontend
| Technology | Purpose |
| :--- | :--- |
| **React 19 + TypeScript 5.8** | Core UI library with strict static type safety |
| **TanStack Start + TanStack Router** | Full-stack SSR and type-safe file-based routing (`src/routes/`) |
| **TanStack Query v5** | Server-state caching and async data management |
| **Vite 8 + Nitro** | Fast dev server, production bundler, and universal SSR engine |
| **Tailwind CSS v4 + Radix UI** | Utility-first styling (`src/styles.css`) + accessible UI primitives |
| **Lucide React + Sonner** | Icons and toast notifications |
| **React Hook Form + Zod** | Form state and schema validation |

### Backend & Database
| Technology | Purpose |
| :--- | :--- |
| **C# / .NET 10 (ASP.NET Core Web API)** | REST API (`backend/`) serving products, orders, payments, reviews, outlets, and inquiries |
| **Entity Framework Core 10 + Npgsql** | ORM and PostgreSQL database driver |
| **PostgreSQL** | Primary relational database (`bymoor_coffee`) |
| **BCrypt.Net-Next** | Password hashing for customer accounts |
| **Razorpay (.NET & Checkout JS)** | Order creation, HMAC SHA256 signature verification, and UPI/Card checkout |

---

## 3. Project Structure

```text
ChikkamangaluruCoffeE-Commerce/
├── src/
│   ├── routes/                 # File-based pages (/, /shop, /products/$slug, /recipes, /franchise, /wholesale, /orders, /admin, /policies)
│   ├── components/
│   │   ├── bymoor/             # Layout shell, SiteNav, Hero carousel, sections, Footer
│   │   ├── ecommerce/          # ProductsSection, CartDrawer, CheckoutModal, AuthModal, SearchModal
│   │   └── ui/                 # Reusable Radix/shadcn UI primitives
│   ├── context/ShopContext.tsx # Global cart, wishlist, orders, user & theme state
│   ├── data/                   # Product catalog (products.ts) & recipes/journal/outlets (brandContent.ts)
│   ├── lib/                    # REST API client (api.ts) & Razorpay integration (razorpay.ts)
│   └── types/ecommerce.ts      # Shared TypeScript interfaces
├── backend/
│   ├── Controllers/            # Products, Orders, Payments, Auth, Inquiries, Outlets, Reviews
│   ├── Models/                 # EF Core entities (Product, Order, User, Inquiry, StoreOutlet, ProductReview)
│   ├── Data/AppDbContext.cs    # PostgreSQL context, schema guard & seed data
│   └── Program.cs              # API startup, CORS, OpenAPI & DB initialization
├── .env.example                # Frontend environment template
└── ONBOARDING.md               # This guide
```

---

## 4. Running Locally

### Prerequisites
* **Node.js 20+** (or **Bun**)
* **.NET 10 SDK**
* **PostgreSQL** running on `localhost:5432` (database: `bymoor_coffee`)

### 1. Start the Backend API (Port `5050`)
```bash
dotnet run --project backend
```
* API runs at `http://localhost:5050` (auto-creates tables and seeds products, outlets, and reviews on startup).

### 2. Start the Frontend (Port `8080`)
```bash
npm install
npm run dev
```
* Storefront runs at `http://localhost:8080`.
* *Note:* Even if PostgreSQL or the backend is offline, the frontend gracefully falls back to local catalog/session data so UI work is never blocked.

---

## 5. Key Environment Variables

* **Frontend (`.env`):**
  * `VITE_API_BASE_URL=http://localhost:5050/api`
  * `VITE_RAZORPAY_KEY_ID=<your_razorpay_key_id>`
* **Backend (`backend/appsettings.Development.json` or env vars):**
  * `ConnectionStrings__DefaultConnection`
  * `Razorpay__KeyId` & `Razorpay__KeySecret`
