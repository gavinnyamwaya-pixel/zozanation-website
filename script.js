// ZOZANATION Tours & Travel - site interactions
const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

document.getElementById("year").textContent = new Date().getFullYear();

// Replace this address with the official company email before publishing.
const BUSINESS_EMAIL = "hello@zozanation.co.ke";

document.getElementById("bookingForm").addEventListener("submit", event => {
  event.preventDefault();
  const form = event.currentTarget;
  if (!form.reportValidity()) return;

  const data = new FormData(form);
  const subject = `Trip enquiry from ${data.get("name")} - ZOZANATION`;
  const body = [
    `Name: ${data.get("name")}`,
    `Email: ${data.get("email")}`,
    `Destination: ${data.get("destination")}`,
    `Travellers: ${data.get("travellers")}`,
    `Travel date: ${data.get("date") || "Not specified"}`,
    `Travel style: ${data.get("style")}`,
    `Message: ${data.get("message") || "No additional message"}`
  ].join("\n");

  document.getElementById("formStatus").textContent =
    "Your email app should open with the enquiry ready. Review it and press Send.";
  window.location.href = `mailto:${BUSINESS_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
});
