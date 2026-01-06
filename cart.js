// script.js — unified, error-free cart functions

// Helper: get / save cart
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Update cart count badge (sum of qty)
function updateCartCount() {
  const cart = getCart();
  const totalQty = cart.reduce((s, it) => s + (it.qty || 0), 0);
  const badge = document.getElementById("cartCount") || document.getElementById("cart-count") || document.getElementById("cart-count-badge");
  if (badge) badge.innerText = totalQty;
}

// Render the in-page cart box (if present)
function renderCartBox() {
  const cart = getCart();
  const cartBox = document.getElementById("cartBox");
  const totalPriceText = document.getElementById("totalPrice");

  if (!cartBox) return; // nothing to render here

  if (cart.length === 0) {
    cartBox.innerHTML = `<h3 style="text-align:center; color:gray;">Cart is Empty 😔</h3>`;
    if (totalPriceText) totalPriceText.innerText = "0";
    updateCartCount();
    return;
  }

  cartBox.innerHTML = "";
  cart.forEach((item, index) => {
    cartBox.innerHTML += `
      <div class="cart-item" data-index="${index}">
        <img src="${item.image}" alt="${item.name}">
        <span class="cart-name">${item.name} — ₹${item.price}</span>

        <div class="qty-box">
          <button class="qty-btn decrease" data-index="${index}">−</button>
          <span class="qty-value">${item.qty}</span>
          <button class="qty-btn increase" data-index="${index}">+</button>
        </div>

        <button class="remove-btn" data-index="${index}">Remove</button>
      </div>
    `;
  });

  // Attach listeners (delegation is fine but keep simple)
  cartBox.querySelectorAll(".increase").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const i = Number(e.currentTarget.dataset.index);
      changeQty(i, +1);
    });
  });

  cartBox.querySelectorAll(".decrease").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const i = Number(e.currentTarget.dataset.index);
      changeQty(i, -1);
    });
  });

  cartBox.querySelectorAll(".remove-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const i = Number(e.currentTarget.dataset.index);
      removeItem(i);
    });
  });

  // update small total area if present
  if (totalPriceText) {
    const total = cart.reduce((s, it) => s + (it.price * (it.qty || 0)), 0);
    totalPriceText.innerText = total;
  }

  updateCartCount();
}

// Render the cart table (cart.html) if it exists
function loadCartTable() {
  const cart = getCart();
  const tbody = document.querySelector("#cart-table tbody");
  const grandTotalEl = document.getElementById("grand-total");

  if (!tbody || !grandTotalEl) return;

  tbody.innerHTML = "";
  let grandTotal = 0;

  cart.forEach((item, index) => {
    const rowTotal = (item.price || 0) * (item.qty || 0);
    grandTotal += rowTotal;

    tbody.innerHTML += `
      <tr data-index="${index}">
        <td><img src="${item.image}" width="60" alt="${item.name}"> ${item.name}</td>
        <td>₹ ${item.price}</td>
        <td>
          <button class="table-qty-btn" data-index="${index}" data-delta="-1">-</button>
          <span class="table-qty">${item.qty}</span>
          <button class="table-qty-btn" data-index="${index}" data-delta="1">+</button>
        </td>
        <td>₹ ${rowTotal}</td>
        <td><button class="table-remove-btn" data-index="${index}">❌</button></td>
      </tr>
    `;
  });

  grandTotalEl.innerHTML = `<b>Total Amount: ₹ ${grandTotal}</b>`;

  // Attach table listeners
  tbody.querySelectorAll(".table-qty-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const i = Number(e.currentTarget.dataset.index);
      const delta = Number(e.currentTarget.dataset.delta);
      changeQty(i, delta);
    });
  });

  tbody.querySelectorAll(".table-remove-btn").forEach(btn => {
    btn.addEventListener("click", (e) => {
      const i = Number(e.currentTarget.dataset.index);
      removeItem(i);
    });
  });
}

// Change qty helper (positive or negative delta)
function changeQty(index, delta) {
  const cart = getCart();
  if (!cart[index]) return;
  cart[index].qty = (cart[index].qty || 0) + delta;

  if (cart[index].qty <= 0) {
    cart.splice(index, 1);
  }

  saveCart(cart);
  // re-render both views (if present)
  renderCartBox();
  loadCartTable();
}

// Remove item (unified)
function removeItem(index) {
  const cart = getCart();
  if (!cart[index]) return;
  cart.splice(index, 1);
  saveCart(cart);
  renderCartBox();
  loadCartTable();
}

// Public: add product object from any page
// product should be an object: { id, name, price, image }
function addToCart(product) {
  const cart = getCart();
  const exist = cart.find(it => it.id === product.id);

  if (exist) {
    exist.qty = (exist.qty || 0) + 1;
  } else {
    cart.push({ ...product, qty: 1 });
  }

  saveCart(cart);
  renderCartBox();
  loadCartTable();
  // optional small UI feedback:
  // alert("Added to cart!");
}

// run initial render on DOM ready
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();
  renderCartBox();
  loadCartTable();
});
