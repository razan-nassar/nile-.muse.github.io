const btn = document.getElementById("toggleView");
const container = document.getElementById("container");

btn.addEventListener("click", function () {
  container.classList.toggle("list");
});