/* =========================================================
   Renders the wishlist grid on pages/wishlist.html
   Depends on: products.js, cart.js, wishlist.js
========================================================= */

function toyoRenderWishlistPage() {
  const items = ToyoWishlist.getItems();
  const filledEl = document.getElementById("toyo-wishlist-filled");
  const emptyEl = document.getElementById("toyo-wishlist-empty");
  const grid = document.getElementById("toyo-wishlist-grid");

  if (!items.length) {
    filledEl.style.display = "none";
    emptyEl.style.display = "block";
    return;
  }

  filledEl.style.display = "block";
  emptyEl.style.display = "none";
  grid.innerHTML = "";

  items.forEach(item => {
    const card = document.createElement("div");
    card.className = "toyo-wishlist-card";
    card.innerHTML = `
      <img src="../${item.image}" alt="${item.name}">
      <p class="toyo-cart-product-name">${item.name}</p>
      <p class="toyo-wishlist-card-price">$${item.salePrice}</p>
      <div class="toyo-wishlist-card-actions">
        <button class="toyo-wishlist-add-cart" data-id="${item.id}">ADD TO CART</button>
        <button class="toyo-wishlist-remove" data-id="${item.id}"><i class="fa-solid fa-trash"></i></button>
      </div>
    `;
    grid.appendChild(card);
  });
}

document.addEventListener("DOMContentLoaded", function () {
  toyoRenderWishlistPage();

  document.getElementById("toyo-wishlist-grid").addEventListener("click", function (e) {
    const addBtn = e.target.closest(".toyo-wishlist-add-cart");
    const removeBtn = e.target.closest(".toyo-wishlist-remove");

    if (addBtn) {
      const id = addBtn.getAttribute("data-id");
      ToyoCart.addItem(id, 1);
      const product = TOYO_CATALOG.byId(id);
      ToyoWishlist.remove(id);
      toyoRenderWishlistPage();
      if (product) ToyoCart._showAddedPopup(product);
    }

    if (removeBtn) {
      const id = removeBtn.getAttribute("data-id");
      ToyoWishlist.remove(id);
      toyoRenderWishlistPage();
    }
  });
});