/* =========================================================
   TOYO TOYS — CART SYSTEM (localStorage based, no backend)
   -----------------------------------------------------------
   Cart data is stored in the browser under the key "toyo_cart"
   as an array of { id, qty }. Product details (name, price,
   image) are always looked up fresh from TOYO_PRODUCTS in
   products.js, so prices/names never go stale.

   This file must be loaded AFTER products.js and on every
   page that has a cart icon (i.e. all of them).
========================================================= */

const TOYO_CART_KEY = "toyo_cart";

const ToyoCart = {
  /* ---- low level storage ---- */
  _read() {
    try {
      const raw = localStorage.getItem(TOYO_CART_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  },

  _write(cartArray) {
    localStorage.setItem(TOYO_CART_KEY, JSON.stringify(cartArray));
    ToyoCart._refreshBadge();
  },

  /* ---- public API ---- */
  getItems() {
    // returns full product info merged with qty, skips items whose
    // product may have been removed from the catalog
    const cart = ToyoCart._read();
    return cart
      .map((entry) => {
        const product =
          typeof TOYO_CATALOG !== "undefined"
            ? TOYO_CATALOG.byId(entry.id)
            : null;
        if (!product) return null;
        return { ...product, qty: entry.qty };
      })
      .filter(Boolean);
  },

  addItem(id, qty = 1) {
    const cart = ToyoCart._read();
    const existing = cart.find((item) => item.id === id);
    if (existing) {
      existing.qty += qty;
    } else {
      cart.push({ id, qty });
    }
    ToyoCart._write(cart);
  },

  removeItem(id) {
    const cart = ToyoCart._read().filter((item) => item.id !== id);
    ToyoCart._write(cart);
  },

  setQty(id, qty) {
    const cart = ToyoCart._read();
    const existing = cart.find((item) => item.id === id);
    if (!existing) return;
    if (qty <= 0) {
      ToyoCart.removeItem(id);
      return;
    }
    existing.qty = qty;
    ToyoCart._write(cart);
  },

  clear() {
    ToyoCart._write([]);
  },

  getCount() {
    return ToyoCart._read().reduce((sum, item) => sum + item.qty, 0);
  },

  getTotal() {
    return ToyoCart.getItems().reduce(
      (sum, item) => sum + item.salePrice * item.qty,
      0,
    );
  },

  /* ---- UI helpers ---- */
  _refreshBadge() {
    document.querySelectorAll(".toyo-cart-badge").forEach((badge) => {
      const count = ToyoCart.getCount();
      badge.textContent = count;
      badge.style.display = count > 0 ? "flex" : "none";
    });
  },

  _toast(message) {
    let toast = document.getElementById("toyo-toast");
    if (!toast) {
      toast = document.createElement("div");
      toast.id = "toyo-toast";
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.classList.add("toyo-toast-show");
    clearTimeout(toast._hideTimer);
    toast._hideTimer = setTimeout(() => {
      toast.classList.remove("toyo-toast-show");
    }, 2200);
  },

  _paths() {
    const inPagesDir = /\/pages\//.test(window.location.pathname);
    return {
      imgPrefix: inPagesDir ? "../" : "./",
      cartHref: inPagesDir ? "./cart.html" : "./pages/cart.html",
    };
  },

  _showAddedPopup(product) {
    const { imgPrefix, cartHref } = ToyoCart._paths();

    let overlay = document.getElementById("toyo-added-overlay");
    if (!overlay) {
      overlay = document.createElement("div");
      overlay.id = "toyo-added-overlay";
      overlay.className = "toyo-added-overlay";
      overlay.innerHTML = `
        <div class="toyo-added-card">
          <button class="toyo-added-close-x" type="button" aria-label="Close">&times;</button>
          <div class="toyo-added-check"><i class="fa-solid fa-circle-check"></i></div>
          <div class="toyo-added-product">
            <img id="toyo-added-img" src="" alt="">
            <div>
              <p id="toyo-added-name" class="toyo-added-name"></p>
              <p id="toyo-added-price" class="toyo-added-price"></p>
            </div>
          </div>
          <p class="toyo-added-msg">Added to Cart!</p>
          <div class="toyo-added-actions">
            <button type="button" class="toyo-added-btn-close">CLOSE</button>
            <a href="${cartHref}" class="toyo-added-btn-view">VIEW CART</a>
          </div>
        </div>
      `;
      document.body.appendChild(overlay);

      overlay
        .querySelector(".toyo-added-close-x")
        .addEventListener("click", ToyoCart._hideAddedPopup);
      overlay
        .querySelector(".toyo-added-btn-close")
        .addEventListener("click", ToyoCart._hideAddedPopup);
      overlay.addEventListener("click", function (e) {
        if (e.target === overlay) ToyoCart._hideAddedPopup();
      });
    }

    overlay.querySelector("#toyo-added-img").src = imgPrefix + product.image;
    overlay.querySelector("#toyo-added-img").alt = product.name;
    overlay.querySelector("#toyo-added-name").textContent = product.name;
    overlay.querySelector("#toyo-added-price").textContent =
      `$${product.salePrice}`;

    overlay.classList.add("toyo-added-overlay-show");
    clearTimeout(overlay._autoHideTimer);
    overlay._autoHideTimer = setTimeout(ToyoCart._hideAddedPopup, 4000);
  },

  _hideAddedPopup() {
    const overlay = document.getElementById("toyo-added-overlay");
    if (overlay) overlay.classList.remove("toyo-added-overlay-show");
  },
};

document.addEventListener("DOMContentLoaded", function () {
  ToyoCart._refreshBadge();

  // Wire up every "Add to Cart" button that has a data-id
  document.querySelectorAll("[data-add-to-cart]").forEach((btn) => {
    btn.addEventListener("click", function (e) {
      e.preventDefault();
      const id = this.getAttribute("data-id");
      if (!id) return;
      ToyoCart.addItem(id, 1);
      const product =
        typeof TOYO_CATALOG !== "undefined" ? TOYO_CATALOG.byId(id) : null;
      if (product) {
        ToyoCart._showAddedPopup(product);
      }
    });
  });
});
