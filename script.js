const button = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("portfolio-theme");
const revealItems = document.querySelectorAll(".reveal");
const photo = document.querySelector(".profile-photo");
const navLinks = document.querySelectorAll(".nav-link");
const menuToggle = document.querySelector("#menu-toggle");
const navContainer = document.querySelector("#nav-links");
const sectionChips = document.querySelectorAll(".section-chip");
const trackedSections = document.querySelectorAll("section[id]");

if (savedTheme === "dark") {
  document.body.classList.add("dark");
}

button?.addEventListener("click", () => {
  document.body.classList.toggle("dark");

  const currentTheme = document.body.classList.contains("dark") ? "dark" : "light";
  localStorage.setItem("portfolio-theme", currentTheme);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
      }
    });
  },
  {
    threshold: 0.2,
  }
);

revealItems.forEach((item) => {
  if (!item.classList.contains("is-visible")) {
    observer.observe(item);
  }
});

menuToggle?.addEventListener("click", () => {
  const isOpen = navContainer?.classList.toggle("is-open");
  menuToggle.setAttribute("aria-expanded", String(Boolean(isOpen)));
});

const setActiveNavigation = (id) => {
  navLinks.forEach((link) => {
    const isActive = link.getAttribute("href") === `#${id}`;
    link.classList.toggle("active", isActive);
  });

  sectionChips.forEach((chip) => {
    const isActive = chip.dataset.target === `#${id}`;
    chip.classList.toggle("active", isActive);
  });
};

const sectionObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        setActiveNavigation(entry.target.id);
      }
    });
  },
  {
    threshold: 0.45,
  }
);

trackedSections.forEach((section) => {
  sectionObserver.observe(section);
});

sectionChips.forEach((chip) => {
  chip.addEventListener("click", () => {
    const target = chip.dataset.target;
    document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    sectionChips.forEach((item) => item.classList.remove("active"));
    chip.classList.add("active");
  });
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navContainer?.classList.remove("is-open");
    menuToggle?.setAttribute("aria-expanded", "false");
  });
});
