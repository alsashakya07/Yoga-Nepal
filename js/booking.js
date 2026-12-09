/**
 * WhatsApp booking. Depends on config.js (WHATSAPP_NUMBER, WHATSAPP_MESSAGE).
 * Any element with data-book="Program name" opens WhatsApp with a prefilled message.
 */
function bookViaWhatsApp(programName) {
  const message = WHATSAPP_MESSAGE.replace("{program}", programName);
  const url = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
  if (/X/i.test(WHATSAPP_NUMBER)) {
    console.warn("Nepal Yoga: WHATSAPP_NUMBER is still a placeholder. Edit js/config.js.");
  }
  window.open(url, "_blank", "noopener");
}

document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-book]");
  if (!el) return;
  e.preventDefault();
  bookViaWhatsApp(el.dataset.book);
  // Close the mobile menu if a booking button inside it was used
  document.body.classList.remove("menu-open");
});

// "Explore More" links on practice cards ask about that practice via WhatsApp
document.addEventListener("click", (e) => {
  const el = e.target.closest("[data-book-link]");
  if (!el) return;
  e.preventDefault();
  bookViaWhatsApp(el.dataset.program);
});
