import "./style.css";
import "@fortawesome/fontawesome-free/css/all.min.css";
const password = document.getElementById("password");
const eye = document.getElementById("eye");
const eyeSlash = document.getElementById("eyeslash");
const btn = document.getElementById("btn");

eyeSlash.addEventListener("click", () => {
  password.type = "text";
  eyeSlash.classList.add("hidden");
  eye.classList.remove("hidden");
});

eye.addEventListener("click", () => {
  password.type = "password";
  eye.classList.add("hidden");
  eyeSlash.classList.remove("hidden");
});

btn.addEventListener("click", (event) => {
  event.preventDefault();
  alert("Form submitted!");
});
