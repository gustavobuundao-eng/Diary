const siteAssets = {
  cursorUrl: "",
};

const cursor = document.querySelector(".custom-cursor");
const navToggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".site-nav");
const navLinks = document.querySelectorAll(".site-nav a");
const galleryButton = document.querySelector('[data-action="shuffle-gallery"]');
const contactForm = document.querySelector(".contact-form");

if (siteAssets.cursorUrl) {
  document.documentElement.style.setProperty("--cursor-url", `url("${siteAssets.cursorUrl}")`);
}

window.addEventListener("pointermove", (event) => {
  if (!cursor) return;
  cursor.classList.add("is-visible");
  cursor.style.transform = `translate(${event.clientX - 4}px, ${event.clientY - 2}px)`;
});

navToggle?.addEventListener("click", () => {
  const isOpen = nav?.classList.toggle("is-open") ?? false;
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.forEach((item) => item.classList.remove("is-active"));
    link.classList.add("is-active");
    nav?.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});

galleryButton?.addEventListener("click", () => {
  document.querySelectorAll(".mini-polaroid").forEach((card, index) => {
    const tilt = [-5, 2, -1, 4, -3][Math.floor(Math.random() * 5)];
    const lift = index === 1 ? 28 : Math.floor(Math.random() * 18);
    card.style.transform = `rotate(${tilt}deg) translateY(${lift}px)`;
  });
});

contactForm?.addEventListener("submit", (event) => {
  event.preventDefault();
  const button = contactForm.querySelector("button");
  if (!button) return;
  const originalText = button.textContent;
  button.textContent = "Recado colado";
  button.disabled = true;

  window.setTimeout(() => {
    contactForm.reset();
    button.textContent = originalText;
    button.disabled = false;
  }, 1400);
});
