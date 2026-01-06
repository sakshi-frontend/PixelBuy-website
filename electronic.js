// Products data
let products = [
  // Phones
  {id:1, name:"iPhone 15", category:"Phones", brand:"Apple", price:79999, rating:4.5, image:"https://i.pinimg.com/736x/7e/f6/02/7ef602c6b66304adc65fdfc3afa8cb15.jpg"},
  {id:2, name:"Samsung Galaxy S23", category:"Phones", brand:"Samsung", price:69999, rating:4.3, image:"https://i.pinimg.com/736x/5d/dd/cf/5dddcffd34880bf32202cd71ebb60066.jpg"},
  {id:3, name:"OnePlus 11", category:"Phones", brand:"OnePlus", price:59999, rating:4.4, image:"https://i.pinimg.com/736x/c3/e7/8d/c3e78d4556b53cbd0cb4102caf086ddb.jpg"},
  {id:4, name:"Realme GT 3", category:"Phones", brand:"Realme", price:39999, rating:4.0, image:"https://i.pinimg.com/1200x/4f/68/85/4f6885971ba918fce34ac4cbf7bed6aa.jpg"},
  {id:5, name:"Oppo f31 pro", category:"Phones", brand:"Oppo", price:29999, rating:3.9, image:"https://i.pinimg.com/736x/5b/f7/d4/5bf7d49274b96a5683b86eb5d5dfaa66.jpg"},
  {id:6, name:"Vivo X90", category:"Phones", brand:"Vivo", price:31999, rating:4.1, image:"https://i.pinimg.com/736x/6f/53/d3/6f53d3da4b0596fb52f99f98859957a1.jpg"},
  // Laptops
  {id:7, name:"HP Pavilion 15", category:"Laptops", brand:"HP", price:55000, rating:4.2, image:"https://i.pinimg.com/1200x/3a/69/61/3a69615b60370e511d55d59136dee5be.jpg"},
  {id:8, name:"MacBook Air", category:"Laptops", brand:"Mac", price:95000, rating:4.7, image:"https://i.pinimg.com/736x/e7/30/a2/e730a20efc474b8979fb3d5e754f1229.jpg"},
  {id:9, name:"Dell Inspiron 14", category:"Laptops", brand:"Dell", price:60000, rating:4.1, image:"https://i.pinimg.com/736x/d7/3c/50/d73c50d86b474a46c892e6d3f68c5a46.jpg"},
  {id:10, name:"Lenovo IdeaPad", category:"Laptops", brand:"Lenovo", price:45000, rating:4.0, image:"https://i.pinimg.com/1200x/09/de/20/09de206dd8edb352895a02966d91fb36.jpg"},
  // TVs
  {id:11, name:"Samsung 55\" UHD TV", category:"TV", brand:"Samsung", price:65000, rating:4.3, image:"https://i.pinimg.com/1200x/97/ec/0e/97ec0ee52b685bfa0346f160a2d9e085.jpg"},
  {id:12, name:"Sony 50\" OLED TV", category:"TV", brand:"Sony", price:75000, rating:4.5, image:"https://i.pinimg.com/736x/46/4e/d8/464ed89aca8ae3c3f62036c0cfb44304.jpg"},
  // Audio
  {id:13, name:"Boat Airdopes 511", category:"Audio", brand:"Boat", price:1999, rating:4.0, image:"https://i.pinimg.com/736x/8f/25/be/8f25beedea5b8472e7c21d67dab13b35.jpg"},
  {id:14, name:"Sony WH-1000XM5", category:"Audio", brand:"Sony", price:24999, rating:4.6, image:"https://i.pinimg.com/736x/6a/69/a4/6a69a411ed99f9f313807a8975675987.jpg"},
  // Smartwatch
  {id:15, name:"Apple Watch Series 9", category:"Smartwatch", brand:"Apple", price:39999, rating:4.7, image:"https://i.pinimg.com/1200x/9c/e1/71/9ce171e59cf58d468e34aba17f1bc6bc.jpg"},
  {id:16, name:"Samsung Galaxy Watch 6", category:"Smartwatch", brand:"Samsung", price:24999, rating:4.5, image:"https://i.pinimg.com/1200x/eb/c5/a5/ebc5a5dd9affb12267a61ef0b02245f9.jpg"},
  // Accessories
  {id:17, name:"Logitech Wireless Mouse", category:"Accessories", brand:"Logitech", price:1999, rating:4.2, image:"https://i.pinimg.com/736x/1d/33/b5/1d33b50787f4732bbc39d259ac79f4ca.jpg"},
  {id:18, name:"Anker Power Bank 20000mAh", category:"Accessories", brand:"Anker", price:2999, rating:4.3, image:"https://i.pinimg.com/736x/75/e7/0f/75e70f0e81fbe2d4ca26372b7ba2622d.jpg"},
  {id:19, name:"Sandisk 128GB USB", category:"Accessories", brand:"SanDisk", price:1299, rating:4.0, image:"https://i.pinimg.com/1200x/49/40/16/4940163a94b45c743aabb0ef32b92ed7.jpg"},
  {id:20, name:"JBL Bluetooth Speaker", category:"Accessories", brand:"JBL", price:3499, rating:4.5, image:"https://i.pinimg.com/736x/60/66/a1/6066a17704b1c6b377efe32206e21f91.jpg"},
  {id:21, name:"Sliver Buletooth", category:"Accessories", brand:"Logitech", price:1999, rating:4.2, image:"https://i.pinimg.com/736x/fd/6d/1b/fd6d1baaea705c5afcfe1566dfa84421.jpg"},
  {id:22, name:"boAt Smartwatche", category:"Accessories", brand:"Anker", price:2999, rating:4.3, image:"https://i.pinimg.com/736x/03/33/dd/0333dd89c21afbb5ef4cb1e41bece514.jpg"}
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