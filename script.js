const button = document.getElementById("theme-toggle");

button.addEventListener("click", function () {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    button.textContent = "Dark mode";
  } else {
    button.textContent = "Light mode";
  }
});
const form = document.getElementById("contact-form");

function showError(fieldId, message) {
  document.getElementById(fieldId + "-error").textContent = message;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  const success = document.getElementById("form-success");

  let isValid = true;

  showError("name", "");
  showError("email", "");
  showError("message", "");
  success.textContent = "";

  if (name === "") {
    showError("name", "Please enter your name.");
    isValid = false;
  }

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    showError("email", "Please enter a valid email address.");
    isValid = false;
  }

  if (message.length < 10) {
    showError("message", "Message must be at least 10 characters.");
    isValid = false;
  }

  if (isValid) {
    success.textContent = "Thank you, " + name + "! Your message looks good.";
    form.reset();
  }
});