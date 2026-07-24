const form = document.getElementById("form");
const emailInput = document.getElementById("email");

function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

function showError() {
  form.classList.add("form--error");
}

function clearError() {
  form.classList.remove("form--error");
}

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  const email = emailInput.value.trim();

  if (!email || !isValidEmail(email)) {
    showError();
    emailInput.focus();
    return;
  }

  clearError();

  try {
    // TODO: Finish request
    console.log("Form submitted:", email);

    form.reset();
  } catch (error) {
    console.error("Submission failed:", error);
    showError();
  }
});

// Optional: remove error while typing
emailInput.addEventListener("input", () => {
  if (isValidEmail(emailInput.value)) {
    clearError();
  }
});
