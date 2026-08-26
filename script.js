const nav = document.getElementById("navbar");
const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

window.addEventListener("scroll", () => nav.classList.toggle("scrolled", window.scrollY > 20));

menuToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", open);
  menuToggle.textContent = open ? "✕" : "☰";
});

document.querySelectorAll("#navMenu a").forEach(link => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".reveal").forEach(el => observer.observe(el));

const days = ["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday","Sunday"];
const hoursList = document.getElementById("hoursList");
const today = new Date().toLocaleDateString("en-US", { weekday: "long" });
hoursList.innerHTML = days.map(day => `
  <div class="day-row ${day === today ? "today" : ""}">
    <span>${day}${day === today ? " · Today" : ""}</span>
    <small>9:00 AM – 9:00 PM</small>
  </div>
`).join("");

const dateInput = document.querySelector('input[name="date"]');
if (dateInput) dateInput.min = new Date().toISOString().split("T")[0];

document.getElementById("appointmentForm").addEventListener("submit", e => {
  e.preventDefault();
  const form = e.currentTarget;
  if (!form.checkValidity()) {
    form.reportValidity();
    return;
  }
  document.getElementById("successMessage").style.display = "block";
  form.reset();
  dateInput.min = new Date().toISOString().split("T")[0];
});

if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  document.querySelectorAll(".reveal").forEach(el => {
    el.style.transition = "none";
    el.classList.add("visible");
  });
}
