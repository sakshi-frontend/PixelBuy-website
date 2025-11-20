const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

const showSignup = document.getElementById("showSignup");
const showLogin = document.getElementById("showLogin");

// SWITCH TO SIGNUP
showSignup.addEventListener("click", () => {
  loginForm.classList.remove("active");
  signupForm.classList.add("active");
});

// SWITCH TO LOGIN
showLogin.addEventListener("click", () => {
  signupForm.classList.remove("active");
  loginForm.classList.add("active");
});

// SIGNUP FORM VALIDATION
signupForm.addEventListener("submit", function(e) {
  e.preventDefault();

  let pass = document.getElementById("signupPassword").value;
  let confirm = document.getElementById("signupConfirm").value;

  if (pass !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  alert("Account created successfully!");
  signupForm.reset();

  signupForm.classList.remove("active");
  loginForm.classList.add("active");
});

// LOGIN FORM
loginForm.addEventListener("submit", function(e) {
  e.preventDefault();

  alert("Login success!");
  loginForm.reset();
});
function trackOrder() {
  const id = document.getElementById("orderId").value;
  const result = document.getElementById("result");

  if (id.trim() === "") {
    result.style.display = "block";
    result.innerHTML = "❌ Please enter a valid Order ID.";
    return;
  }

  result.style.display = "block";
  result.innerHTML = `
    <h3>Order Status</h3>
    <p>Order ID: <strong>${id}</strong></p>
    <p>Status: <strong>Out for Delivery</strong></p>
    <p>Expected Delivery: <strong>Tomorrow</strong></p>
  `;
}
