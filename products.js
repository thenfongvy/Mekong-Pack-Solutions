// ===== Hamburger menu =====
const toggle = document.querySelector(".nav-toggle");
const nav = document.querySelector(".main-nav");

function closeMenu() {
  nav.classList.remove("open");
  toggle.classList.remove("active");
  toggle.setAttribute("aria-expanded", "false");
}

toggle.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("open");
  toggle.classList.toggle("active", isOpen);
  toggle.setAttribute("aria-expanded", isOpen);
});

// Close the menu when a link is clicked
nav.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));

// Reset if the screen grows back to desktop size
window.addEventListener("resize", () => {
  if (window.innerWidth > 768) closeMenu();
});

// ===== Search + Filter (Products page) =====
const searchInput = document.getElementById("searchInput");
const searchBox = document.querySelector(".search-box");
const clearBtn = document.getElementById("searchClear");
const noResult = document.getElementById("noResult");
const filterBtns = document.querySelectorAll(".filter-btn");
const cards = document.querySelectorAll("#productGrid .product-card"); // Products page cards only

const selectPrompt = document.getElementById("selectPrompt");

let activeFilter = null; // nothing selected yet, so no products are shown

function applyFilters() {
  const query = searchInput.value.trim().toLowerCase();
  let visibleCount = 0;

  searchBox.classList.toggle("has-text", searchInput.value.length > 0);

  // No filter selected yet: hide every product and show the prompt
  if (activeFilter === null) {
    cards.forEach((card) => card.classList.add("is-hidden"));
    selectPrompt.classList.add("show");
    noResult.classList.remove("show");
    return;
  }

  selectPrompt.classList.remove("show");

  cards.forEach((card) => {
    // search only the product text, not the "Ask about this product" button
    const text = card
      .querySelectorAll(".type, h2, .description")
      .length
      ? [...card.querySelectorAll(".type, h2, .description")]
          .map((el) => el.textContent)
          .join(" ")
          .toLowerCase()
      : "";

    const matchCategory =
      activeFilter === "all" || card.dataset.category === activeFilter;
    const matchSearch = text.includes(query);
    const show = matchCategory && matchSearch;

    card.classList.toggle("is-hidden", !show);
    if (show) visibleCount++;
  });

  noResult.classList.toggle("show", visibleCount === 0);
}

searchInput.addEventListener("input", applyFilters);

filterBtns.forEach((btn) => {
  btn.addEventListener("click", () => {
    activeFilter = btn.dataset.filter;
    filterBtns.forEach((b) => b.classList.toggle("active", b === btn));
    applyFilters();
  });
});

clearBtn.addEventListener("click", () => {
  searchInput.value = "";
  applyFilters();
  searchInput.focus();
});

// Press "/" to focus the search box, Esc to clear it
document.addEventListener("keydown", (e) => {
  if (e.key === "/" && document.activeElement !== searchInput) {
    e.preventDefault();
    searchInput.focus();
  }
  if (e.key === "Escape" && document.activeElement === searchInput) {
    searchInput.value = "";
    applyFilters();
    searchInput.blur();
  }
});

applyFilters();
