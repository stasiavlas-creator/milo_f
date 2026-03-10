# Milo: homedecor

A curated home decor storefront — single-page website that showcases Pinterest-trending products and redirects purchases to Amazon.

## 🗂 Structure

```
milo-homedecor/
├── index.html    ← entire site (images embedded as base64)
└── README.md
```

All product photos and interior images are embedded directly inside `index.html` as base64 — **no separate image files needed**.

## 🚀 Deploy on GitHub Pages

1. Push this repo to GitHub
2. Go to **Settings → Pages**
3. Under *Source* select **Deploy from a branch**
4. Choose `main` branch → `/ (root)` → **Save**
5. Your site will be live at `https://YOUR-USERNAME.github.io/milo-homedecor/`

## 🔧 Before going live — two things to update

### 1. Google Analytics
Open `index.html` and replace both instances of `G-XXXXXXXXXX` with your real Measurement ID.

Find it at: [analytics.google.com](https://analytics.google.com) → Admin → Data Streams → your stream → Measurement ID

```html
<!-- Replace in two places: -->
<script async src="https://www.googletagmanager.com/gtag/js?id=G-XXXXXXXXXX"></script>
...
gtag('config', 'G-XXXXXXXXXX');
```

### 2. Product prices
Search for `$—` in `index.html` and replace each with the real price from Amazon (e.g. `$24.99`).

## 🛍 Products & Amazon links

| Product | Amazon link |
|---|---|
| Cotton Bloom Reed Diffuser | https://amzn.to/4bi5obk |
| Square Linen Table Lamp | https://amzn.to/3N8skSy |
| Chunky Corduroy Pillows (x2) | https://amzn.to/4umpLgl |
| Ceramic Aroma Diffuser | https://amzn.to/3Paces4 |
| No.14 Soy Candle | https://amzn.to/4ulwyH8 |
| Retro Glass Bubble Lamp | https://amzn.to/4bcwy3l |
| Glass & Brass Incense Holder | https://amzn.to/4bhVGWI |
| Abstract Hollow Ceramic Vases (x2) | https://amzn.to/40iNOPA |

## 📱 Features

- Fully responsive (mobile, tablet, desktop)
- Mobile hamburger nav menu
- Google Analytics event tracking on every Buy click
- Scroll-triggered card animations
- All images self-contained — zero external dependencies (except Google Fonts)
