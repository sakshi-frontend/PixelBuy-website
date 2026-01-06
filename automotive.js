// Products data
let products = [
  // Car Accessories
  {name: "Car Seat Cover", brand: "AutoCraft", category: "Car Accessories", price: 1299, rating: 4.4, image: "https://i.pinimg.com/1200x/99/87/7c/99877c83833510e95ee9e925f1571a8a.jpg"},
  {name: "Car Mobile Holder", brand: "Portronics", category: "Car Accessories", price: 499, rating: 4.2, image: "https://i.pinimg.com/1200x/67/df/9b/67df9b00bf7e2a39025b0b02d14958a5.jpg"},
  {name: "Car Dashboard Perfume", brand: "Godrej Aer", category: "Car Accessories", price: 349, rating: 4.3, image: "https://i.pinimg.com/736x/59/b1/34/59b1348a0d21c4289d78ed511491b863.jpg"},
  {name: "Car Vacuum Cleaner", brand: "Eureka Forbes", category: "Car Accessories", price: 1899, rating: 4.5, image: "https://i.pinimg.com/736x/58/a1/f5/58a1f5f9a72e9b95a7c3b527712a0183.jpg"},
  {name: "Car Sunshade Set", brand: "Auto Hub", category: "Car Accessories", price: 599, rating: 4.1, image: "https://i.pinimg.com/1200x/cc/b9/6f/ccb96f02bc3ceb602f4980f2adb45577.jpg"},

  // Bike Accessories
  {name: "Bike Chain Lube", brand: "Motul", category: "Bike Accessories", price: 699, rating: 4.6, image: "https://i.pinimg.com/736x/61/ca/dd/61cadd750f12f145a34341f0d3ffb810.jpg"},
  {name: "Bike Handle Grip", brand: "TVS", category: "Bike Accessories", price: 299, rating: 4.2, image: "https://i.pinimg.com/1200x/4b/cd/c0/4bcdc00990a9dfe4cc5681299bd9013d.jpg"},
  {name: "Bike Phone Holder", brand: "BOBO", category: "Bike Accessories", price: 799, rating: 4.3, image: "https://i.pinimg.com/1200x/a0/00/49/a0004971d846a5562c4e54642df914ed.jpg"},
  {name: "Premium Bike Cover", brand: "Aura", category: "Bike Accessories", price: 999, rating: 4.4, image: "https://i.pinimg.com/1200x/e2/14/92/e214927f60566e8ba972bfc48208243b.jpg"},
  {name: "Bike Fog Lights", brand: "Hella", category: "Bike Accessories", price: 1499, rating: 4.4, image: "https://i.pinimg.com/1200x/ca/46/8a/ca468a3e7d11735bc595e3d9244a94f7.jpg"},

  // Helmets & Riding Gear
  {name: "Bike Helmet", brand: "Vega", category: "Helmets & Riding Gear", price: 1599, rating: 4.5, image: "https://i.pinimg.com/1200x/53/35/02/533502544bf07ae8e8e9de37c6158a05.jpg"},
  {name: "Riding Gloves", brand: "Studds", category: "Helmets & Riding Gear", price: 799, rating: 4.1, image: "https://i.pinimg.com/1200x/a5/1d/d6/a51dd61f5dc377812e615f1c6a1e31d0.jpg"},
  {name: "Riding Jacket", brand: "Rynox", category: "Helmets & Riding Gear", price: 5499, rating: 4.7, image: "https://i.pinimg.com/1200x/e8/84/ad/e884ad0054abb9f50eff804c04f9fc2a.jpg"},
  {name: "Elbow & Knee Guards Set", brand: "XTS", category: "Helmets & Riding Gear", price: 1999, rating: 4.3, image: "https://i.pinimg.com/1200x/15/31/d1/1531d1d1a3ac49ea6ac699d8a948ad35.jpg"},
  {name: "Riding Boots", brand: "Axor", category: "Helmets & Riding Gear", price: 4799, rating: 4.6, image: "https://i.pinimg.com/1200x/ad/2b/19/ad2b19a39dace5c0c7d9e763fa903c9c.jpg"},

  // Car Care & Cleaning
  {name: "Car Shampoo", brand: "3M", category: "Car Care & Cleaning", price: 549, rating: 4.3, image: "https://i.pinimg.com/1200x/b8/aa/75/b8aa75f1fa73e51ec78eca288ab3f310.jpg"},
  {name: "Microfiber Cleaning Cloth", brand: "Jopasu", category: "Car Care & Cleaning", price: 299, rating: 4.4, image: "https://i.pinimg.com/736x/d8/eb/a9/d8eba91d5e206f4fd5892a64d53cf165.jpg"},
  {name: "Car Tyre Polish", brand: "Formula 1", category: "Car Care & Cleaning", price: 499, rating: 4.2, image: "https://i.pinimg.com/736x/be/7a/0c/be7a0c83f7e075c74b91aebd9326f3b3.jpg"},
  {name: "Car Seat Cover", brand: "AutoCraft", category: "Car Accessories", price: 1299, rating: 4.4, image: "https://i.pinimg.com/1200x/f7/5c/e1/f75ce11d3a54d435c921b105e4dafd52.jpg"},
  {name: "Car Mobile Holder", brand: "Portronics", category: "Car Accessories", price: 499, rating: 4.2, image: "https://i.pinimg.com/1200x/27/06/5f/27065f21b0d832e6b297bc8280236031.jpg"},
  {name: "Car Dashboard Perfume", brand: "Godrej Aer", category: "Car Accessories", price: 349, rating: 4.3, image: "https://i.pinimg.com/1200x/e2/be/ca/e2beca7057a15e62e203dd3f4d42abf8.jpg"},
  {name: "Car Vacuum Cleaner", brand: "Eureka Forbes", category: "Car Accessories", price: 1899, rating: 4.5, image: "https://i.pinimg.com/1200x/ea/b7/4d/eab74dea9c58a56e01a07ce4b937dbc1.jpg"},
  {name: "Car Sunshade Set", brand: "Auto Hub", category: "Car Accessories", price: 599, rating: 4.1, image: "https://i.pinimg.com/1200x/cc/99/db/cc99dbe2f7f45b8f8b645cf740bf5dd2.jpg"},
  {name: "Bike Chain Lube", brand: "Motul", category: "Bike Accessories", price: 699, rating: 4.6, image: "https://i.pinimg.com/736x/c7/bf/06/c7bf0642a9815892c6752e67c6f79495.jpg"},

];

// GET BRANDS
function populateBrands() {
  let brands = [...new Set(products.map(p => p.brand))];
  document.getElementById("brandFilter").innerHTML = `<option value="all">All</option>`;
  brands.forEach(b => {
    document.getElementById("brandFilter").innerHTML += `<option value="${b}">${b}</option>`;
  });
}

// DISPLAY PRODUCTS
function displayProducts(list) {
  let html = "";
  
  list.forEach(p => {
    html += `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="brand">${p.brand}</p>
        <p class="price">₹${p.price}</p>
        <p class="rating">⭐ ${p.rating}</p>
        <div class="btns">
          <button onclick="addToCart('${p.name}', ${p.price}, '${p.image}')">🛒 Add to Cart</button>
          <button onclick="addToWishlist(${p.id}, '${p.name}', ${p.price}, '${p.image}', '${p.brand}', ${p.rating})">❤️ Wishlist</button>
          <button onclick="buyNow(${p.id})">⚡ Buy Now</button>
        </div>
      </div>`;
  });
  
  document.getElementById("productsGrid").innerHTML = html;
}

// FILTER + SORT
function applyFilterSort() {
  let list = [...products];
  
  let cat = document.getElementById("categoryFilter").value;
  if (cat !== "all") list = list.filter(p => p.category === cat);
  
  let br = document.getElementById("brandFilter").value;
  if (br !== "all") list = list.filter(p => p.brand === br);
  
  let pr = document.getElementById("priceFilter").value;
  if (pr !== "all") {
    let [min, max] = pr.split("-").map(Number);
    list = list.filter(p => p.price >= min && p.price <= max);
  }
  
  let sort = document.getElementById("sortSelect").value;
  if (sort === "low") list.sort((a,b) => a.price - b.price);
  if (sort === "high") list.sort((a,b) => b.price - a.price);
  if (sort === "rating") list.sort((a,b) => b.rating - a.rating);
  
  displayProducts(list);
}

// CART FUNCTIONS
function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(name, price, image) {
  let cart = getCart();
  let existing = cart.find(item => item.name === name);
  
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ name, price, image, qty: 1 });
  }
  
  saveCart(cart);
  alert("Added to cart!");
}

function updateCartCount() {
  let cart = getCart();
  let total = cart.reduce((sum, item) => sum + item.qty, 0);
  document.getElementById("cart-count").textContent = total;
}

// WISHLIST FUNCTIONS
function getWishlist() {
  return JSON.parse(localStorage.getItem("wishlist")) || [];
}

function saveWishlist(wishlist) {
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  updateWishlistCount();
}

function addToWishlist(id, name, price, image, brand, rating) {
  let wishlist = getWishlist();
  
  // Convert id to string for comparison
  let productId = String(id);
  let exists = wishlist.find(item => String(item.id) === productId);
  
  if (exists) {
    alert("Already in wishlist!");
  } else {
    wishlist.push({ 
      id: productId, 
      name: name, 
      price: price, 
      image: image, 
      brand: brand, 
      rating: rating 
    });
    saveWishlist(wishlist);
    alert("Added to wishlist!");
  }
}

function updateWishlistCount() {
  let wishlist = getWishlist();
  document.getElementById("wishlistCount").textContent = wishlist.length;
}

function buyNow(id) {
  alert("Proceeding to checkout for product ID: " + id);
}

// INIT
document.getElementById("categoryFilter").onchange = applyFilterSort;
document.getElementById("brandFilter").onchange = applyFilterSort;
document.getElementById("priceFilter").onchange = applyFilterSort;
document.getElementById("sortSelect").onchange = applyFilterSort;

populateBrands();
applyFilterSort();
updateCartCount();
updateWishlistCount();