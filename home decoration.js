// Products data
let products = [
  {id:1, name:"Wooden Coffee Table", category:"Furniture", brand:"UrbanWood", price:5499, rating:4.4,
   image:"https://i.pinimg.com/736x/6a/68/e4/6a68e442c1fcbe5fde29c0b240aa32db.jpg"},

  {id:2, name:"Modern Sofa Chair", category:"Furniture", brand:"RoyalOak", price:8999, rating:4.6,
   image:"https://i.pinimg.com/1200x/ab/f9/b8/abf9b8faa5be1797b0044f2b43160045.jpg"},

  // Lighting
  {id:3, name:"LED Hanging Lamp", category:"Lighting", brand:"LightCraft", price:1299, rating:4.2,
   image:"https://i.pinimg.com/736x/bb/25/da/bb25da281d9f70d9407de9c4b9eec541.jpg"},

  {id:4, name:"Vintage Wall Light", category:"Lighting", brand:"GlowNest", price:1599, rating:4.0,
   image:"https://i.pinimg.com/736x/60/2c/79/602c79cf16d0cfa85454025bd2c9d4e9.jpg"},

  // Wall Decor
  {id:5, name:"Abstract Wall Art", category:"Wall Decor", brand:"ArtLab", price:999, rating:4.5,
   image:"https://i.pinimg.com/736x/7a/0c/3a/7a0c3af9f8f2185a93a3700bf5de8784.jpg"},

  {id:6, name:"Metal Wall Clock", category:"Wall Decor", brand:"TimeEra", price:1299, rating:4.3,
   image:"https://i.pinimg.com/1200x/2b/10/6c/2b106c2b7bd2a6bcec04c655ed2f802e.jpg"},

  // Kitchen
  {id:7, name:"Ceramic Bowl Set", category:"Kitchen", brand:"ClayCraft", price:799, rating:4.2,
   image:"https://i.pinimg.com/1200x/14/4a/09/144a09991af840fda24d597290bb30d0.jpg"},

  {id:8, name:"Serving Tray", category:"Kitchen", brand:"HomeEssentials", price:599, rating:4.1,
   image:"https://i.pinimg.com/1200x/a8/70/03/a87003cf930e9db1e5d5b280d8ff06fb.jpg"},

  // Decor
  {id:9, name:"Decorative Flower Vase", category:"Decor", brand:"BloomCraft", price:699, rating:4.3,
   image:"https://i.pinimg.com/736x/f5/1b/34/f51b34d63f5e22a6a5e1f757300f19ab.jpg"},

  {id:10, name:"Marble Ganesh Idol", category:"Decor", brand:"DivineArts", price:1499, rating:4.8,
   image:"https://i.pinimg.com/1200x/98/12/b6/9812b6f1a303598f825015c85eb209f3.jpg"},

  // Plants
  {id:11, name:"Indoor Bonsai Plant", category:"Plants", brand:"GreenLeaf", price:799, rating:4.4,
   image:"https://i.pinimg.com/736x/91/be/43/91be432b79edab066a5a491784c013a7.jpg"},

  {id:12, name:"Artificial Plant Set", category:"Plants", brand:"LeafyDecor", price:999, rating:4.2,
   image:"https://i.pinimg.com/1200x/5b/57/e3/5b57e350157acf16d4a18769ab7675cc.jpg"},
   {id:3, name:"Wadrobe ", category:"Lighting", brand:"LightCraft", price:1299, rating:4.2,
   image:"https://i.pinimg.com/736x/c6/c2/7c/c6c27c8cc581825df80df278837c5214.jpg"},

  {id:4, name:"Sofa set", category:"Lighting", brand:"GlowNest", price:1599, rating:4.0,
   image:"https://i.pinimg.com/1200x/2a/8a/27/2a8a27f388d4c580b5a15d0bbab22611.jpg"},
   {id:3, name:"Bed", category:"Bed", brand:"LightCraft", price:1299, rating:4.2,
   image:"https://i.pinimg.com/1200x/a9/9e/f3/a99ef308e2368458afa18be795216dfb.jpg"},

  {id:4, name:"Marble swami samarth Idol", category:"Lighting", brand:"GlowNest", price:1599, rating:4.0,
   image:"https://i.pinimg.com/736x/25/c9/a7/25c9a77d803721ef00f7d8b7f7027ea3.jpg"},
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