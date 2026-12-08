const menuToggle = document.getElementById("menuToggle");
const mainNav = document.getElementById("mainNav");

menuToggle.addEventListener("click", () => {
  const isOpen = mainNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.textContent = isOpen ? "×" : "☰";
});

mainNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    mainNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

const filterButtons = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll(".destination-card");
const searchInput = document.getElementById("searchInput");
const emptyState = document.getElementById("emptyState");
let activeFilter = "all";

function updateDestinations() {
  const searchTerm = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  cards.forEach((card) => {
    const categoryMatches = activeFilter === "all" || card.dataset.category === activeFilter;
    const nameMatches = card.dataset.name.toLowerCase().includes(searchTerm);
    const shouldShow = categoryMatches && nameMatches;
    card.hidden = !shouldShow;
    if (shouldShow) visibleCount++;
  });

  emptyState.hidden = visibleCount !== 0;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("selected"));
    button.classList.add("selected");
    activeFilter = button.dataset.filter;
    updateDestinations();
  });
});

searchInput.addEventListener("input", updateDestinations);

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();
  const visitorName = document.getElementById("visitorName").value.trim();
  formMessage.textContent = `Thank you, ${visitorName}! This demo form is working. A server connection is not configured yet.`;
  contactForm.reset();
});
