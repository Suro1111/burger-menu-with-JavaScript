const burger = document.querySelector(".burger");
const a = document.querySelectorAll("nav a");
burger.onclick = () => document.body.classList.toggle("active");
a.forEach(a => a.onclick = () => document.body.classList.toggle("active"))