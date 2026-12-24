// Demo configuration: add the café's real WhatsApp number before using this
// format: country code + number, digits only, e.g. 919876543210
const WHATSAPP_NUMBER = "";

const menuFilters = document.querySelectorAll(".filter");
const menuCards = document.querySelectorAll(".menu-card");

menuFilters.forEach((button) => {
  button.addEventListener("click", () => {
    const selected = button.dataset.filter;
    menuFilters.forEach((item) => {
      const active = item === button;
      item.classList.toggle("active", active);
      item.setAttribute("aria-pressed", String(active));
    });
    menuCards.forEach((card) => {
      card.hidden = selected !== "all" && card.dataset.category !== selected;
    });
  });
});

const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");
menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Open navigation");
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

document.getElementById("contactForm").addEventListener("submit", (event) => {
  event.preventDefault();
  const form = event.currentTarget;
  const name = form.elements.name.value.trim();
  const phone = form.elements.phone.value.trim();
  const message = form.elements.message.value.trim();
  const status = document.getElementById("formStatus");

  if (!WHATSAPP_NUMBER) {
    status.textContent = `Demo only: your form works, but no message was sent. Add the business WhatsApp number in script.js to enable enquiries. Thank you, ${name}.`;
    return;
  }

  if (!/^\d{10,15}$/.test(WHATSAPP_NUMBER)) {
    status.textContent = "The WhatsApp number in script.js needs to be corrected (country code + number, digits only).";
    return;
  }

  const text = `Hello! My name is ${name}. My phone number is ${phone}. ${message}`;
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  window.open(url, "_blank", "noopener,noreferrer");
  status.textContent = "WhatsApp opened with your enquiry. Please press Send there to contact the café.";
});
