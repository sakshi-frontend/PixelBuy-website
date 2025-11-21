// SPORTS PRODUCTS data (multiple categories)
const products = [
  // Cricket
  { id: 1, name: "SG Club Edition Cricket Bat", category: "Cricket", brand: "SG", price: 3999, rating: 4.4, image: "https://i.pinimg.com/736x/cc/3a/e5/cc3ae5aa3d15b85e743586c5e5a9485d.jpg" },
  { id: 2, name: "Kookaburra Pro Cricket Ball (Red)", category: "Cricket", brand: "Kookaburra", price: 699, rating: 4.5, image: "https://i.pinimg.com/1200x/43/66/33/436633fb6291fec0b74b14f6e3a054c8.jpg" },

  // Football
  { id: 3, name: "Nivia All-Surface Football", category: "Football", brand: "Nivia", price: 999, rating: 4.3, image: "https://i.pinimg.com/736x/ac/5d/ff/ac5dff204a786ba40e10f6989541498b.jpg" },
  { id: 4, name: "Adidas Predator Club Boots", category: "Football", brand: "Adidas", price: 5499, rating: 4.6, image: "https://i.pinimg.com/1200x/9f/78/16/9f781637dc812a732cbcd73ddbd901d0.jpg" },

  // Badminton
  { id: 5, name: "Yonex Nanoray 10 Badminton Racket", category: "Badminton", brand: "Yonex", price: 2499, rating: 4.4, image: "https://i.pinimg.com/1200x/cb/96/7a/cb967a7accfe7a88286f5ef068ee1615.jpg" },
  { id: 6, name: "Li-Ning Aeronaut 700 Shuttlecocks (12pcs)", category: "Badminton", brand: "Li-Ning", price: 599, rating: 4.5, image: "https://i.pinimg.com/1200x/78/4a/47/784a476d5853220dffab6d4fecbd3fbd.jpg" },

  // Volleyball
  { id: 7, name: "Mikasa V200W Volleyball", category: "Volleyball", brand: "Mikasa", price: 1499, rating: 4.4, image: "https://i.pinimg.com/736x/89/62/17/8962172bde539f668a3e343a5413c409.jpg" },

  // Basketball
  { id: 8, name: "Spalding NBA Street Basketball", category: "Basketball", brand: "Spalding", price: 1199, rating: 4.3, image: "https://i.pinimg.com/736x/0f/52/0f/0f520f3ee70cd61b58eca96cd8e58494.jpg" },

  // Gym & Fitness
  { id: 9, name: "AmazonBasics Dumbbell 10kg (Pair)", category: "Gym & Fitness", brand: "AmazonBasics", price: 2799, rating: 4.5, image: "https://i.pinimg.com/736x/aa/c0/bc/aac0bc0d2d624f555d3e9059ef88efcc.jpg" },
  { id: 10, name: "Decathlon Kettlebell 8kg", category: "Gym & Fitness", brand: "Decathlon", price: 1599, rating: 4.4, image: "https://i.pinimg.com/736x/7b/66/f7/7b66f7c15d0def72a06b1918f42e3869.jpg" },

  // Running
  { id: 11, name: "Nike Running Shoes Revolution 6", category: "Running", brand: "Nike", price: 4999, rating: 4.6, image: "https://i.pinimg.com/1200x/b2/62/1b/b2621bef16190de9b53506efc1f47726.jpg" },
  { id: 12, name: "ASICS Gel Cushion Socks (3pk)", category: "Running", brand: "ASICS", price: 799, rating: 4.2, image: "https://i.pinimg.com/736x/bb/de/07/bbde07462e9d21d180bc03fac83a24a0.jpg" },

  // Cycling
  { id: 13, name: "Btwin Rockrider MTB Helmet", category: "Cycling", brand: "Btwin", price: 1999, rating: 4.3, image: "https://i.pinimg.com/736x/48/eb/df/48ebdf034029a63169385efaa2e5c675.jpg" },
  { id: 14, name: "Schwinn Hybrid Cycling Gloves", category: "Cycling", brand: "Schwinn", price: 699, rating: 4.1, image: "https://i.pinimg.com/1200x/8f/b0/3c/8fb03cabad080be91a0c01a3bba82fd9.jpg" },

  // Sportswear
  { id: 15, name: "Puma Sports T-Shirt", category: "Sportswear", brand: "Puma", price: 999, rating: 4.2, image: "https://i.pinimg.com/1200x/79/95/8c/79958cd7b89e65738c12a01cf32c3e02.jpg" },
  { id: 16, name: "Adidas Track Pants", category: "Sportswear", brand: "Adidas", price: 1999, rating: 4.4, image: "https://i.pinimg.com/1200x/f6/1f/82/f61f821b6996ec4669f98a16b8b2d91d.jpg" },

  // Swimming
  { id: 17, name: "Speedo Swim Goggles", category: "Swimming", brand: "Speedo", price: 899, rating: 4.5, image: "https://i.pinimg.com/736x/a4/a9/a9/a4a9a9c8922a508af7164984780ac56d.jpg" },
  { id: 18, name: "Arena Swim Cap Silicone", category: "Swimming", brand: "Arena", price: 349, rating: 4.3, image: "https://i.pinimg.com/1200x/9b/6b/72/9b6b729d03e84203c488763889e509cb.jpg" },

  // extras
  { id: 19, name: "Portable Agility Ladder (6m)", category: "Gym & Fitness", brand: "ProGear", price: 1299, rating: 4.4, image: "https://i.pinimg.com/1200x/99/f7/96/99f79643752afaef7aca87b9545a707a.jpg" },
  { id: 20, name: "Reflex Training Ball", category: "Boxing", brand: "Everlast", price: 799, rating: 4.1, image: "https://i.pinimg.com/1200x/7c/e8/ab/7ce8ab281f3e013945c7204ae1b00e18.jpg" },
  { id: 21, name: "Portable Pump for Balls", category: "Sportswear", brand: "Generic", price: 249, rating: 4.0, image: "https://i.pinimg.com/1200x/75/fa/cd/75facd4df8ea7ef73048df3a09c8eac1.jpg" },
  { id: 22, name: "Cricket Gloves (Adult)", category: "Cricket", brand: "Kookaburra", price: 899, rating: 4.3, image: "https://i.pinimg.com/1200x/1f/df/26/1fdf26e2d2f46d497455e8dd26bb7b77.jpg" },
  { id: 23, name: "Football Shin Guards", category: "Football", brand: "Nike", price: 699, rating: 4.2, image: "https://i.pinimg.com/1200x/98/43/13/984313f059d3dd211c9a88ccfe55a487.jpg" },
  { id: 24, name: "Basketball Pump", category: "Basketball", brand: "Spalding", price: 399, rating: 4.1, image: "https://i.pinimg.com/1200x/f7/82/a8/f782a8fa285adbc5ed4826b1f0417ed1.jpg" }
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
