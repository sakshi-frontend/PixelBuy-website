// Products data
let products = [
 // Baby Clothes
  { id: 101, name: "Baby Cotton Onesie (0-6M)", category: "Baby Clothes", brand: "LittlePeach", price: 399, rating: 4.5, image: "https://i.pinimg.com/1200x/48/53/13/485313a5dd959b287db72d5a9af473b7.jpg" },
  { id: 102, name: "Baby Romper (6-12M)", category: "Baby Clothes", brand: "TinyTogs", price: 549, rating: 4.6, image: "https://i.pinimg.com/1200x/76/8f/a7/768fa701fd96ef08779e52abea3f6dbf.jpg" },
  { id: 103, name: "Baby Sweater Knit (12-24M)", category: "Baby Clothes", brand: "CuddleCare", price: 799, rating: 4.4, image: "https://i.pinimg.com/1200x/37/71/09/377109c74d05e6aacb2df1940790fb80.jpg" },

  // Baby Footwear
  { id: 104, name: "Soft Baby Booties (0-6M)", category: "Baby Footwear", brand: "TinyToes", price: 299, rating: 4.3, image: "https://i.pinimg.com/1200x/45/fa/4a/45fa4aa710e7a168e8d746052f51b52a.jpg" },
  { id: 105, name: "First Walker Shoes", category: "Baby Footwear", brand: "FirstSteps", price: 999, rating: 4.5, image: "https://i.pinimg.com/1200x/72/49/f2/7249f22818e7d4059bffbcfd140a072e.jpg" },

  // Baby Toys
  { id: 106, name: "Soft Rattle Set", category: "Baby Toys", brand: "PlayMates", price: 199, rating: 4.2, image: "https://i.pinimg.com/1200x/4c/93/c9/4c93c9d541e1148a3a214e5fe181210a.jpg" },
  { id: 107, name: "Activity Gym Play Mat", category: "Baby Toys", brand: "LittlePlay", price: 1299, rating: 4.6, image: "https://i.pinimg.com/1200x/e5/68/32/e568322c593238da746d71ff5bb840a3.jpg" },
  { id: 108, name: "Stacking Cups Toy", category: "Baby Toys", brand: "SmartKids", price: 249, rating: 4.4, image: "https://i.pinimg.com/1200x/2a/f8/00/2af800cdf3536b2d5ca418d18fa8f8ce.jpg" },

  // Baby Diapers
  { id: 109, name: "SuperDry Baby Diapers - M (40 pcs)", category: "Diapers", brand: "BabyDry", price: 499, rating: 4.3, image: "https://i.pinimg.com/1200x/b9/d2/45/b9d245e6eea13b977f9c4268be4e5d76.jpg" },
  { id: 110, name: "UltraComfort Diapers - L (36 pcs)", category: "Diapers", brand: "SoftNJoy", price: 649, rating: 4.5, image: "https://i.pinimg.com/736x/7e/de/30/7ede302677ca9d2883276640e191b464.jpg" },

  // Baby Wipes
  { id: 111, name: "Gentle Baby Wipes (80)", category: "Wipes", brand: "PureWipe", price: 129, rating: 4.4, image:"https://i.pinimg.com/1200x/16/c3/8e/16c38e63210d00d45f0235cc473a8e03.jpg" },
  { id: 112, name: "Aloe Vera Wipes (72)", category: "Wipes", brand: "GreenCare", price: 149, rating: 4.2, image: "https://i.pinimg.com/1200x/92/97/9f/92979f06e4d28ae6490941dea62e4404.jpg" },

  // Baby Food & Formula
  { id: 113, name: "Organic Rice Cereal (200g)", category: "Baby Food & Formula", brand: "NutriBaby", price: 349, rating: 4.6, image: "https://i.pinimg.com/736x/4d/39/43/4d39433b8625cef692240f2e25752f41.jpg" },
  { id: 114, name: "Infant Formula Stage 1 (400g)", category: "Baby Food & Formula", brand: "HappyKids", price: 799, rating: 4.4, image: "https://i.pinimg.com/736x/37/59/0d/37590d0236e3e1f97598ffdc320c589f.jpg" },
  { id: 115, name: "Fruit Puree Pouches (4pcs)", category: "Baby Food & Formula", brand: "FruitNibbles", price: 199, rating: 4.3, image: "https://i.pinimg.com/736x/bf/91/fb/bf91fb0d4d21117681f681f8fb149910.jpg" },

  // Baby Accessories
  { id: 116, name: "Feeding Bottle (150ml)", category: "Accessories", brand: "TinySip", price: 249, rating: 4.2, image: "https://i.pinimg.com/736x/af/94/a2/af94a2c9af8e14fc6a9f1448f1c43b28.jpg" },
  { id: 117, name: "Silicone Bib (2pcs)", category: "Accessories", brand: "EasyMeals", price: 199, rating: 4.1, image: "https://i.pinimg.com/1200x/9e/3e/0c/9e3e0cb82e2ea87eb9df798ddddad32a.jpg" },
  { id: 118, name: "Baby Nail Cutter Kit", category: "Accessories", brand: "CarePlus", price: 149, rating: 4.0, image: "https://i.pinimg.com/1200x/f0/76/48/f07648e7a2732fdac90c0be594bb80a8.jpg" },

  // Baby Skin & Hair Care
  { id: 119, name: "Tear-Free Baby Shampoo", category: "Skin & Hair Care", brand: "BabySoft", price: 199, rating: 4.5, image: "https://i.pinimg.com/1200x/4d/2a/49/4d2a49f08b5cc25cc2301266fd345855.jpg" },
  { id: 120, name: "Gentle Baby Lotion 200ml", category: "Skin & Hair Care", brand: "SoftGlow", price: 249, rating: 4.4, image: "https://i.pinimg.com/1200x/35/88/c9/3588c9db16e18680b1dd81bfe92c9008.jpg" },
  { id: 121, name: "Diaper Rash Cream 50g", category: "Skin & Hair Care", brand: "HealDerm", price: 179, rating: 4.6, image: "https://i.pinimg.com/736x/fc/eb/fb/fcebfb614da7f907217bbdcf3681dbc1.jpg" },

  // Baby Essentials (Bottles, bibs etc) - extras to make 24
  { id: 122, name: "Portable Baby Bottle Warmer", category: "Essentials", brand: "WarmEase", price: 1299, rating: 4.3, image: "https://i.pinimg.com/736x/0e/7a/c3/0e7ac317665785c722b01230637704e7.jpg" },
  { id: 123, name: "Soft Hooded Towel", category: "Essentials", brand: "BathBuddy", price: 499, rating: 4.4, image: "https://i.pinimg.com/1200x/31/83/15/3183151d0270b5c10533e343c10d3f14.jpg" },
  { id: 123, name: "Soft Toys", category: "Toy", brand: "BathBuddy", price: 499, rating: 4.4, image: "https://i.pinimg.com/1200x/4c/28/bb/4c28bb3e1863b206c0bcb0f86080282c.jpg" }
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