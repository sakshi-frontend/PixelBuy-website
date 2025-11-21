// Products data
let products = [
  // Phones
  {id:1, name:"Short Kurti", category:"Top",  price:79999, rating:4.5, image:"https://i.pinimg.com/1200x/5d/70/7f/5d707fd6735cf211bb7fcae37ea11e7c.jpg"},
  {id:2, name:"Line Shirt", category:"Shirt",  price:69999, rating:4.3, image:"https://i.pinimg.com/736x/9f/d5/45/9fd545ea96d7e35e6dad4f156c4ee77d.jpg"},
  {id:3, name:"Brown Tshirt", category:"T-shirt", price:59999, rating:4.4, image:"https://i.pinimg.com/1200x/96/10/e7/9610e708e0d1506cddd1804b563b3222.jpg"},
  {id:4, name:"T-shirt Cotton", category:"T-shirt",  price:39999, rating:4.0, image:"https://i.pinimg.com/1200x/7a/4b/42/7a4b42d4b8326b76d1288b2743099ab3.jpg"},
  {id:5, name:"Shirt & Trousers", category:"Shirt",  price:29999, rating:3.9, image:"https://i.pinimg.com/736x/05/b1/03/05b1032aa49cef5a9d4ab06e8c5470b9.jpg"},
  {id:6, name:"Shirt & Trousers", category:"Shirt", price:31999, rating:4.1, image:"https://i.pinimg.com/736x/3b/b3/54/3bb3545602a6425fe4e4da72cb66d97f.jpg"},

  // party Wear and traditional wear
  {id:7, name:"Black Party Wear", category:"Party Wear", price:55000, rating:4.2, image:"https://i.pinimg.com/1200x/d0/08/11/d008117059f660fb9c09120e2801d473.jpg"},
  {id:8, name:"Kurta And Pants", category:"Party Wear", price:95000, rating:4.7, image:"https://i.pinimg.com/736x/17/21/fd/1721fdb20b55333c216e9368c7a61920.jpg"},
  {id:9, name:"Peshwa Kurta", category:"kurta",  price:60000, rating:4.1, image:"https://i.pinimg.com/1200x/3f/17/7b/3f177b9d310e860512cf287362fb2faf.jpg"},
  {id:10, name:"Weeding Kurta", category:"Kutra",  price:45000, rating:4.0, image:"https://i.pinimg.com/1200x/5d/b2/53/5db253b3d9208161b374c41ae30628c8.jpg"},

  // Traditonal Wear
  {id:11, name:"Maharashtrian Sadi", category:"Sadi", brand:"Weeding Bridge", price:65000, rating:4.3, image:"https://i.pinimg.com/736x/af/2d/99/af2d99fcfaeb366e41dec510c9530236.jpg", size:"L XL\"", Color: "Royal Blue"},
  {id:12, name:"Anarkali Dress", category:"Dress", brand:"Shanaya", price:75000, rating:4.5, image:"https://i.pinimg.com/1200x/6f/86/fb/6f86fbdd2ac17aaeb75cee0f035b353f.jpg", size:"S,M,XL,L,XXL\"", Color: "White"},

  // Party Wear
  {id:13, name:"Westran Lehenga", category:"Party Wear",  price:1999, rating:4.0, image:"https://i.pinimg.com/1200x/9b/d2/a3/9bd2a33178890ed8fc7a032feb0555f9.jpg"},
  {id:14, name:"Short One piece", category:"Party wear",  price:24999, rating:4.6, image:"https://i.pinimg.com/736x/87/ed/e9/87ede9854445d3e17f381efa8a4bd21c.jpg"},

  // Party Wear
  {id:15, name:"Sleeve Top & Fit Pants", category:"party Wear", brand:"Shein", price:39999, rating:4.7, image:"https://i.pinimg.com/1200x/25/6e/0c/256e0c33413fa927e7786b7f5b240f96.jpg"},
  {id:16, name:"Sequin Party Dress", category:"party Wear", brand:"Shein", price:24999, rating:4.5, image:"https://i.pinimg.com/1200x/18/51/8b/18518babaf2477780dafe603053c612c.jpg"},

  // kids traditional
  {id:17, name:"Magenta Pattu Pavadai Dress", category:"Accessories", brand:"Handmade Narayanpet Cotton", price:1999, rating:4.2, image:"https://i.pinimg.com/1200x/46/48/b6/4648b6e8048e2ed726d15eb73bc9d174.jpg"},
  {id:18, name:"Green Kura Pajama", category:"Kurta", brand:"Kids Ethnic Wear", price:2999, rating:4.3, image:"https://i.pinimg.com/736x/47/a1/60/47a160f8d7465b15c671200b7d737087.jpg"},
  {id:19, name:"Party Wear Lehenga Choli", category:"lehenga Choli", brand:"Seasons Chennai", price:1299, rating:4.0, image:"https://i.pinimg.com/1200x/c7/58/37/c75837d8a3476515bd04d06b5f0e63a6.jpg"},
  {id:20, name:"Dhoti Kurta", category:"kurta", brand:"Utsav Fashion", price:3499, rating:4.5, image:"https://i.pinimg.com/1200x/57/78/21/5778214652c27635dfa1b9c1be7aa1ce.jpg"},
  {id:15, name:"Sleeve Top & Fit Pants", category:"party Wear", brand:"Shein", price:39999, rating:4.7, image:"https://i.pinimg.com/1200x/25/6e/0c/256e0c33413fa927e7786b7f5b240f96.jpg"},
  {id:16, name:"Sequin Party Dress", category:"party Wear", brand:"Shein", price:24999, rating:4.5, image:"https://i.pinimg.com/1200x/18/51/8b/18518babaf2477780dafe603053c612c.jpg"},
  {id:11, name:"Maharashtrian Sadi", category:"Sadi", brand:"Weeding Bridge", price:65000, rating:4.3, image:"https://i.pinimg.com/736x/af/2d/99/af2d99fcfaeb366e41dec510c9530236.jpg", size:"L XL\"", Color: "Royal Blue"},
  {id:12, name:"Anarkali Dress", category:"Dress", brand:"Shanaya", price:75000, rating:4.5, image:"https://i.pinimg.com/1200x/6f/86/fb/6f86fbdd2ac17aaeb75cee0f035b353f.jpg", size:"S,M,XL,L,XXL\"", Color: "White"},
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
