// functions.js (full version)

(function () {
  // single init so we don't miss DOMContentLoaded if script is appended late
  function init() {
    // Smooth scroll for "Get Started" button
    const startBtn = document.querySelector('.start-btn');
    if (startBtn) {
      startBtn.addEventListener('click', function (e) {
        e.preventDefault();
        document.querySelector('#services')?.scrollIntoView({ behavior: 'smooth' });
      });
    }

    // Header hide on scroll
    let lastScrollY = window.scrollY;
    const header = document.querySelector(".main-header");
    window.addEventListener("scroll", () => {
      if (!header) return;
      if (window.scrollY > lastScrollY && window.scrollY > 80) {
        header.classList.add("is-hidden");
      } else {
        header.classList.remove("is-hidden");
      }
      lastScrollY = window.scrollY;
    });

    // Smooth scroll for internal anchor links (#)
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
      anchor.addEventListener("click", function (e) {
        const href = this.getAttribute("href");
        const target = document.querySelector(href);
        if (target) {
          e.preventDefault();
          target.scrollIntoView({ behavior: "smooth", block: "start" });
        }
      });
    });

    // Hamburger toggle
    const hamburger = document.getElementById('hamburger');
    const nav = document.querySelector('nav');
    if (hamburger) {
      hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        nav?.classList.toggle('active');
      });
    }

    // Lightbox logic (installation images)
    const lightbox = document.getElementById("lightbox");
    const lightboxImg = document.getElementById("lightbox-img");
    const closeBtn = document.querySelector(".close");

    if (lightbox && lightboxImg && closeBtn) {
      let scale = 1;
      let originX = 0;
      let originY = 0;
      let startX = 0;
      let startY = 0;
      let isDragging = false;

      // Open lightbox
      document.querySelectorAll(".installation-section img").forEach(img => {
        img.addEventListener("click", () => {
          lightbox.style.display = "flex";
          scale = 1;
          originX = 0;
          originY = 0;
          lightboxImg.style.transform = `translate(0px, 0px) scale(1)`;

          if (img.id === "aop-thumb") {
            const fullImage = document.getElementById("aop-full");
            if (fullImage) {
              lightboxImg.src = fullImage.src;
              lightboxImg.alt = fullImage.alt || "";
              lightboxImg.classList.add("aop-full");
            }
          } else {
            lightboxImg.src = img.src;
            lightboxImg.alt = img.alt || "";
            lightboxImg.classList.remove("aop-full");
          }
          lightboxImg.style.cursor = "grab";
        });
      });

      // Close handlers
      closeBtn.addEventListener("click", () => (lightbox.style.display = "none"));
      lightbox.addEventListener("click", (e) => {
        if (e.target === lightbox) lightbox.style.display = "none";
      });

      // Wheel zoom
      lightboxImg.addEventListener("wheel", (e) => {
        e.preventDefault();
        if (e.deltaY < 0) scale = Math.min(scale + 0.1, 5);
        else scale = Math.max(scale - 0.1, 1);
        if (scale === 1) { originX = 0; originY = 0; }
        lightboxImg.style.transform = `translate(${originX}px, ${originY}px) scale(${scale})`;
      });

      // Right-click drag (only when zoomed)
      lightboxImg.addEventListener("mousedown", (e) => {
        if (e.button !== 2 || scale <= 1) return;
        isDragging = true;
        startX = e.clientX - originX;
        startY = e.clientY - originY;
        lightboxImg.style.cursor = "grabbing";
      });

      const stopDragging = () => {
        isDragging = false;
        lightboxImg.style.cursor = "grab";
      };

      document.addEventListener("mousemove", (e) => {
        if (!isDragging) return;
        originX = e.clientX - startX;
        originY = e.clientY - startY;
        lightboxImg.style.transform = `translate(${originX}px, ${originY}px) scale(${scale})`;
      });

      document.addEventListener("mouseup", stopDragging);
      document.addEventListener("mouseleave", stopDragging);

      // Double-click reset & disable default context menu on image
      lightboxImg.addEventListener("dblclick", () => {
        scale = 1;
        originX = 0;
        originY = 0;
        lightboxImg.style.transform = `translate(0px, 0px) scale(1)`;
      });
      lightboxImg.addEventListener("contextmenu", (e) => e.preventDefault());
    }

    // Fade-in on scroll (Intersection Observer)
    const fadeEls = document.querySelectorAll('.fade-in');
    if (fadeEls.length) {
      const observer = new IntersectionObserver((entries, obs) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('show'); // match CSS: .fade-in.show
            obs.unobserve(entry.target); // animate only once
          }
        });
      }, { threshold: 0.15 });

      fadeEls.forEach(el => observer.observe(el));
    }

    // Hero overlay fade-in (opacity only, no slide)
    const heroEls = document.querySelectorAll('.hero-overlay');
    if (heroEls.length) {
      heroEls.forEach(el => {
        setTimeout(() => {
          el.style.transition = "opacity 1.2s ease-in-out";
          el.style.opacity = 1;
        }, 500); // slight delay for cinematic effect
      });
    }
  } // end init

  // run init now or on DOMContentLoaded if still loading
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
