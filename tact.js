// === Utilities & DOM elements ===
const scrollAnimElems = document.querySelectorAll('.scroll-animate');
const statElems = document.querySelectorAll('.stat-box h3[data-target]');
const teamSlider = document.querySelector('.team-slider');
const testiSlider = document.querySelector('.testi-slider');
const prevBtn = document.querySelector('.testimonials .prev');
const nextBtn = document.querySelector('.testimonials .next');
const testiDotsContainer = document.querySelector('.testi-dots');


// --- 1) Scroll animation (reveal on viewport) ---
function handleScrollReveal() {
  scrollAnimElems.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 120) el.classList.add('show');
  });
}
document.addEventListener('scroll', handleScrollReveal, { passive: true });
window.addEventListener('load', handleScrollReveal);


// --- 2) Animated milestone counters ---
function animateCounter(el, target, duration = 1600) {
  const start = 0;
  const startTime = performance.now();
  function update(now) {
    const elapsed = now - startTime;
    const progress = Math.min(elapsed / duration, 1);
    const value = Math.floor(progress * (target - start) + start);
    el.textContent = value.toLocaleString();
    if (progress < 1) requestAnimationFrame(update);
  }
  requestAnimationFrame(update);
}

function startCountersIfVisible() {
  statElems.forEach(h3 => {
    if (h3.dataset.started) return;
    const rect = h3.getBoundingClientRect();
    if (rect.top < window.innerHeight - 80) {
      animateCounter(h3, Number(h3.dataset.target), 1600);
      h3.dataset.started = "true";
    }
  });
}
window.addEventListener('scroll', startCountersIfVisible, { passive: true });
window.addEventListener('load', startCountersIfVisible);


// --- 3) Team slider auto-scroll (small loop) ---
if (teamSlider) {
  let tPos = 0;
  setInterval(() => {
    if (teamSlider.scrollWidth <= teamSlider.clientWidth) return;
    tPos += 260;
    if (tPos > teamSlider.scrollWidth - teamSlider.clientWidth) tPos = 0;
    teamSlider.scrollTo({ left: tPos, behavior: 'smooth' });
  }, 3000);
}


// --- 4) Testimonials slider with dots & controls ---
(function initTestimonials() {
  if (!testiSlider) return;
  const cards = Array.from(testiSlider.querySelectorAll('.testi-card'));
  const visibleCount = 3;
  let index = 0;

  // create dots
  const pages = Math.max(1, Math.ceil(cards.length / visibleCount));
  for (let i = 0; i < pages; i++) {
    const d = document.createElement('button');
    d.className = 'testi-dot';
    if (i === 0) d.classList.add('active');
    d.setAttribute('aria-label', `Go to testimonials page ${i+1}`);
    d.addEventListener('click', () => { index = i; goto(index); });
    testiDotsContainer.appendChild(d);
  }

  function goto(page) {
    const dotNodes = testiDotsContainer.querySelectorAll('.testi-dot');
    dotNodes.forEach((dn, i) => dn.classList.toggle('active', i === page));
    const cardWidth = cards[0].getBoundingClientRect().width + 18; // gap
    testiSlider.scrollTo({ left: page * visibleCount * cardWidth, behavior: 'smooth' });
  }

  if (prevBtn) prevBtn.addEventListener('click', () => { index = Math.max(0, index - 1); goto(index); });
  if (nextBtn) nextBtn.addEventListener('click', () => { index = Math.min(pages - 1, index + 1); goto(index); });

  // autoplay
  setInterval(() => { index = (index + 1) % pages; goto(index); }, 4200);
})();


// --- Accessibility: ensure images have alt and buttons focus styles (handled by CSS) ---
// Nothing more required; JS avoids errors if elements not found.
