// Mobile menu: open and close
const menuBtn = document.getElementById("menu-btn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", isOpen);
});
// Drinks filter
const filterButtons = document.querySelectorAll("[data-filter]");
const drinks = document.querySelectorAll("[data-type]");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;
        filterButtons.forEach((b) => b.classList.toggle("active", b === button));

    drinks.forEach((drink) => {
      const show = filter === "all" || drink.dataset.type === filter;
      drink.classList.toggle("hidden", !show);
    });
  });
});
// Contact form message
const form = document.getElementById("contact-form");

if (form) {
  form.addEventListener("submit", (event) => {
    event.preventDefault(); // stay on the same page
    document.getElementById("status").textContent = "Thank you! We got your message.";
    form.reset();
  });
}