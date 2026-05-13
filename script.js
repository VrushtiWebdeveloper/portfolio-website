/* =====================================================
   VRUSHTI CHAUDHARY — PORTFOLIO JAVASCRIPT
   Multi-page version: no anchor scroll hijacking
===================================================== */

/* ---- 1. TYPING ANIMATION (Hero role) ---- */
const roles = ["Web Developer", "Frontend Developer", "PHP Developer", "UI Enthusiast"];
let roleIndex = 0, charIndex = 0, isDeleting = false;
const typedEl = document.getElementById("typed-role");

function typeEffect() {
  if (!typedEl) return;
  const currentRole = roles[roleIndex];
  typedEl.textContent = isDeleting
    ? currentRole.substring(0, charIndex - 1)
    : currentRole.substring(0, charIndex + 1);
  isDeleting ? charIndex-- : charIndex++;
  let delay = isDeleting ? 60 : 100;
  if (!isDeleting && charIndex === currentRole.length) { delay = 1800; isDeleting = true; }
  else if (isDeleting && charIndex === 0) { isDeleting = false; roleIndex = (roleIndex + 1) % roles.length; delay = 400; }
  setTimeout(typeEffect, delay);
}
setTimeout(typeEffect, 800);


/* ---- 2. SCROLL REVEAL ---- */
const revealEls = document.querySelectorAll(".reveal-up, .reveal-left, .reveal-right, .reveal-scale");
const revealObs = new IntersectionObserver((entries) => {
  entries.forEach(e => { if (e.isIntersecting) { e.target.classList.add("revealed"); revealObs.unobserve(e.target); } });
}, { threshold: 0.12, rootMargin: "0px 0px -60px 0px" });
revealEls.forEach(el => revealObs.observe(el));


/* ---- 3. SKILL BAR ANIMATION ---- */
const skillBars = document.querySelectorAll(".skill-fill");
const skillObs = new IntersectionObserver((entries) => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      setTimeout(() => { e.target.style.width = e.target.getAttribute("data-width") + "%"; }, 300);
      skillObs.unobserve(e.target);
    }
  });
}, { threshold: 0.4 });
skillBars.forEach(b => skillObs.observe(b));


/* ---- 4. NAVBAR SCROLL SHADOW ---- */
const navbar = document.getElementById("mainNav");
function updateNavbar() { navbar && (window.scrollY > 60 ? navbar.classList.add("scrolled") : navbar.classList.remove("scrolled")); }
window.addEventListener("scroll", updateNavbar, { passive: true });
updateNavbar();


/* ---- 5. BACK TO TOP ---- */
const backToTopBtn = document.getElementById("backToTop");
window.addEventListener("scroll", () => {
  backToTopBtn && (window.scrollY > 400 ? backToTopBtn.classList.add("visible") : backToTopBtn.classList.remove("visible"));
}, { passive: true });
function scrollToTop() { window.scrollTo({ top: 0, behavior: "smooth" }); }


/* ---- 6. CONTACT FORM ---- */
function submitForm() {
  const name    = document.getElementById("name")?.value.trim();
  const email   = document.getElementById("email")?.value.trim();
  const message = document.getElementById("message")?.value.trim();
  if (!name || !email || !message) { shakeForm(); return; }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { shakeForm(); return; }
  const successMsg = document.getElementById("formSuccess");
  successMsg?.classList.remove("d-none");
  ["name","email","subject","message"].forEach(id => { const el = document.getElementById(id); if(el) el.value = ""; });
  setTimeout(() => successMsg?.classList.add("d-none"), 5000);
  successMsg?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
function shakeForm() {
  const fc = document.querySelector(".contact-form-card");
  if (!fc) return;
  fc.style.animation = "shakeForm 0.5s ease";
  setTimeout(() => { fc.style.animation = ""; }, 600);
}
const shakeStyle = document.createElement("style");
shakeStyle.textContent = `@keyframes shakeForm{0%,100%{transform:translateX(0);}20%{transform:translateX(-8px);}40%{transform:translateX(8px);}60%{transform:translateX(-6px);}80%{transform:translateX(6px);}}`;
document.head.appendChild(shakeStyle);


/* ---- 7. HERO INITIAL REVEAL ---- */
window.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".hero-section .reveal-up, .hero-section .reveal-scale")
    .forEach(el => setTimeout(() => el.classList.add("revealed"), 100));
});


/* ---- 8. PROJECT CARD TILT ---- */
document.querySelectorAll(".project-card").forEach(card => {
  card.addEventListener("mousemove", e => {
    const r = card.getBoundingClientRect();
    const rx = ((e.clientY - r.top  - r.height/2) / (r.height/2)) * -4;
    const ry = ((e.clientX - r.left - r.width/2)  / (r.width/2))  *  4;
    card.style.transform = `perspective(1000px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(-8px)`;
  });
  card.addEventListener("mouseleave", () => { card.style.transition = "transform 0.5s ease"; card.style.transform = ""; });
  card.addEventListener("mouseenter", () => { card.style.transition = "transform 0.15s ease"; });
});


/* ---- 9. MOBILE NAVBAR CLOSE ON OUTSIDE CLICK ---- */
document.addEventListener("click", e => {
  const navMenu = document.getElementById("navMenu");
  const toggler = document.querySelector(".navbar-toggler");
  if (navMenu?.classList.contains("show") && !navMenu.contains(e.target) && !toggler?.contains(e.target)) {
    bootstrap.Collapse.getOrCreateInstance(navMenu).hide();
  }
});