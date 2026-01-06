// Products data
let products = [
    // --- MAKEUP ---
  { id: 1, name: "Lakme Lipstick", category: "Makeup", brand: "Lakme", price: 299, rating: 4.4, image: "https://i.pinimg.com/736x/ed/a6/1a/eda61a1830c0cdb4bc5ea5d479754df6.jpg" },
  { id: 2, name: "Maybelline Mascara", category: "Makeup", brand: "Maybelline", price: 399, rating: 4.6, image: "https://i.pinimg.com/1200x/03/61/35/0361356a623e67ca3ba8f0374eb8eceb.jpg" },
  { id: 3, name: "Swiss Beauty Eyeshadow Palette", category: "Makeup", brand: "Swiss Beauty", price: 249, rating: 4.2, image: "https://i.pinimg.com/1200x/03/54/e0/0354e06aed74b11dd96077e24f0ae473.jpg" },
  { id: 4, name: "Lakme Kajal", category: "Makeup", brand: "Lakme", price: 199, rating: 4.5, image: "https://i.pinimg.com/1200x/02/51/c6/0251c66e2867689aa79b8660ee330ac3.jpg" },

  // --- SKINCARE ---
  { id: 5, name: "Mamaearth Face Wash", category: "Skincare", brand: "Mamaearth", price: 349, rating: 4.6, image:"https://i.pinimg.com/736x/ad/aa/31/adaa3188270158f525c3d7d35ff6a230.jpg" },
  { id: 6, name: "Cetaphil Moisturizer", category: "Skincare", brand: "Cetaphil", price: 480, rating: 4.7, image: "https://i.pinimg.com/1200x/86/4a/a8/864aa87bd78bc4f662462fd3748f9439.jpg" },
  { id: 7, name: "Minimalist Vitamin C Serum", category: "Skincare", brand: "Minimalist", price: 699, rating: 4.8, image: "https://i.pinimg.com/736x/8f/47/85/8f4785cb87cdd460ce1f17706852fee5.jpg" },
  { id: 8, name: "Plum Green Tea Night Gel", category: "Skincare", brand: "Plum", price: 575, rating: 4.5, image: "https://i.pinimg.com/736x/84/d3/38/84d338498b2f44765708d353fdd0e808.jpg" },
  { id: 9, name: "Nivea Soft Light Moisturizer", category: "Skincare", brand: "Nivea", price: 180, rating: 4.4, image: "https://i.pinimg.com/1200x/f3/0d/8f/f30d8ff519c5877fa62d797cc7ecc88c.jpg" },

  // --- HAIRCARE ---
  { id: 10, name: "L'Oreal Shampoo", category: "Haircare", brand: "L'Oreal", price: 549, rating: 4.3, image: "https://i.pinimg.com/736x/7e/70/f7/7e70f70d36037470fb214c2f11d17d59.jpg" },
  { id: 11, name: "Dove Hair Fall Rescue Shampoo", category: "Haircare", brand: "Dove", price: 299, rating: 4.5, image: "https://i.pinimg.com/736x/94/c5/52/94c552d43b8fdc7c2567ae632bc21dcc.jpg" },
  { id: 12, name: "WOW Onion Black Seed Oil Shampoo", category: "Haircare", brand: "WOW", price: 449, rating: 4.4, image: "https://i.pinimg.com/1200x/45/aa/20/45aa20425dce27751449033d4ee26cbf.jpg" },
  { id: 13, name: "Tresemme Keratin Conditioner", category: "Haircare", brand: "Tresemme", price: 350, rating: 4.6, image: "https://i.pinimg.com/736x/a1/64/df/a164df4cc189f09fc82d01f7b4c1e592.jpg" },
  { id: 14, name: "Mamaearth Onion Hair Oil", category: "Haircare", brand: "Mamaearth", price: 599, rating: 4.7, image: "https://i.pinimg.com/736x/b7/33/43/b73343f30bdcdf219dfb90d1efb99b1a.jpg" },

  // --- WELLNESS ---
  { id: 15, name: "Biotin Hair Gummies", category: "Wellness", brand: "HK Vitals", price: 699, rating: 4.5, image: "https://i.pinimg.com/1200x/f6/46/56/f646566083af65d985d2b3e255d1a974.jpg" },
  { id: 16, name: "MuscleBlaze Multivitamin", category: "Wellness", brand: "MuscleBlaze", price: 749, rating: 4.4, image: "https://i.pinimg.com/736x/d4/8c/ea/d48cea7c00fcbde415328971b239fb08.jpg" },
  { id: 17, name: "Nutrabox Apple Cider Vinegar", category: "Wellness", brand: "Nutrabox", price: 349, rating: 4.1, image: "https://i.pinimg.com/1200x/17/84/f4/1784f416de3c53edfb3ff3d69009ba09.jpg" },
  { id: 18, name: "Fast&Up Vitamin C", category: "Wellness", brand: "Fast&Up", price: 599, rating: 4.7, image: "https://i.pinimg.com/736x/ca/88/b4/ca88b4c208d7aeee809f9221ee5fe5f8.jpg" },

  // --- EXTRA MAKEUP & SKINCARE ---
  { id: 19, name: "Blue Heaven Primer", category: "Makeup", brand: "Blue Heaven", price: 250, rating: 4.3, image: "https://i.pinimg.com/1200x/b7/91/ba/b791ba2af7200bb6b77a353147f845fd.jpg" },
  { id: 20, name: "Dot & Key Sunscreen", category: "Skincare", brand: "Dot & Key", price: 445, rating: 4.8, image: "https://i.pinimg.com/736x/68/f3/79/68f3791801082228ddaf13065315f1e8.jpg" },
  { id: 21, name: "Mamaearth Ubtan Face Pack", category: "Skincare", brand: "Mamaearth", price: 349, rating: 4.2, image: "https://i.pinimg.com/1200x/84/57/15/8457150cdba1a65e54b75581e588c425.jpg" },
  { id: 22, name: "Tresemme Hair Serum", category: "Haircare", brand: "Tresemme", price: 350, rating: 4.5, image: "https://i.pinimg.com/1200x/7f/93/ed/7f93ede60be1251f1c79a02c2f4952d7.jpg" },
  { id: 23, name: "Plix Glowing Skin Gummies", category: "Wellness", brand: "Plix", price: 799, rating: 4.6, image: "https://i.pinimg.com/1200x/98/a1/0e/98a10eb229ce6e65f636fea04333844c.jpg" },
  { id: 23, name: "Phlips hair dryer", category: "Haircare", brand: "Plix", price: 799, rating: 4.6, image: "https://i.pinimg.com/1200x/b3/87/25/b38725c04e469da6495b42d57b6964b3.jpg" },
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