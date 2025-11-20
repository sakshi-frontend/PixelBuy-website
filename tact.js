const form = document.getElementById("contactForm");
const successMsg = document.getElementById("successMsg");

form.addEventListener("submit", function(e) {
  e.preventDefault();

  let name = document.getElementById("name").value.trim();
  let email = document.getElementById("email").value.trim();
  let subject = document.getElementById("subject").value.trim();
  let message = document.getElementById("message").value.trim();

  if (name === "" || email === "" || subject === "" || message === "") {
    alert("Please fill all fields!");
    return;
  }

  successMsg.style.display = "block";

  // Clear fields
  form.reset();

  // Hide message after 3 seconds
  setTimeout(() => {
    successMsg.style.display = "none";
  }, 3000);
});
