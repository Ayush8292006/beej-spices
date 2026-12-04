# BEEJ SPICES — Production Website & E-Commerce Front-End

**"Traceable Spices — Jaisa Beej, Waisa Bhavishya."**

A lightweight, mobile-first React + Vite + Tailwind web application for **Beej Spices**, combining D2C spice e-commerce with 7 structured business-partnership landing pages.

---

## 1. Setup & Local Development

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

---

## 2. Folder Structure

```text
├── config/
│   └── site.config.js          # COD rules, shipping slabs, GST, coupons, analytics IDs, FSSAI & contact info
├── public/
│   ├── brand/                  # Official BEEJ logo & favicons (untouched artwork)
│   ├── optimized/              # WebP optimized copies (800px max) of /public images
│   ├── WhatsApp Image *.jpeg   # Original client-supplied product photography (kept untouched)
│   ├── robots.txt
│   └── sitemap.xml
├── src/
│   ├── components/             # Navbar (mega-menu + search), Footer, CartDrawer, ProductCard, MediaFrame, BotanicalIcons
│   ├── config/                 # Re-export of /config/site.config.js
│   ├── context/CartContext.jsx # Persistent bag, coupon evaluation, PIN code checker, EN/HI toggle
│   ├── data/                   # Mock JSON backend layer:
│   │   ├── categories.json       # 9 product categories
│   │   ├── products.json         # All published SKUs, pack variants, prices, stock & labelling fields
│   │   ├── partnerships.json     # 7 partnership landing page datasets
│   │   ├── traceability.json     # 5-step timeline & verifiable demo batch codes
│   │   ├── recipes.json          # Recipes & spice care guides
│   │   └── storiesAndReviews.json# Regional stories, founder story, reviews, commitments & stores
│   ├── pages/                  # Route-split pages (Home, Shop, Product, Cart, Checkout, OrderSuccess, Partner, etc.)
│   ├── styles/tokens.css       # Design system CSS variables (ivory, forest green, gold, earth accents)
│   └── utils/                  # ecommerce.js, seo.js, analytics.js, apiStub.js
├── .env.example
└── index.html
```

---

## 3. How to Edit Catalogue, Prices, Coupons & Shipping

### Add or Edit Products (`src/data/products.json`)
- Only products with `"published": true` appear on the storefront.
- Set `"image"` (WebP in `/public/optimized/...`) and `"fallbackImage"` (original in `/public/...`). Set `"image": null` to show a clean `"Image coming soon"` block.
- Update `"variants"` array to add/remove pack sizes (`100g`, `250g`, `500g`, `1kg`), `price`, `mrp`, `sku`, and per-variant `"stockStatus"` (`"in_stock"`, `"low_stock"`, or `"out_of_stock"`).
- Update `"labelling"` (`ingredients`, `netWeight`, `bestBefore`, `fssai`) for food compliance disclosures.

### Add or Edit Categories (`src/data/categories.json`)
- Add or update entries with `slug`, `name`, `description`, `image`, and `fallbackImage`.

### Edit Coupon Codes, COD Rules, GST & Shipping Slabs (`config/site.config.js`)
- `ecommerce.gstRatePercent`: Default `5` (5% GST breakup extracted or added based on `pricesIncludeGst`).
- `ecommerce.freeShippingThreshold`: Default `499` (INR).
- `ecommerce.cod`: Configure `enabled`, `fee`, `minOrderAmount`, `maxOrderAmount`, and `excludedPinPrefixes`.
- `ecommerce.shippingZones`: Configure PIN prefixes, shipping charges, and estimated delivery days per zone.
- `ecommerce.discountCodes`: Add/toggle promo codes (e.g., `BEEJ10`, `FARMFRESH`).

---

## 4. Client Ownership & Launch Checklist

### Domain, Hosting & Repo Ownership
- [ ] Transfer Git repository and hosting account (Vercel / Netlify / Cloudflare Pages) to Beej Spices' company account.
- [ ] Point `beejse.com` and `www.beejse.com` DNS to hosting provider with automatic HTTPS/SSL.
- [ ] Enable automated weekly backups of product JSON / CMS database.

### Backend Integration Points (`TODO` markers in code)
- [ ] **Payments (`src/pages/CheckoutPage.jsx`)**: Connect Razorpay / Cashfree order creation & webhook verification.
- [ ] **GST Invoicing**: Generate PDF tax invoices on verified payment webhook.
- [ ] **Lead & Enquiry Endpoint (`src/utils/apiStub.js`)**: Implement `POST /api/lead` serverless handler to send email alerts to `ps@beejse.com` and WhatsApp notifications to `+91 85719 04939`.
- [ ] **Analytics (`.env`)**: Set `VITE_GA4_ID`, `VITE_META_PIXEL_ID`, and `VITE_GSC_VERIFICATION` in hosting environment variables.

### Pre-Launch Quality Checklist
- [ ] **Client Content**: Confirm final MRP/prices for placeholder SKUs, full 14-digit FSSAI licence number, store timings, and verified customer reviews.
- [ ] **Legal Review**: Have legal counsel review Privacy Policy, Terms of Use, Shipping Policy, and Cancellation & Returns Policy.
- [ ] **Performance**: Run Lighthouse Mobile audit (target 90+ Performance, Accessibility, Best Practices, SEO).
- [ ] **Accessibility**: Verify keyboard tab navigation, focus outlines, alt text, and `prefers-reduced-motion`.
- [ ] **Responsive**: Verify layout at `360px`, `768px`, `1024px`, and `1440px` with zero horizontal overflow.
