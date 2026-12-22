// ===== UPDATE YOUR NUMBERS HERE =====
const portfolio = {
  cgpa: 7.80,
};
// ====================================

const setText = (selector, value) => {
  document.querySelectorAll(selector).forEach((el) => {
    el.textContent = value;
  });
};

// CGPA (home and education pages)
setText("[data-cgpa]", portfolio.cgpa.toFixed(2));

// Footer year
setText("[data-year]", new Date().getFullYear());

const themeToggle = document.querySelector("#themeToggle");
const themeIcon = document.querySelector("#themeIcon");

const savedTheme = localStorage.getItem("portfolio-theme");

if (savedTheme === "light") {
  document.documentElement.setAttribute("data-theme", "light");

  if (themeIcon) {
    themeIcon.textContent = "☀";
  }
}

if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const isLight =
      document.documentElement.getAttribute("data-theme") === "light";

    if (isLight) {
      document.documentElement.removeAttribute("data-theme");
      localStorage.setItem("portfolio-theme", "dark");

      if (themeIcon) {
        themeIcon.textContent = "☾";
      }
    } else {
      document.documentElement.setAttribute("data-theme", "light");
      localStorage.setItem("portfolio-theme", "light");

      if (themeIcon) {
        themeIcon.textContent = "☀";
      }
    }
  });
}

const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;

    filterButtons.forEach((item) => {
      item.classList.remove("active");
    });

    button.classList.add("active");

    projectCards.forEach((card) => {
      const categories = card.dataset.category.split(" ");

      const shouldShow =
        selectedFilter === "all" ||
        categories.includes(selectedFilter);

      card.style.display = shouldShow ? "" : "none";
    });
  });
});

// Project numbers and count are worked out from the cards
const projectCount = document.querySelector(".project-count");
const twoDigits = (n) => String(n).padStart(2, "0");

const updateProjectCount = () => {
  if (!projectCount) return;
  const visible = [...projectCards].filter((card) => card.style.display !== "none");
  projectCount.textContent = twoDigits(visible.length);
};

projectCards.forEach((card, index) => {
  const number = card.querySelector(".project-number");
  if (number) number.textContent = twoDigits(index + 1);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", updateProjectCount);
});

updateProjectCount();
