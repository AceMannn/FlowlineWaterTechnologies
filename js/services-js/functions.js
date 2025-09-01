// ✅ Three dots toggle with smooth transition
document.querySelectorAll(".three-dots").forEach((dots, index) => {
  const details = document.querySelectorAll(".service-details")[index];

  dots.addEventListener("click", () => {
    const isActive = details.parentElement.classList.contains("active");

    // Toggle active class on parent .service-item
    details.parentElement.classList.toggle("active");

    // Rotate dots properly
    dots.style.transform = isActive ? "rotate(0deg)" : "rotate(90deg)";
  });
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

// ✅ Hamburger toggle
const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('nav');

if (hamburger && nav) {
  hamburger.addEventListener('click', () => {
    hamburger.classList.toggle('active');
    nav.classList.toggle('active');
  });
}

// ✅ Header hide/show on scroll
let lastScrollY = window.scrollY;
const header = document.querySelector(".main-header");

if (header) {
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
}
