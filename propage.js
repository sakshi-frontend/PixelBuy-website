// Get current page URL
const currentPage = window.location.pathname;

// Select all nav links
const navLinks = document.querySelectorAll('.container a');

navLinks.forEach(link => {
  // Check if the link's href matches the current page
  if (link.getAttribute('href') === currentPage.split("/").pop()) {
    link.classList.add('active'); // Add 'active' class
  } else {
    link.classList.remove('active'); // Remove 'active' from others
  }
});


function changeImage(imgElement) {
  document.getElementById("mainImage").src = imgElement.src;
}

function addToCart() {
  alert("Product added to cart!");
}
