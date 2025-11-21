// Products data
let products = [
  // Phones
  {id:1, name:"iPhone 15", category:"Phones", brand:"Apple", price:79999, rating:4.5, image:"https://i.pinimg.com/736x/7e/f6/02/7ef602c6b66304adc65fdfc3afa8cb15.jpg", ram:"8GB", storage:"128GB", os:"iOS"},
  {id:2, name:"Samsung Galaxy S23", category:"Phones", brand:"Samsung", price:69999, rating:4.3, image:"https://i.pinimg.com/736x/5d/dd/cf/5dddcffd34880bf32202cd71ebb60066.jpg", ram:"8GB", storage:"256GB", os:"Android"},
  {id:3, name:"OnePlus 11", category:"Phones", brand:"OnePlus", price:59999, rating:4.4, image:"https://i.pinimg.com/736x/c3/e7/8d/c3e78d4556b53cbd0cb4102caf086ddb.jpg", ram:"12GB", storage:"256GB", os:"Android"},
  {id:4, name:"Realme GT 3", category:"Phones", brand:"Realme", price:39999, rating:4.0, image:"https://i.pinimg.com/1200x/4f/68/85/4f6885971ba918fce34ac4cbf7bed6aa.jpg", ram:"8GB", storage:"128GB", os:"Android"},
  {id:5, name:"Oppo f31 pro", category:"Phones", brand:"Oppo", price:29999, rating:3.9, image:"https://i.pinimg.com/736x/5b/f7/d4/5bf7d49274b96a5683b86eb5d5dfaa66.jpg", ram:"6GB", storage:"128GB", os:"Android"},
  {id:6, name:"Vivo X90", category:"Phones", brand:"Vivo", price:31999, rating:4.1, image:"https://i.pinimg.com/736x/6f/53/d3/6f53d3da4b0596fb52f99f98859957a1.jpg", ram:"8GB", storage:"128GB", os:"Android"},

  // Laptops
  {id:7, name:"HP Pavilion 15", category:"Laptops", brand:"HP", price:55000, rating:4.2, image:"https://i.pinimg.com/1200x/3a/69/61/3a69615b60370e511d55d59136dee5be.jpg", ram:"8GB", storage:"512GB", os:"Windows"},
  {id:8, name:"MacBook Air", category:"Laptops", brand:"Mac", price:95000, rating:4.7, image:"https://i.pinimg.com/736x/e7/30/a2/e730a20efc474b8979fb3d5e754f1229.jpg", ram:"16GB", storage:"512GB", os:"MacOS"},
  {id:9, name:"Dell Inspiron 14", category:"Laptops", brand:"Dell", price:60000, rating:4.1, image:"https://i.pinimg.com/736x/d7/3c/50/d73c50d86b474a46c892e6d3f68c5a46.jpg", ram:"8GB", storage:"256GB", os:"Windows"},
  {id:10, name:"Lenovo IdeaPad", category:"Laptops", brand:"Lenovo", price:45000, rating:4.0, image:"https://i.pinimg.com/1200x/09/de/20/09de206dd8edb352895a02966d91fb36.jpg", ram:"8GB", storage:"512GB", os:"Windows"},

  // TVs
  {id:11, name:"Samsung 55\" UHD TV", category:"TV", brand:"Samsung", price:65000, rating:4.3, image:"https://i.pinimg.com/1200x/97/ec/0e/97ec0ee52b685bfa0346f160a2d9e085.jpg", size:"55\"", resolution:"4K"},
  {id:12, name:"Sony 50\" OLED TV", category:"TV", brand:"Sony", price:75000, rating:4.5, image:"https://i.pinimg.com/736x/46/4e/d8/464ed89aca8ae3c3f62036c0cfb44304.jpg", size:"50\"", resolution:"4K"},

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
  {id:22, name:"boAt Smartwatche", category:"Accessories", brand:"Anker", price:2999, rating:4.3, image:"https://i.pinimg.com/736x/03/33/dd/0333dd89c21afbb5ef4cb1e41bece514.jpg"},
  {id:23, name:"Sandisk 128GB USB", category:"Accessories", brand:"SanDisk", price:1299, rating:4.0, image:"https://i.pinimg.com/1200x/49/40/16/4940163a94b45c743aabb0ef32b92ed7.jpg"},
  {id:24, name:"JBL Bluetooth Speaker", category:"Accessories", brand:"JBL", price:3499, rating:4.5, image:"https://i.pinimg.com/736x/60/66/a1/6066a17704b1c6b377efe32206e21f91.jpg"}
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
