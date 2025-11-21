const products = [
  // Kids / Picture Books (1-7)
  {id:1,name:"The Very Hungry Caterpillar",author:"Eric Carle",brand:"Picture Books",category:"Kids",price:399,rating:4.8,image:"https://m.media-amazon.com/images/I/81E1a0a1hAL.jpg"},
  {id:2,name:"Where the Wild Things Are",author:"Maurice Sendak",brand:"Picture Books",category:"Kids",price:499,rating:4.7,image:"https://m.media-amazon.com/images/I/71C4xQ9B7vL.jpg"},
  {id:3,name:"Goodnight Moon",author:"Margaret Wise Brown",brand:"Picture Books",category:"Kids",price:349,rating:4.6,image:"https://m.media-amazon.com/images/I/81q8h3vhkWL.jpg"},
  {id:4,name:"Brown Bear, Brown Bear",author:"Bill Martin Jr.",brand:"Picture Books",category:"Kids",price:299,rating:4.5,image:"https://m.media-amazon.com/images/I/71W6Gg5n8LL.jpg"},
  {id:5,name:"The Gruffalo",author:"Julia Donaldson",brand:"Picture Books",category:"Kids",price:399,rating:4.7,image:"https://m.media-amazon.com/images/I/81z6p+G0TLL.jpg"},
  {id:6,name:"Don't Let the Pigeon Drive the Bus!",author:"Mo Willems",brand:"Picture Books",category:"Kids",price:299,rating:4.4,image:"https://m.media-amazon.com/images/I/81k8Zb9b6XL.jpg"},
  {id:7,name:"Room on the Broom",author:"Julia Donaldson",brand:"Picture Books",category:"Kids",price:349,rating:4.5,image:"https://m.media-amazon.com/images/I/71bv0f+6y9L.jpg"},

  // Novels / Fiction (8-15)
  {id:8,name:"The Alchemist",author:"Paulo Coelho",brand:"Novel",category:"Fiction",price:299,rating:4.5,image:"https://m.media-amazon.com/images/I/71aFt4+OTOL.jpg"},
  {id:9,name:"To Kill a Mockingbird",author:"Harper Lee",brand:"Classic",category:"Fiction",price:399,rating:4.9,image:"https://m.media-amazon.com/images/I/81OthjkJBuL.jpg"},
  {id:10,name:"1984",author:"George Orwell",brand:"Classic",category:"Fiction",price:329,rating:4.7,image:"https://m.media-amazon.com/images/I/71kxa1-0mfL.jpg"},
  {id:11,name:"Pride and Prejudice",author:"Jane Austen",brand:"Classic",category:"Fiction",price:349,rating:4.6,image:"https://m.media-amazon.com/images/I/81OthjkJB3L.jpg"},
  {id:12,name:"The Kite Runner",author:"Khaled Hosseini",brand:"Novel",category:"Fiction",price:399,rating:4.6,image:"https://m.media-amazon.com/images/I/71W3fUXG6gL.jpg"},
  {id:13,name:"The Night Circus",author:"Erin Morgenstern",brand:"Novel",category:"Fiction",price:499,rating:4.4,image:"https://m.media-amazon.com/images/I/81XbM8q9zUL.jpg"},
  {id:14,name:"The Fault in Our Stars",author:"John Green",brand:"YA",category:"Fiction",price:349,rating:4.3,image:"https://m.media-amazon.com/images/I/71Q1Iu4suSL.jpg"},
  {id:15,name:"The Hobbit",author:"J.R.R. Tolkien",brand:"Fantasy",category:"Fiction",price:449,rating:4.8,image:"https://m.media-amazon.com/images/I/91b0C2YNSrL.jpg"},

  // Comics / Graphic Novels (16-19)
  {id:16,name:"Batman: Year One",author:"Frank Miller",brand:"Comics",category:"Comics",price:599,rating:4.7,image:"https://m.media-amazon.com/images/I/81fFq9bX2PL.jpg"},
  {id:17,name:"Maus",author:"Art Spiegelman",brand:"Graphic",category:"Comics",price:699,rating:4.9,image:"https://m.media-amazon.com/images/I/81vpsIs58WL.jpg"},
  {id:18,name:"Watchmen",author:"Alan Moore",brand:"Graphic",category:"Comics",price:999,rating:4.8,image:"https://m.media-amazon.com/images/I/81NQwC3q7NL.jpg"},
  {id:19,name:"Calvin and Hobbes: The Essential",author:"Bill Watterson",brand:"Comics",category:"Comics",price:799,rating:4.8,image:"https://m.media-amazon.com/images/I/81K7qV5f6xL.jpg"},

  // YA / Middle-grade favorites (20-22)
  {id:20,name:"Harry Potter and the Sorcerer's Stone",author:"J.K. Rowling",brand:"YA",category:"YA",price:599,rating:4.9,image:"https://m.media-amazon.com/images/I/81YOuOGFCJL.jpg"},
  {id:21,name:"Percy Jackson and the Lightning Thief",author:"Rick Riordan",brand:"YA",category:"YA",price:449,rating:4.7,image:"https://m.media-amazon.com/images/I/81iqZ2HHD-L.jpg"},
  {id:22,name:"The Chronicles of Narnia",author:"C.S. Lewis",brand:"Classic",category:"YA",price:799,rating:4.6,image:"https://m.media-amazon.com/images/I/81J-0d5Xz2L.jpg"},

  // Short stories / Collections (23-25)
  {id:23,name:"Interpreter of Maladies",author:"Jhumpa Lahiri",brand:"Short Stories",category:"Short Stories",price:399,rating:4.5,image:"https://m.media-amazon.com/images/I/71R8P2v6HkL.jpg"},
  {id:24,name:"Nine Stories",author:"J.D. Salinger",brand:"Short Stories",category:"Short Stories",price:349,rating:4.2,image:"https://m.media-amazon.com/images/I/71pV3p3m3EL.jpg"},
  
];



// localStorage state
let cart = JSON.parse(localStorage.getItem('sk_cart') || '[]');
let wish = JSON.parse(localStorage.getItem('sk_wish') || '[]');

// DOM refs
const productsGrid = document.getElementById('productsGrid');
const categoryFilter = document.getElementById('categoryFilter');
const brandFilter = document.getElementById('brandFilter');
const priceFilter = document.getElementById('priceFilter');
const sortSelect = document.getElementById('sortSelect');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const cartBtn = document.getElementById('cartBtn');
const wishBtn = document.getElementById('wishBtn');
const cartCountEl = document.getElementById('cartCount');
const wishCountEl = document.getElementById('wishCount');

// populate brands
function populateBrands(){
  const brands = Array.from(new Set(products.map(p=>p.brand))).filter(Boolean).sort();
  brandFilter.innerHTML = '<option value="all">All</option>' + brands.map(b=>`<option value="${b}">${b}</option>`).join('');
}

// render products
function renderProducts(list){
  if(!list.length){
    productsGrid.innerHTML = '<div class="product-card"><h4 style="padding:20px;color:var(--muted)">No products found</h4></div>';
    return;
  }
  productsGrid.innerHTML = list.map(p=>`
    <div class="product-card" data-id="${p.id}">
      <img src="${p.image}" alt="${escapeHtml(p.name)}">
      <h4>${escapeHtml(p.name)}</h4>
      <p>${escapeHtml(p.brand)}</p>
      <p class="price">₹${p.price}</p>
      <div class="buttons">
        <button class="btn-buy" data-id="${p.id}">⚡Buy Now</button>
        <button class="btn-cart" data-id="${p.id}">🛒Add to Cart</button>
        <button class="btn-wish" data-id="${p.id}">❤️ Wishlist</button>
      </div>
    </div>
  `).join('');
}

// escape helper
function escapeHtml(s){ return String(s).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;'); }

// apply filters + search + sort
function applyFilters(){
  let out = products.slice();
  const cat = categoryFilter.value;
  const br = brandFilter.value;
  const pr = priceFilter.value;
  const q = (searchInput && searchInput.value || '').trim().toLowerCase();

  if(cat !== 'all') out = out.filter(p=>p.category === cat);
  if(br !== 'all') out = out.filter(p=>p.brand === br);
  if(pr !== 'all'){
    const [min,max] = pr.split('-').map(Number);
    out = out.filter(p=>p.price >= min && p.price <= max);
  }
  if(q.length) out = out.filter(p=> p.name.toLowerCase().includes(q) || p.brand.toLowerCase().includes(q) || (p.category||'').toLowerCase().includes(q));

  // sort
  const s = sortSelect.value;
  if(s === 'low') out.sort((a,b)=>a.price-b.price);
  if(s === 'high') out.sort((a,b)=>b.price-a.price);
  if(s === 'rating') out.sort((a,b)=>b.rating-b.rating);

  renderProducts(out);
}

// cart / wishlist logic (delegated)
document.addEventListener('click', (e)=>{
  const buy = e.target.closest('.btn-buy');
  const cartBtnEl = e.target.closest('.btn-cart');
  const wishBtnEl = e.target.closest('.btn-wish');

  if(buy){
    const id = Number(buy.dataset.id);
    const p = products.find(x=>x.id===id);
    if(p) alert(`Buy now: ${p.name}\nPrice: ₹${p.price}\n\n(Demo — no checkout)`);
  }

  if(cartBtnEl){
    const id = Number(cartBtnEl.dataset.id);
    const p = products.find(x=>x.id===id);
    if(!p) return;
    const found = cart.find(x=>x.id===id);
    if(found) found.qty = (found.qty||1)+1;
    else cart.push({...p, qty:1});
    localStorage.setItem('sk_cart', JSON.stringify(cart));
    updateCounts();
    alert(`${p.name} added to cart`);
  }

  if(wishBtnEl){
    const id = Number(wishBtnEl.dataset.id);
    const p = products.find(x=>x.id===id);
    if(!p) return;
    if(!wish.find(x=>x.id===id)) wish.push(p);
    localStorage.setItem('sk_wish', JSON.stringify(wish));
    updateCounts();
    alert(`${p.name} added to wishlist`);
  }
});

// header buttons
cartBtn && cartBtn.addEventListener('click', ()=>{
  if(!cart.length) return alert('Cart empty');
  const text = cart.map(i=>`${i.name} — ₹${i.price} × ${i.qty}`).join('\n');
  alert('Cart:\n' + text);
});
wishBtn && wishBtn.addEventListener('click', ()=>{
  if(!wish.length) return alert('Wishlist empty');
  const text = wish.map(i=>`${i.name} — ₹${i.price}`).join('\n');
  alert('Wishlist:\n' + text);
});

// update counts
function updateCounts(){
  cartCountEl.textContent = cart.reduce((s,i)=>s+(i.qty||1),0);
  wishCountEl.textContent = wish.length;
}

// attach listeners
categoryFilter.addEventListener('change', applyFilters);
brandFilter.addEventListener('change', applyFilters);
priceFilter.addEventListener('change', applyFilters);
sortSelect.addEventListener('change', applyFilters);
searchBtn && searchBtn.addEventListener('click', applyFilters);
searchInput && searchInput.addEventListener('keyup', (e)=>{ if(e.key==='Enter') applyFilters(); });

// init
populateBrands();
renderProducts(products);
updateCounts();
