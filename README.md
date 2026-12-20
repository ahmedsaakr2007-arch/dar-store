# دار — Dar storefront

A static Arabic (RTL) storefront for a fictional perfume and skincare shop.
Plain HTML, CSS and vanilla JavaScript: no build step, no backend, no tracking.

## Run it

```
python3 -m http.server 8080
```

Then open http://localhost:8080/.

## What is in the cart

Cart, wishlist and orders live in the visitor's own browser (`localStorage`).
Nothing is sent anywhere. The electronic payment option is a simulation and never
asks for card details. Every place where a visitor could act on a simulated order
says so in one quiet line.

## Structure

```
index.html          one page, client-side views (home, shop, product, checkout, confirm, track, info)
styles.css          base views and components
editorial.css       storefront theme and campaign motion
js/app.js           catalog, cart, checkout, tracking
js/catalogue.js     20 added products with per-photo source links
js/editorial.js     campaign controls
assets/             photography (Pexels, see CREDITS.md), self-hosted fonts, favicon
vercel.json         security headers (CSP, HSTS, frame, referrer, permissions) and cache rules
```

## Deploy

Static site on Vercel, connected to this repository: `master` is the production branch. Use a separate branch for a Vercel preview before merging.
