// HOME DECORATION PRODUCTS
let products = [

  // Furniture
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
   image:"https://i.pinimg.com/1200x/5b/57/e3/5b57e350157acf16d4a18769ab7675cc.jpg"}
];

// Wishlist & Cart
let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

const productsGrid = document.getElementById("productsGrid");
const categoryFilter = document.getElementById("categoryFilter");
const brandFilter = document.getElementById("brandFilter");
const priceFilter = document.getElementById("priceFilter");
const sortSelect = document.getElementById("sortSelect");

// Fill brand filter
function populateBrands() {
  let brands = ["All"];
  products.forEach(p => {
    if (!brands.includes(p.brand)) brands.push(p.brand);
  });
  brandFilter.innerHTML = brands.map(b => `<option value="${b}">${b}</option>`).join("");
}

// Render products
function renderProducts(list) {
  productsGrid.innerHTML = list.map(p => `
    <div class="product-card">
      <img src="${p.image}" alt="${p.name}">
      <h4>${p.name}</h4>
      <p>₹ ${p.price}</p>
      <button onclick="addWishlist(${p.id})">❤️ Wishlist</button>
      <button onclick="addCart(${p.id})">🛒 Add to Cart</button>
    </div>
  `).join("");
}

// Add to cart
function addCart(id){
  const product = products.find(p=>p.id===id);
  const exists = cart.find(p=>p.id===id);

  if(exists){
    exists.qty += 1;
  }else{
    cart.push({...product, qty:1});
  }
  localStorage.setItem("cart", JSON.stringify(cart));
}

// Add to wishlist
function addWishlist(id){
  const product = products.find(p=>p.id===id);
  if(!wishlist.find(p=>p.id===id)) wishlist.push(product);
  localStorage.setItem("wishlist", JSON.stringify(wishlist));
  alert(product.name + " added to Wishlist!");
}

// Filter Logic
function filterProducts(){
  let list = [...products];

  const ct = categoryFilter.value;
  const br = brandFilter.value;
  const pr = priceFilter.value;

  if(ct !== "all") list = list.filter(p=>p.category===ct);
  if(br !== "All") list = list.filter(p=>p.brand===br);

  if(pr !== "all"){
    let [min,max] = pr.split("-").map(Number);
    list = list.filter(p=>p.price >= min && p.price <= max);
  }

  if(sortSelect.value === "low") list.sort((a,b)=>a.price-b.price);
  if(sortSelect.value === "high") list.sort((a,b)=>b.price-a.price);
  if(sortSelect.value === "rating") list.sort((a,b)=>b.rating-a.rating);

  renderProducts(list);
}

categoryFilter.addEventListener("change", filterProducts);
brandFilter.addEventListener("change", filterProducts);
priceFilter.addEventListener("change", filterProducts);
sortSelect.addEventListener("change", filterProducts);

populateBrands();
renderProducts(products);
