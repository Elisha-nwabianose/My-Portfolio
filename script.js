// script.js

function validateForm(event) {
  event.preventDefault();
  
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const response = document.getElementById("form-response");

  if (name && email && message) {
    response.classList.remove("hidden");
    response.textContent = "Thank you! Message sent.";
  } else {
    response.classList.remove("hidden");
    response.textContent = "Please fill out all fields.";
    response.classList.replace("text-green-600", "text-red-600");
  }
}

// Set current year in footer
document.addEventListener("DOMContentLoaded", () => {
  document.getElementById("year").textContent = new Date().getFullYear();
});
