// Get wishlist from localStorage
function getWishlist() {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
}

// Save wishlist to localStorage
function saveWishlist(wishlist) {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  updateWishlistCount();
}

// Get cart from localStorage
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

// Save cart to localStorage
function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

// Update wishlist count in header
function updateWishlistCount() {
  const wishlist = getWishlist();
  document.getElementById("wishlistCount").textContent = wishlist.length;
}

// Update cart count in header
function updateCartCount() {
  const cart = getCart();
  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = totalQty;
}

// Display wishlist items
function displayWishlist() {
  const wishlist = getWishlist();
  const emptyState = document.getElementById("emptyState");
  const wishlistGrid = document.getElementById("wishlistGrid");

  if (wishlist.length === 0) {
    emptyState.style.display = "block";
    wishlistGrid.style.display = "none";
  } else {
    emptyState.style.display = "none";
    wishlistGrid.style.display = "grid";
    
    wishlistGrid.innerHTML = "";
    
    wishlist.forEach((item) => {
      const itemHTML = `
        <div class="wishlist-item">
          <button class="remove-btn" data-id="${item.id}">×</button>
          <img src="${item.image}" alt="${item.name}">
          <h3>${item.name}</h3>
          <p class="brand">${item.brand}</p>
          <p class="price">₹${item.price.toLocaleString()}</p>
          <p class="rating">⭐ ${item.rating}</p>
          <div class="wishlist-actions">
            <button class="btn-cart" data-id="${item.id}" data-name="${item.name}" data-price="${item.price}" data-image="${item.image}">🛒 Add to Cart</button>
            <button class="btn-buy" data-id="${item.id}">⚡ Buy Now</button>
          </div>
        </div>
      `;
      wishlistGrid.innerHTML += itemHTML;
    });
    
    // Attach event listeners after rendering
    attachRemoveListeners();
    attachCartListeners();
  }
}

// Remove item from wishlist
function attachRemoveListeners() {
  document.querySelectorAll(".remove-btn").forEach((btn) => {
    btn.addEventListener("click", function() {
      const id = this.getAttribute("data-id");
      let wishlist = getWishlist();
      
      wishlist = wishlist.filter(item => item.id !== id);
      
      saveWishlist(wishlist);
      displayWishlist();
      
      // Show confirmation
      alert("Removed from wishlist!");
    });
  });
}

// Add to cart from wishlist
function attachCartListeners() {
  document.querySelectorAll(".btn-cart").forEach((btn) => {
    btn.addEventListener("click", function() {
      const name = this.getAttribute("data-name");
      const price = parseFloat(this.getAttribute("data-price"));
      const image = this.getAttribute("data-image");
      
      let cart = getCart();
      let existing = cart.find(item => item.name === name);
      
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, image, qty: 1 });
      }
      
      saveCart(cart);
      alert("Added to cart!");
    });
  });
}

// Initialize page
updateWishlistCount();
updateCartCount();
displayWishlist();