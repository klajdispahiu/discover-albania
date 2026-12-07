/**
 * contact.js — Contact inquiry form validation & mobile nav for about.html
 */
document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.getElementById("primary-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  const form = document.getElementById("contact-form");
  if (!form) return;

  const nameInput = document.getElementById("contact-name");
  const emailInput = document.getElementById("contact-email");
  const messageInput = document.getElementById("contact-message");

  const nameError = document.getElementById("contact-name-error");
  const emailError = document.getElementById("contact-email-error");
  const messageError = document.getElementById("contact-message-error");
  const feedbackBanner = document.getElementById("contact-feedback");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

  function setFieldError(inputEl, errorEl, message) {
    errorEl.textContent = message;
    if (message) {
      inputEl.setAttribute("aria-invalid", "true");
    } else {
      inputEl.removeAttribute("aria-invalid");
    }
  }

  function validateForm() {
    let isValid = true;

    const nameVal = nameInput.value.trim();
    if (nameVal.length < 2) {
      setFieldError(nameInput, nameError, "Please enter your full name (at least 2 characters).");
      isValid = false;
    } else {
      setFieldError(nameInput, nameError, "");
    }

    const emailVal = emailInput.value.trim();
    if (!emailPattern.test(emailVal)) {
      setFieldError(emailInput, emailError, "Please enter a valid email address.");
      isValid = false;
    } else {
      setFieldError(emailInput, emailError, "");
    }

    const messageVal = messageInput.value.trim();
    if (messageVal.length < 20) {
      setFieldError(
        messageInput,
        messageError,
        `Please enter at least 20 characters (currently ${messageVal.length}).`
      );
      isValid = false;
    } else {
      setFieldError(messageInput, messageError, "");
    }

    return isValid;
  }

  [nameInput, emailInput, messageInput].forEach((field) => {
    field.addEventListener("input", () => {
      if (!feedbackBanner.hidden) {
        feedbackBanner.hidden = true;
      }
      validateForm();
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    if (!validateForm()) {
      feedbackBanner.className = "alert alert-danger";
      feedbackBanner.textContent = "Please fix the highlighted fields before sending your inquiry.";
      feedbackBanner.hidden = false;
      return;
    }

    const senderName = nameInput.value.trim();
    feedbackBanner.className = "alert alert-success";
    feedbackBanner.textContent = `Thank you, ${senderName}! Your travel inquiry has been received. Our Albania trip specialists will reply shortly.`;
    feedbackBanner.hidden = false;

    form.reset();
    [nameInput, emailInput, messageInput].forEach((el) => el.removeAttribute("aria-invalid"));
  });
});