const form = document.getElementById("form");

const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const messageInput = document.getElementById("message");

const nameError = document.getElementById("name-error");
const emailError = document.getElementById("email-error");
const messageError = document.getElementById("message-error");

const successMessage = document.getElementById("success");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let hasError = false;
  successMessage.textContent = "";

  // Name validation
  if (nameInput.value.trim().length < 2) {
    nameError.textContent = "Name must be at least 2 characters.";
    nameInput.setAttribute("aria-invalid", "true");
    if (!hasError) nameInput.focus();
    hasError = true;
  } else {
    nameError.textContent = "";
    nameInput.removeAttribute("aria-invalid");
  }

  // Email validation
  if (!emailInput.validity.valid) {
    emailError.textContent = "Please enter a valid email address.";
    emailInput.setAttribute("aria-invalid", "true");
    if (!hasError) emailInput.focus();
    hasError = true;
  } else {
    emailError.textContent = "";
    emailInput.removeAttribute("aria-invalid");
  }

  // Message validation
  if (messageInput.value.trim().length < 10) {
    messageError.textContent = "Message must be at least 10 characters long.";
    messageInput.setAttribute("aria-invalid", "true");
    if (!hasError) messageInput.focus();
    hasError = true;
  } else {
    messageError.textContent = "";
    messageInput.removeAttribute("aria-invalid");
  }

  if (!hasError) {
    successMessage.textContent = "Form submitted successfully!";
    form.reset();
  }
});