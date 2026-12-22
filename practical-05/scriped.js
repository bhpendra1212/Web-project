const button = document.getElementById("helloBtn");
const message = document.getElementById("message");

button.addEventListener("click", function () {
  message.textContent = "Thanks for visiting my portfolio!";
});