// Wait for DOM (IMPORTANT FIX)
document.addEventListener("DOMContentLoaded", () => {

  // Smooth scroll
  document.querySelectorAll("nav a").forEach(link => {
    link.addEventListener("click", function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });

  // Active nav highlight
  const sections = document.querySelectorAll("section");
  const navLinks = document.querySelectorAll("nav a");

  window.addEventListener("scroll", () => {
    let current = "";

    sections.forEach(section => {
      const sectionTop = section.offsetTop - 150;
      if (window.scrollY >= sectionTop) {
        current = section.getAttribute("id");
      }
    });

    navLinks.forEach(link => {
      link.classList.remove("text-yellow-400");
      if (link.getAttribute("href") === "#" + current) {
        link.classList.add("text-yellow-400");
      }
    });
  });

  // Fade animation
  const revealElements = document.querySelectorAll("section");

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
      }
    });
  });

  revealElements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(30px)";
    el.style.transition = "all 0.6s ease";
    observer.observe(el);
  });

  // Image fallback
  document.querySelectorAll("img").forEach(img => {
    img.onerror = () => {
      img.src = "https://via.placeholder.com/400x300?text=WCE";
    };
  });

});

let scrollAmount = 0;

function slideRight() {
  const slider = document.getElementById("alumniSlider");
  scrollAmount += 300;
  slider.scrollTo({
    left: scrollAmount,
    behavior: "smooth"
  });
}

function slideLeft() {
  const slider = document.getElementById("alumniSlider");
  scrollAmount -= 300;
  slider.scrollTo({
    left: scrollAmount,
    behavior: "smooth"
  });
}

// Notice auto scroll (optional)
setInterval(() => {
  const notices = document.querySelectorAll(".space-y-4 div");
  if (notices.length > 0) {
    notices[0].parentNode.appendChild(notices[0]);
  }
}, 3000);