// ✅ Hamburger toggle
const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('nav');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  nav.classList.toggle('active');
});

let lastScrollY = window.scrollY;
const header = document.querySelector(".main-header");

window.addEventListener("scroll", () => {
  if (window.scrollY > lastScrollY && window.scrollY > 80) {
    // scrolling down → hide header
    header.classList.add("is-hidden");
  } else {
    // scrolling up or near top → show header
    header.classList.remove("is-hidden");
  }
  lastScrollY = window.scrollY;
});