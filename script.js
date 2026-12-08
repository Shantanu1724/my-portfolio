const button = document.getElementById("theme-toggle");

button.addEventListener("click", function () {
  document.body.classList.toggle("light");

  if (document.body.classList.contains("light")) {
    button.textContent = "Dark mode";
  } else {
    button.textContent = "Light mode";
  }
});