// 1. Mobile Navigation Toggle
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("active");
});

// Close mobile menu when a link is clicked
navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
  });
});

// 2. Scroll-Reveal Animations using IntersectionObserver
const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 }
);

revealElements.forEach((el) => observer.observe(el));

// 3. Interactive CTA Modal Logic
const modal = document.getElementById("signupModal");
const openButtons = document.querySelectorAll(".open-modal");
const closeButton = document.getElementById("closeModal");
const signupForm = document.getElementById("signupForm");
const formFeedback = document.getElementById("formFeedback");

openButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    modal.classList.add("active");
    navLinks.classList.remove("active");
  });
});

closeButton.addEventListener("click", () => {
  modal.classList.remove("active");
  formFeedback.textContent = "";
});

// Close modal when clicking outside the box
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    modal.classList.remove("active");
    formFeedback.textContent = "";
  }
});

// Handle Form Submission
signupForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = document.getElementById("emailInput").value;
  formFeedback.textContent = `Welcome! An invite link has been sent to ${email}.`;
  signupForm.reset();
});