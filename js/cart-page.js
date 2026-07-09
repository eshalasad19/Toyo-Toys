/* =========================================================
   Renders the cart table on pages/cart.html
   Depends on: products.js, cart.js (must load before this file)
========================================================= */

function toyoRenderCartPage() {
  const items = ToyoCart.getItems();
  const filledEl = document.getElementById("toyo-cart-filled");
  const emptyEl = document.getElementById("toyo-cart-empty");
  const body = document.getElementById("toyo-cart-body");

  if (!items.length) {
    filledEl.style.display = "none";
    emptyEl.style.display = "block";
    return;
  }

  filledEl.style.display = "block";
  emptyEl.style.display = "none";
  body.innerHTML = "";

  let totalCount = 0;
  let totalPrice = 0;

  items.forEach(item => {
    const subtotal = item.salePrice * item.qty;
    totalCount += item.qty;
    totalPrice += subtotal;

    const row = document.createElement("tr");
    row.innerHTML = `
      <td>
        <div style="display:flex; align-items:center; gap:14px;">
          <img class="toyo-cart-row-img" src="../${item.image}" alt="${item.name}">
          <span class="toyo-cart-product-name">${item.name}</span>
        </div>
      </td>
      <td>$${item.salePrice}</td>
      <td>
        <div class="toyo-qty-control">
          <button data-action="decrease" data-id="${item.id}">−</button>
          <span>${item.qty}</span>
          <button data-action="increase" data-id="${item.id}">+</button>
        </div>
      </td>
      <td>$${subtotal}</td>
      <td><button class="toyo-remove-btn" data-action="remove" data-id="${item.id}"><i class="fa-solid fa-trash"></i></button></td>
    `;
    body.appendChild(row);
  });

  document.getElementById("toyo-summary-count").textContent = totalCount;
  document.getElementById("toyo-summary-subtotal").textContent = `$${totalPrice}`;
  document.getElementById("toyo-summary-total").textContent = `$${totalPrice}`;
}

document.addEventListener("DOMContentLoaded", function () {
  toyoRenderCartPage();

  document.getElementById("toyo-cart-body").addEventListener("click", function (e) {
    const btn = e.target.closest("button[data-action]");
    if (!btn) return;
    const id = btn.getAttribute("data-id");
    const action = btn.getAttribute("data-action");
    const current = ToyoCart.getItems().find(i => i.id === id);
    if (!current) return;

    if (action === "increase") {
      ToyoCart.setQty(id, current.qty + 1);
    } else if (action === "decrease") {
      ToyoCart.setQty(id, current.qty - 1);
    } else if (action === "remove") {
      ToyoCart.removeItem(id);
    }
    toyoRenderCartPage();
  });
});
