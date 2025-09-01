// Smooth scroll for "Get Started" button
document.querySelector('.start-btn')?.addEventListener('click', function (e) {
  e.preventDefault();
  document.querySelector('#services')?.scrollIntoView({
    behavior: 'smooth'
  });
});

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

// Smooth scroll for internal anchor links (#)
document.addEventListener("DOMContentLoaded", function () {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({
          behavior: "smooth",
          block: "start"
        });
      }
    });
  });
});