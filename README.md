# 🧸 Toyo Toys

A fully-featured toy e-commerce frontend — built as a static site with real shopping cart, wishlist, checkout, and product search/filter functionality, powered entirely by client-side JavaScript (no backend required).

**Live Demo:** [Add your deployed link here]

---

## ✨ Features

- 🛒 **Shopping Cart** — add, remove, and update quantities, with live cart badge and persistent storage (localStorage)
- ❤️ **Wishlist** — save favorite toys with a single click, move items straight to cart
- 💳 **Checkout Flow** — shipping details form, payment method selection, and order confirmation with a generated order ID
- 🔍 **Search & Filter** — live search by product name, category filter, and sort by price/name/newest
- 📱 **Fully Responsive** — optimized layout for mobile, tablet, and desktop
- 🎨 **53+ Products** across 5 categories: Baby Toys, Boys Toys, Girls Toys, Learning Toys, and New Arrivals
- ⚡ **No Backend Needed** — entire cart/wishlist/order system runs in the browser using localStorage

---

## 🛠️ Tech Stack

- **HTML5 / CSS3** — semantic markup, custom design system
- **Bootstrap 5** — responsive grid and components
- **Vanilla JavaScript (ES6)** — cart, wishlist, checkout, and search/filter logic
- **AOS (Animate On Scroll)** — scroll-triggered animations
- **Font Awesome** — icon library

---

## 📁 Project Structure

```
Toyo-Toys/
├── index.html              # Homepage
├── pages/
│   ├── alltoys.html         # Full product catalog
│   ├── boystoys.html        # Boys toys category
│   ├── girlstoys.html       # Girls toys category
│   ├── babytoys.html        # Baby toys category
│   ├── learningtoys.html    # Learning toys category
│   ├── newarrivals.html     # New arrivals
│   ├── cart.html            # Shopping cart page
│   ├── checkout.html        # Checkout & order confirmation
│   ├── wishlist.html        # Saved/wishlist items
│   ├── aboutus.html
│   └── contactus.html
├── js/
│   ├── products.js          # Central product catalog (single source of truth)
│   ├── cart.js              # Cart logic (add/remove/update, localStorage)
│   ├── cart-page.js         # Cart page rendering
│   ├── wishlist.js          # Wishlist logic
│   ├── wishlist-page.js     # Wishlist page rendering
│   ├── checkout.js          # Checkout form + order confirmation
│   ├── filter-sort.js       # Search, category filter, and sort
│   └── min.js                # Site-wide UI interactions
├── css/
│   └── style.css            # All custom styling
└── img/                      # Product and site images
```

---

## 🚀 Getting Started

This is a static site — no build step or dependencies required.

1. Clone the repository
   ```bash
   git clone https://github.com/eshalasad19/toyo-toys.git
   ```
2. Open `index.html` in your browser — that's it!

For the best experience (so relative paths and localStorage behave correctly), serve it with a local server instead of opening the file directly:
```bash
# Using VS Code Live Server extension, or:
npx serve .
```

---

## 🛒 How the Cart System Works

Since this is a frontend-only project, all cart, wishlist, and order data is stored in the browser's `localStorage`:
- `toyo_cart` — current cart items
- `toyo_wishlist` — saved wishlist items
- `toyo_orders` — order history (created at checkout)

Product data lives in a single file, `js/products.js`, which acts as the source of truth — every page reads from it, so adding or editing a product only requires editing one file.

---

## 📌 Roadmap

- [ ] Add a real backend (Node.js/Express + MongoDB) for persistent orders and an admin panel
- [ ] Payment gateway integration
- [ ] User accounts and order history

---

## 👩‍💻 Author

**Eshal Asad**
- LinkedIn: [linkedin.com/in/eshal-asad](https://linkedin.com/in/eshal-asad)
- GitHub: [@eshalasad19](https://github.com/eshalasad19)

---

## 📄 License

This project is open source and available for learning/portfolio purposes.
