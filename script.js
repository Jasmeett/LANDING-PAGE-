// Full Lumina JS code goes here
// Mobile Menu Toggle
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const menuOpen = document.getElementById("menuOpen");
const menuClose = document.getElementById("menuClose");

menuBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  menuOpen.classList.toggle("hidden");
  menuClose.classList.toggle("hidden");

  const expanded = menuBtn.getAttribute("aria-expanded") === "true";
  menuBtn.setAttribute("aria-expanded", !expanded);
});

// Demo Contact Form Submission
document.getElementById("contactForm")
  .addEventListener("submit", function (e) {
    e.preventDefault();

    const name = this.querySelector("input").value || "Friend";
    alert(`Thanks, ${name}! This is a demo submission.`);

    this.reset();
  });
