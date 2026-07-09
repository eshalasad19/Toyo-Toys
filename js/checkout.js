/* =========================================================
   TOYO TOYS — CHECKOUT (frontend-only simulation)
   -----------------------------------------------------------
   No backend/payment gateway. On "Place Order":
     1. Validates the shipping form
     2. Builds an order object and saves it to localStorage
        under "toyo_orders" (so a simple order-history page
        could be added later if ever needed)
     3. Clears the cart
     4. Shows an on-page order confirmation with a generated
        Order ID
========================================================= */

const TOYO_ORDERS_KEY = "toyo_orders";

function toyoGenerateOrderId() {
  const rand = Math.floor(1000 + Math.random() * 9000);
  return `TOYO-${Date.now().toString().slice(-6)}${rand}`;
}

function toyoRenderCheckoutSummary() {
  const items = ToyoCart.getItems();
  const formView = document.getElementById("toyo-checkout-form-view");
  const emptyView = document.getElementById("toyo-checkout-empty");

  if (!items.length) {
    formView.style.display = "none";
    emptyView.style.display = "block";
    return false;
  }

  formView.style.display = "block";
  emptyView.style.display = "none";

  const itemsBox = document.getElementById("toyo-checkout-items");
  itemsBox.innerHTML = "";

  let count = 0;
  let total = 0;

  items.forEach((item) => {
    const subtotal = item.salePrice * item.qty;
    count += item.qty;
    total += subtotal;

    const row = document.createElement("div");
    row.className = "toyo-checkout-mini-row";
    row.innerHTML = `
      <span>${item.name} <b>x${item.qty}</b></span>
      <span>$${subtotal}</span>
    `;
    itemsBox.appendChild(row);
  });

  document.getElementById("toyo-co-count").textContent = count;
  document.getElementById("toyo-co-subtotal").textContent = `$${total}`;
  document.getElementById("toyo-co-total").textContent = `$${total}`;

  return true;
}

function toyoSaveOrder(order) {
  let orders = [];
  try {
    orders = JSON.parse(localStorage.getItem(TOYO_ORDERS_KEY)) || [];
  } catch (e) {
    orders = [];
  }
  orders.push(order);
  localStorage.setItem(TOYO_ORDERS_KEY, JSON.stringify(orders));
}

function toyoShowConfirmation(order) {
  document.getElementById("toyo-checkout-form-view").style.display = "none";
  document.getElementById("toyo-checkout-empty").style.display = "none";
  const confView = document.getElementById("toyo-order-confirmation");
  confView.style.display = "block";

  document.getElementById("toyo-conf-name").textContent = order.customer.name;
  document.getElementById("toyo-conf-orderid").textContent = order.orderId;
  document.getElementById("toyo-conf-total").textContent = `$${order.total}`;
  document.getElementById("toyo-conf-address").textContent =
    `${order.customer.address}, ${order.customer.city}${order.customer.postal ? " - " + order.customer.postal : ""}`;

  const itemsBox = document.getElementById("toyo-conf-items");
  itemsBox.innerHTML = "";
  order.items.forEach((item) => {
    const row = document.createElement("div");
    row.className = "toyo-checkout-mini-row";
    row.innerHTML = `
      <span>${item.name} <b>x${item.qty}</b></span>
      <span>$${item.salePrice * item.qty}</span>
    `;
    itemsBox.appendChild(row);
  });

  confView.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toyoValidateCheckoutForm() {
  const requiredFields = [
    "toyo-cf-name",
    "toyo-cf-phone",
    "toyo-cf-email",
    "toyo-cf-address",
    "toyo-cf-city",
  ];
  let valid = true;

  requiredFields.forEach((id) => {
    const field = document.getElementById(id);
    if (!field.value.trim()) {
      field.classList.add("toyo-field-error");
      valid = false;
    } else {
      field.classList.remove("toyo-field-error");
    }
  });

  const emailField = document.getElementById("toyo-cf-email");
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (emailField.value.trim() && !emailPattern.test(emailField.value.trim())) {
    emailField.classList.add("toyo-field-error");
    valid = false;
  }

  return valid;
}

document.addEventListener("DOMContentLoaded", function () {
  const hasItems = toyoRenderCheckoutSummary();
  if (!hasItems) return;

  const form = document.getElementById("toyo-checkout-form");
  form.addEventListener("submit", function (e) {
    e.preventDefault();

    if (!toyoValidateCheckoutForm()) {
      return;
    }

    const items = ToyoCart.getItems();
    const total = ToyoCart.getTotal();
    const paymentMethod = document.querySelector(
      'input[name="toyo-payment"]:checked',
    ).value;

    const order = {
      orderId: toyoGenerateOrderId(),
      date: new Date().toISOString(),
      customer: {
        name: document.getElementById("toyo-cf-name").value.trim(),
        phone: document.getElementById("toyo-cf-phone").value.trim(),
        email: document.getElementById("toyo-cf-email").value.trim(),
        address: document.getElementById("toyo-cf-address").value.trim(),
        city: document.getElementById("toyo-cf-city").value.trim(),
        postal: document.getElementById("toyo-cf-postal").value.trim(),
        notes: document.getElementById("toyo-cf-notes").value.trim(),
      },
      paymentMethod,
      items,
      total,
    };

    toyoSaveOrder(order);
    ToyoCart.clear();
    toyoShowConfirmation(order);
  });
});
