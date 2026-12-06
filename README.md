# Breaux Records

A static vinyl-shop demo site: browse records, search, add to cart, apply a promo code, and check out. Built with plain HTML, CSS and JavaScript, no build step.

**Live demo:** https://YOUR-USERNAME.github.io/breaux-records/

## Features
- Product catalog with best sellers and fresh drops
- Live search suggestions
- Cart, promo code and simulated checkout
- Sign up / log in (stored in the browser only)

## Run locally
Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit http://localhost:8000.

## Structure
```
index.html
css/style.css
js/main.js
images/
```

## Notes
This is a demo. Accounts, carts and orders are saved in the visitor's browser (localStorage) and no payment is processed.
