// Products data
let products = [
  // Kids / Picture Books (1-7)
  {id:1,name:"The Very Hungry Caterpillar",author:"Eric Carle",brand:"Picture Books",category:"Kids",price:399,rating:4.8,image:"https://i.pinimg.com/1200x/6d/cb/7b/6dcb7b4f025d93dbb806b025716ddf15.jpg"},
  {id:2,name:"Where the Wild Things Are",author:"Maurice Sendak",brand:"Picture Books",category:"Kids",price:499,rating:4.7,image:"https://i.pinimg.com/736x/72/65/5c/72655c38d01e6260bd6950415031847d.jpg"},
  {id:3,name:"Goodnight Moon",author:"Margaret Wise Brown",brand:"Picture Books",category:"Kids",price:349,rating:4.6,image:"https://i.pinimg.com/736x/72/e3/49/72e349adcd4ed0ce42373df56106cfb9.jpg"},
  {id:4,name:"Brown Bear, Brown Bear",author:"Bill Martin Jr.",brand:"Picture Books",category:"Kids",price:299,rating:4.5,image:"https://i.pinimg.com/736x/68/1c/d1/681cd1aaebfd097e4de9f279786df5aa.jpg"},
  {id:5,name:"The Gruffalo",author:"Julia Donaldson",brand:"Picture Books",category:"Kids",price:399,rating:4.7,image:"https://i.pinimg.com/736x/5f/b4/4a/5fb44ab828baabb54dda890880957c06.jpg"},
  {id:6,name:"Don't Let the Pigeon Drive the Bus!",author:"Mo Willems",brand:"Picture Books",category:"Kids",price:299,rating:4.4,image:"https://i.pinimg.com/736x/f3/60/36/f36036b33bcb74ba2a7181a2ac665b72.jpg"},
  {id:7,name:"Room on the Broom",author:"Julia Donaldson",brand:"Picture Books",category:"Kids",price:349,rating:4.5,image:"https://i.pinimg.com/1200x/22/0e/8e/220e8ed88223c87af26fbc7196a7a628.jpg"},

  // Novels / Fiction (8-15)
  {id:8,name:"The Alchemist",author:"Paulo Coelho",brand:"Novel",category:"Fiction",price:299,rating:4.5,image:"https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg"},
  {id:9,name:"To Kill a Mockingbird",author:"Harper Lee",brand:"Classic",category:"Fiction",price:399,rating:4.9,image:"https://m.media-amazon.com/images/I/81OthjkJBuL.jpg"},
  {id:10,name:"1984",author:"George Orwell",brand:"Classic",category:"Fiction",price:329,rating:4.7,image:"https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg"},
  {id:11,name:"Pride and Prejudice",author:"Jane Austen",brand:"Classic",category:"Fiction",price:349,rating:4.6,image:"https://i.pinimg.com/1200x/25/7c/5e/257c5e40c01942dad07a1d20e27a10fc.jpg"},
  {id:12,name:"The Kite Runner",author:"Khaled Hosseini",brand:"Novel",category:"Fiction",price:399,rating:4.6,image:"https://i.pinimg.com/736x/b5/cc/65/b5cc657e2766e6860e84da044e9c7cab.jpg"},
  {id:13,name:"The Night Circus",author:"Erin Morgenstern",brand:"Novel",category:"Fiction",price:499,rating:4.4,image:"https://i.pinimg.com/736x/64/dd/12/64dd129b042d6d4ce01e12c1f176eb49.jpg"},
  {id:14,name:"The Fault in Our Stars",author:"John Green",brand:"YA",category:"Fiction",price:349,rating:4.3,image:"https://m.media-amazon.com/images/I/71Q1Iu4suSL.jpg"},
  {id:15,name:"The Hobbit",author:"J.R.R. Tolkien",brand:"Fantasy",category:"Fiction",price:449,rating:4.8,image:"https://m.media-amazon.com/images/I/91b0C2YNSrL.jpg"},

  // Comics / Graphic Novels (16-19)
  {id:16,name:"Batman: Year One",author:"Frank Miller",brand:"Comics",category:"Comics",price:599,rating:4.7,image:"https://i.pinimg.com/1200x/4c/05/82/4c0582c5aac27a7e032a4b1cd92e8085.jpg"},
  {id:17,name:"Maus",author:"Art Spiegelman",brand:"Graphic",category:"Comics",price:699,rating:4.9,image:"https://m.media-amazon.com/images/I/81vpsIs58WL.jpg"},
  {id:18,name:"Watchmen",author:"Alan Moore",brand:"Graphic",category:"Comics",price:999,rating:4.8,image:"https://i.pinimg.com/736x/ed/16/8d/ed168d568b41b4d1f3c8ccb512433bc0.jpg"},
  {id:19,name:"Calvin and Hobbes: The Essential",author:"Bill Watterson",brand:"Comics",category:"Comics",price:799,rating:4.8,image:"https://i.pinimg.com/736x/74/1f/29/741f2967f7396d0d84cd8187d921e790.jpg"},

  // YA / Middle-grade favorites (20-22)
  {id:20,name:"Harry Potter and the Sorcerer's Stone",author:"J.K. Rowling",brand:"YA",category:"YA",price:599,rating:4.9,image:"https://m.media-amazon.com/images/I/81YOuOGFCJL.jpg"},
  {id:21,name:"Percy Jackson and the Lightning Thief",author:"Rick Riordan",brand:"YA",category:"YA",price:449,rating:4.7,image:"https://m.media-amazon.com/images/I/81iqZ2HHD-L.jpg"},
  {id:22,name:"The Chronicles of Narnia",author:"C.S. Lewis",brand:"Classic",category:"YA",price:799,rating:4.6,image:"https://i.pinimg.com/1200x/dd/dd/83/dddd835b510a416a7464391c9b41a55c.jpg"},

  // Short stories / Collections (23-25)
  {id:23,name:"Interpreter of Maladies",author:"Jhumpa Lahiri",brand:"Short Stories",category:"Short Stories",price:399,rating:4.5,image:"https://i.pinimg.com/1200x/7d/2f/62/7d2f62d856f3cc3b65d0b5483d03e89d.jpg"},
  {id:24,name:"Nine Stories",author:"J.D. Salinger",brand:"Short Stories",category:"Short Stories",price:349,rating:4.2,image:"https://i.pinimg.com/1200x/32/5a/92/325a9280611ba7712524d0c3464ce626.jpg"},
  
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