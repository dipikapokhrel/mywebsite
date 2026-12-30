/* ==========================================================================
   Contact Form Validation (Frontend Demo Only)
   NOTE: Does not send messages without a backend or email service.
   ========================================================================== */

(() => {
  "use strict";

  const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  const RECIPIENT_EMAIL = "deepikapokhrel62@gmail.com";

  document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("contact-form");
    const statusBox = document.getElementById("form-status");
    if (!form || !statusBox) return;

    const fields = {
      name: form.querySelector("#name"),
      email: form.querySelector("#email"),
      subject: form.querySelector("#subject"),
      message: form.querySelector("#message"),
    };

    const touched = new Set();

    const validators = {
      name(value) {
        if (!value) return "Please enter your full name.";
        if (value.length < 2) return "Name must be at least 2 characters long.";
        return "";
      },
      email(value) {
        if (!value) return "Please enter your email address.";
        if (!EMAIL_PATTERN.test(value)) return "Please enter a valid email address (e.g., name@example.com).";
        return "";
      },
      subject(value) {
        if (!value) return "Please enter a subject for your message.";
        if (value.length < 3) return "Subject must be at least 3 characters long.";
        return "";
      },
      message(value) {
        if (!value) return "Please write a message before submitting.";
        if (value.length < 10) return "Message must be at least 10 characters long.";
        return "";
      },
    };

    function showFieldError(key, errorMessage) {
      const input = fields[key];
      const errorEl = document.getElementById(`${key}-error`);
      if (!input || !errorEl) return;

      const hasError = Boolean(errorMessage);
      input.setAttribute("aria-invalid", String(hasError));
      errorEl.textContent = errorMessage;
    }

    function validateField(key) {
      const input = fields[key];
      if (!input) return true;

      const value = input.value.trim();
      const errorMessage = validators[key](value);
      showFieldError(key, errorMessage);
      return !errorMessage;
    }

    function clearStatus() {
      statusBox.textContent = "";
      statusBox.className = "form-status";
    }

    function showErrorStatus(message) {
      statusBox.textContent = message;
      statusBox.className = "form-status form-status--error is-visible";
    }

    function showDemoSuccessStatus(values) {
      statusBox.textContent = "";
      statusBox.className = "form-status form-status--info is-visible";

      const title = document.createElement("strong");
      title.textContent = "Validation passed. No message was sent.";
      statusBox.appendChild(title);

      const desc = document.createElement("p");
      desc.style.marginTop = "0.35rem";
      desc.textContent =
        "This site has no backend or email service connected yet. " +
        `Use the button below to open a draft addressed to ${RECIPIENT_EMAIL} in your email app.`;
      statusBox.appendChild(desc);

      const mailtoSubject = encodeURIComponent(values.subject);
      const mailtoBody = encodeURIComponent(
        `Name: ${values.name}\nEmail: ${values.email}\n\n${values.message}`
      );
      const mailtoUrl = `mailto:${RECIPIENT_EMAIL}?subject=${mailtoSubject}&body=${mailtoBody}`;

      const actions = document.createElement("div");
      actions.className = "form-status-actions";

      const draftLink = document.createElement("a");
      draftLink.className = "btn btn-pastel btn-sm";
      draftLink.href = mailtoUrl;
      draftLink.textContent = "Open Email Draft";

      actions.appendChild(draftLink);
      statusBox.appendChild(actions);
    }

    // Live validation after blur or submit attempt
    Object.keys(fields).forEach((key) => {
      const input = fields[key];
      if (!input) return;

      input.addEventListener("blur", () => {
        touched.add(key);
        validateField(key);
      });

      input.addEventListener("input", () => {
        if (touched.has(key)) {
          validateField(key);
        }
      });
    });

    form.addEventListener("submit", (event) => {
      event.preventDefault();
      clearStatus();

      let firstInvalid = null;
      let allValid = true;

      Object.keys(fields).forEach((key) => {
        touched.add(key);
        const isValid = validateField(key);
        if (!isValid) {
          allValid = false;
          if (!firstInvalid) firstInvalid = fields[key];
        }
      });

      if (!allValid) {
        showErrorStatus("Please fix the highlighted fields before continuing.");
        if (firstInvalid) firstInvalid.focus();
        return;
      }

      showDemoSuccessStatus({
        name: fields.name.value.trim(),
        email: fields.email.value.trim(),
        subject: fields.subject.value.trim(),
        message: fields.message.value.trim(),
      });
    });

    form.addEventListener("reset", () => {
      touched.clear();
      clearStatus();
      Object.keys(fields).forEach((key) => showFieldError(key, ""));
    });
  });
})();
