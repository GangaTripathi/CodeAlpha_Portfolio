// ---- Terminal typing effect ----
function typeText(elementId, text, speed = 60) {
  const el = document.getElementById(elementId);
  let i = 0;
  function type() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(type, speed);
    }
  }
  type();
}

window.addEventListener("DOMContentLoaded", () => {
  typeText("typedName", "Your Name", 70);
  setTimeout(() => {
    typeText("typedRole", "Frontend Development Intern @ CodeAlpha", 40);
  }, 900);
});

// ---- Scroll reveal for sections ----
const sections = document.querySelectorAll(".section");

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, { threshold: 0.15 });

sections.forEach(section => observer.observe(section));

// ---- Mobile nav toggle ----
const navToggle = document.getElementById("navToggle");
const navLinks = document.querySelector(".nav-links");

navToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// close mobile menu after clicking a link
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
  });
});
