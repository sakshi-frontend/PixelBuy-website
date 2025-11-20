
const elements = document.querySelectorAll(".about-section , .features , .team ");
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
    }
  });
},{threshold: 0.2});
elements.forEach(el =>{
  el.style.opacity ="0";
  el.style.transform = "translateY(400px)";
  el.style.transition = "all 0.8s ease-out";
  observer.observe(el);
});