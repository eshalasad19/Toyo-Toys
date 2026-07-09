/* =========================================================
   TOYO TOYS — WISHLIST SYSTEM (localStorage based)
   -----------------------------------------------------------
   Saved product ids are stored under "toyo_wishlist" as a
   simple array of ids. Product details are always looked up
   fresh from TOYO_PRODUCTS in products.js.

   Must be loaded AFTER products.js.
========================================================= */

const TOYO_WISHLIST_KEY = "toyo_wishlist";

const ToyoWishlist = {

  _read() {
    try {
      const raw = localStorage.getItem(TOYO_WISHLIST_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch (e) {
      return [];
    }
  },

  _write(idsArray) {
    localStorage.setItem(TOYO_WISHLIST_KEY, JSON.stringify(idsArray));
    ToyoWishlist._refreshBadge();
    ToyoWishlist._refreshHeartIcons();
  },

  getItems() {
    const ids = ToyoWishlist._read();
    return ids
      .map(id => (typeof TOYO_CATALOG !== "undefined" ? TOYO_CATALOG.byId(id) : null))
      .filter(Boolean);
  },

  isSaved(id) {
    return ToyoWishlist._read().includes(id);
  },

  toggle(id) {
    const ids = ToyoWishlist._read();
    const idx = ids.indexOf(id);
    if (idx === -1) {
      ids.push(id);
      ToyoWishlist._write(ids);
      return true; // now saved
    } else {
      ids.splice(idx, 1);
      ToyoWishlist._write(ids);
      return false; // now removed
    }
  },

  remove(id) {
    const ids = ToyoWishlist._read().filter(i => i !== id);
    ToyoWishlist._write(ids);
  },

  getCount() {
    return ToyoWishlist._read().length;
  },

  /* ---- UI helpers ---- */
  _refreshBadge() {
    document.querySelectorAll(".toyo-wishlist-badge").forEach(badge => {
      const count = ToyoWishlist.getCount();
      badge.textContent = count;
      badge.style.display = count > 0 ? "flex" : "none";
    });
  },

  _refreshHeartIcons() {
    document.querySelectorAll(".toyo-wishlist-heart").forEach(heart => {
      const id = heart.getAttribute("data-id");
      if (ToyoWishlist.isSaved(id)) {
        heart.classList.add("toyo-wishlist-heart-active");
      } else {
        heart.classList.remove("toyo-wishlist-heart-active");
      }
    });
  },
};

document.addEventListener("DOMContentLoaded", function () {
  ToyoWishlist._refreshBadge();
  ToyoWishlist._refreshHeartIcons();

  document.querySelectorAll(".toyo-wishlist-heart").forEach(heart => {
    heart.addEventListener("click", function (e) {
      e.preventDefault();
      e.stopPropagation();
      const id = this.getAttribute("data-id");
      if (!id) return;
      ToyoWishlist.toggle(id);
    });
  });
});