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
// FILTER / SORT ELEMENTS
const grid = document.getElementById("productsGrid");
const categoryFilter = document.getElementById("categoryFilter");
const brandFilter = document.getElementById("brandFilter");
const priceFilter = document.getElementById("priceFilter");
const sortSelect = document.getElementById("sortSelect");

// GET BRANDS
function populateBrands() {
  let brands = [...new Set(products.map(p => p.brand))];
  brandFilter.innerHTML = `<option value="all">All</option>`;
  brands.forEach(b => brandFilter.innerHTML += `<option value="${b}">${b}</option>`);
}

// DISPLAY PRODUCT CARDS (WITH 3 BUTTONS)
function displayProducts(list) {
  grid.innerHTML = "";

  list.forEach(p => {
    grid.innerHTML += `
      <div class="product-card">
        <img src="${p.image}" alt="${p.name}">
        <h3>${p.name}</h3>
        <p class="brand">${p.brand}</p>
        <p class="price">₹${p.price}</p>
        <p class="rating">⭐ ${p.rating}</p>

        <div class="btns">
          <button class="cart-btn">🛒 Add to Cart</button>
          <button class="wish-btn">❤️ Wishlist</button>
          <button class="buy-btn">⚡ Buy Now</button>
        </div>
      </div>`;
  });
}

// FILTER + SORT FUNCTION
function applyFilterSort() {
  let list = [...products];

  // category filter
  if (categoryFilter.value !== "all")
    list = list.filter(p => p.category === categoryFilter.value);

  // brand filter
  if (brandFilter.value !== "all")
    list = list.filter(p => p.brand === brandFilter.value);

  // price filter
  const val = priceFilter.value;
  if (val !== "all") {
    const [min, max] = val.split("-").map(Number);
    list = list.filter(p => p.price >= min && p.price <= max);
  }

  // sort
  if (sortSelect.value === "low") list.sort((a,b)=>a.price-b.price);
  if (sortSelect.value === "high") list.sort((a,b)=>b.price-a.price);
  if (sortSelect.value === "rating") list.sort((a,b)=>b.rating-a.rating);

  displayProducts(list);
}

// EVENT LISTENERS
categoryFilter.onchange = applyFilterSort;
brandFilter.onchange = applyFilterSort;
priceFilter.onchange = applyFilterSort;
sortSelect.onchange = applyFilterSort;

// INIT
populateBrands();
applyFilterSort();

