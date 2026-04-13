// ---------------------------------------------
// Campus Life Super App MVP JavaScript
// This file contains the interactive features
// for the Home, Events, and Dining pages.
// ---------------------------------------------

// Home page: random campus tip output
const showTipBtn = document.querySelector("#show-tip-btn");
const tipOutput = document.querySelector("#tip-output");

if (showTipBtn && tipOutput) {
  const tips = [
    "Check the events page every Monday for new student activities.",
    "Visit dining before noon to avoid the biggest lunch rush.",
    "Use the app navigation to quickly jump between campus resources."
  ];

  showTipBtn.addEventListener("click", () => {
    const randomIndex = Math.floor(Math.random() * tips.length);
    tipOutput.textContent = tips[randomIndex];
  });
}

// Home page: API placeholder setup
const loadApiBtn = document.querySelector("#load-api-btn");
const apiOutput = document.querySelector("#api-output");

if (loadApiBtn && apiOutput) {
  loadApiBtn.addEventListener("click", async () => {
    apiOutput.textContent =
      "API integration placeholder: a future version could fetch live campus announcements here.";

    // Example structure for future API work:
    // const endpoint = "PASTE_API_URL_HERE";
    // const response = await fetch(endpoint);
    // const data = await response.json();
    // apiOutput.textContent = data.message;
  });
}

// Events page: filter cards by category
const filterButtons = document.querySelectorAll(".filter-btn");
const eventCards = document.querySelectorAll(".event-card");

if (filterButtons.length > 0 && eventCards.length > 0) {
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const category = button.dataset.category;

      eventCards.forEach((card) => {
        if (category === "all" || card.dataset.category === category) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
}

// Dining page: show and hide dining hours
const toggleHoursBtn = document.querySelector("#toggle-hours-btn");
const hoursList = document.querySelector("#hours-list");

if (toggleHoursBtn && hoursList) {
  toggleHoursBtn.addEventListener("click", () => {
    hoursList.classList.toggle("d-none");
  });
}