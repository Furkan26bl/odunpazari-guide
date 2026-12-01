document.addEventListener("DOMContentLoaded", () => {
  initContrastToggle();
  initAccessibleForm();
  initLandmarkFilter();
});

/* 1. HIGH-CONTRAST / THEME TOGGLE */
function initContrastToggle() {
  const navCollapse = document.getElementById("mainNav");
  if (!navCollapse) return;

  const toggleBtn = document.createElement("button");
  toggleBtn.type = "button";
  toggleBtn.id = "contrast-toggle";
  toggleBtn.className = "btn btn-outline-warning btn-sm ms-lg-3 mt-2 mt-lg-0";
  toggleBtn.setAttribute("aria-pressed", "false");
  toggleBtn.textContent = "High Contrast";
  navCollapse.appendChild(toggleBtn);

  if (localStorage.getItem("odunpazari_high_contrast") === "true") {
    document.body.classList.add("high-contrast-mode");
    toggleBtn.setAttribute("aria-pressed", "true");
    toggleBtn.textContent = "Standard Theme";
  }

  toggleBtn.addEventListener("click", () => {
    const isHighContrast = document.body.classList.toggle("high-contrast-mode");
    toggleBtn.setAttribute("aria-pressed", String(isHighContrast));
    toggleBtn.textContent = isHighContrast ? "Standard Theme" : "High Contrast";
    localStorage.setItem("odunpazari_high_contrast", String(isHighContrast));
  });
}

/* 2. ACCESSIBLE FORM VALIDATION (contact.html) */
function initAccessibleForm() {
  const form = document.querySelector("main form");
  if (!form) return;

  const feedbackBox = document.createElement("div");
  feedbackBox.id = "form-feedback";
  feedbackBox.setAttribute("role", "alert");
  feedbackBox.setAttribute("aria-live", "polite");
  feedbackBox.className = "mt-3";
  form.appendChild(feedbackBox);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    if (!form.checkValidity()) {
      form.reportValidity();
      feedbackBox.innerHTML = '<div class="alert alert-danger">Please complete all required fields (*) correctly.</div>';
      return;
    }
    const nameInput = document.getElementById("full-name");
    const visitorName = nameInput ? nameInput.value.trim() : "Visitor";
    feedbackBox.innerHTML = `<div class="alert alert-success">Thank you, <strong>${visitorName}</strong>! Your inquiry has been received.</div>`;
    form.reset();
  });
}

/* 3. INTERACTIVE LANDMARK FILTER (places.html) */
function initLandmarkFilter() {
  const landmarkGrid = document.querySelector("main .row.g-4.mb-5");
  if (!landmarkGrid) return;

  const cards = Array.from(landmarkGrid.children);
  const filterBar = document.createElement("div");
  filterBar.className = "quick-links-flex mb-3";

  [
    { label: "All Sites", filter: "all" },
    { label: "Architecture & Heritage", filter: "heritage" },
    { label: "Museums & Craft", filter: "museum" }
  ].forEach((cat, index) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = index === 0 ? "btn btn-primary btn-sm" : "btn btn-outline-primary btn-sm";
    btn.textContent = cat.label;

    btn.addEventListener("click", () => {
      filterBar.querySelectorAll("button").forEach((b) => (b.className = "btn btn-outline-primary btn-sm"));
      btn.className = "btn btn-primary btn-sm";

      cards.forEach((col) => {
        const text = col.textContent.toLowerCase();
        if (cat.filter === "all") col.style.display = "";
        else if (cat.filter === "heritage") col.style.display = text.includes("unesco") || text.includes("16th-century") ? "" : "none";
        else if (cat.filter === "museum") col.style.display = text.includes("museum") || text.includes("craft") ? "" : "none";
      });
    });
    filterBar.appendChild(btn);
  });

  landmarkGrid.parentNode.insertBefore(filterBar, landmarkGrid);
}
