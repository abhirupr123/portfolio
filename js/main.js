// FormSubmit AJAX endpoint. After Abhirup clicks FormSubmit's one-time
// activation email, replace the address in this URL with FormSubmit's opaque
// hash token so the inbox address is no longer present in this source file.
var CONTACT_ENDPOINT = "https://formsubmit.co/ajax/chandraniroy.sk@gmail.com";

(function () {
  var root = document.documentElement;
  var toggle = document.getElementById("theme-toggle");
  var form = document.getElementById("contact-form");
  var successPanel = document.getElementById("contact-success");
  var resetBtn = document.getElementById("contact-reset");
  var submitBtn = document.getElementById("contact-submit");
  var statusEl = document.getElementById("contact-status");
  var nameInput = document.getElementById("contact-name");
  var emailInput = document.getElementById("contact-email");
  var subjectInput = document.getElementById("contact-subject");
  var messageInput = document.getElementById("contact-message");
  var honeyInput = document.getElementById("contact-honey");
  var messageCount = document.getElementById("contact-message-count");
  var MESSAGE_MAX = 2000;
  var submitting = false;

  function currentTheme() {
    return root.getAttribute("data-theme") === "dark" ? "dark" : "light";
  }

  function applyTheme(theme) {
    root.setAttribute("data-theme", theme);
    try {
      localStorage.setItem("theme", theme);
    } catch (e) {}
    if (toggle) {
      toggle.setAttribute("aria-label", theme === "dark" ? "Switch to light theme" : "Switch to dark theme");
    }
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute("content", theme === "dark" ? "#101214" : "#f4f1ea");
    }
  }

  applyTheme(currentTheme());

  if (toggle) {
    toggle.addEventListener("click", function () {
      applyTheme(currentTheme() === "dark" ? "light" : "dark");
    });
  }

  function prefersReducedMotion() {
    return window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  }

  function focusContactForm() {
    if (!nameInput) return;
    nameInput.focus({ preventScroll: true });
  }

  function goToContact(event) {
    var contact = document.getElementById("contact");
    if (!contact) return;
    if (event) event.preventDefault();
    contact.scrollIntoView({ behavior: prefersReducedMotion() ? "auto" : "smooth", block: "start" });
    window.setTimeout(focusContactForm, prefersReducedMotion() ? 0 : 280);
    if (history.replaceState) {
      history.replaceState(null, "", "#contact");
    }
  }

  document.querySelectorAll(".js-contact-link, .site-nav a[href='#contact']").forEach(function (link) {
    link.addEventListener("click", goToContact);
  });

  if (window.location.hash === "#contact") {
    window.setTimeout(focusContactForm, 80);
  }

  function fieldWrap(input) {
    return input ? input.closest(".field") : null;
  }

  function setFieldError(input, message) {
    var wrap = fieldWrap(input);
    var error = wrap ? wrap.querySelector(".field-error") : null;
    if (!wrap || !error) return;
    if (message) {
      wrap.classList.add("is-invalid");
      input.setAttribute("aria-invalid", "true");
      error.hidden = false;
      error.textContent = message;
      error.id = error.id || input.id + "-error";
      input.setAttribute("aria-describedby", error.id);
    } else {
      wrap.classList.remove("is-invalid");
      input.removeAttribute("aria-invalid");
      input.removeAttribute("aria-describedby");
      error.hidden = true;
      error.textContent = "";
    }
  }

  function isValidEmail(value) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
  }

  function updateMessageCount() {
    if (!messageInput || !messageCount) return;
    messageCount.textContent = messageInput.value.length + " / " + MESSAGE_MAX;
  }

  function validateForm() {
    var firstInvalid = null;
    var name = nameInput.value.trim();
    var email = emailInput.value.trim();
    var subject = subjectInput.value.trim();
    var message = messageInput.value.trim();

    if (!name) {
      setFieldError(nameInput, "Please enter your name.");
      firstInvalid = firstInvalid || nameInput;
    } else if (name.length < 2) {
      setFieldError(nameInput, "Name should be at least 2 characters.");
      firstInvalid = firstInvalid || nameInput;
    } else {
      setFieldError(nameInput, "");
    }

    if (!email) {
      setFieldError(emailInput, "Please enter your email.");
      firstInvalid = firstInvalid || emailInput;
    } else if (!isValidEmail(email)) {
      setFieldError(emailInput, "Enter a valid email address.");
      firstInvalid = firstInvalid || emailInput;
    } else {
      setFieldError(emailInput, "");
    }

    if (subject.length > 120) {
      setFieldError(subjectInput, "Keep the subject under 120 characters.");
      firstInvalid = firstInvalid || subjectInput;
    } else {
      setFieldError(subjectInput, "");
    }

    if (!message) {
      setFieldError(messageInput, "Please write a message.");
      firstInvalid = firstInvalid || messageInput;
    } else if (message.length < 10) {
      setFieldError(messageInput, "A little more detail helps — at least 10 characters.");
      firstInvalid = firstInvalid || messageInput;
    } else {
      setFieldError(messageInput, "");
    }

    return firstInvalid;
  }

  function setStatus(message) {
    if (!statusEl) return;
    if (message) {
      statusEl.hidden = false;
      statusEl.textContent = message;
    } else {
      statusEl.hidden = true;
      statusEl.textContent = "";
    }
  }

  function setSubmitting(isSubmitting) {
    submitting = isSubmitting;
    if (!submitBtn) return;
    submitBtn.disabled = isSubmitting;
    var label = submitBtn.querySelector(".btn-label");
    var icon = submitBtn.querySelector(".btn-icon");
    var spinner = submitBtn.querySelector(".btn-spinner");
    if (label) label.textContent = isSubmitting ? "Sending…" : "Send Message";
    if (icon) icon.hidden = isSubmitting;
    if (spinner) spinner.hidden = !isSubmitting;
    if (form) form.setAttribute("aria-busy", isSubmitting ? "true" : "false");
    [nameInput, emailInput, subjectInput, messageInput].forEach(function (input) {
      if (input) input.disabled = isSubmitting;
    });
  }

  function showSuccess() {
    if (form) form.hidden = true;
    if (successPanel) successPanel.hidden = false;
    if (resetBtn) resetBtn.focus();
  }

  function resetForm() {
    if (!form) return;
    form.reset();
    form.hidden = false;
    if (successPanel) successPanel.hidden = true;
    setStatus("");
    setSubmitting(false);
    [nameInput, emailInput, subjectInput, messageInput].forEach(function (input) {
      setFieldError(input, "");
    });
    updateMessageCount();
    if (nameInput) nameInput.focus();
  }

  function buildPayload() {
    var name = nameInput.value.trim();
    var subject = subjectInput.value.trim();
    return {
      name: name,
      email: emailInput.value.trim(),
      subject: subject,
      message: messageInput.value.trim(),
      _honey: honeyInput ? honeyInput.value : "",
      _template: "table",
      _captcha: "false",
      _subject: subject || "New portfolio message from " + name,
      _replyto: emailInput.value.trim()
    };
  }

  if (messageInput) {
    updateMessageCount();
    messageInput.addEventListener("input", function () {
      updateMessageCount();
      if (fieldWrap(messageInput) && fieldWrap(messageInput).classList.contains("is-invalid")) {
        validateForm();
      }
    });
  }

  [nameInput, emailInput, subjectInput].forEach(function (input) {
    if (!input) return;
    input.addEventListener("input", function () {
      if (fieldWrap(input) && fieldWrap(input).classList.contains("is-invalid")) {
        validateForm();
      }
    });
    input.addEventListener("blur", function () {
      if (input.value.trim() || (fieldWrap(input) && fieldWrap(input).classList.contains("is-invalid"))) {
        validateForm();
      }
    });
  });

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (submitting) return;

      var firstInvalid = validateForm();
      if (firstInvalid) {
        setStatus("");
        firstInvalid.focus();
        return;
      }

      setStatus("");
      setSubmitting(true);

      var controller = typeof AbortController === "function" ? new AbortController() : null;
      var timeoutId = window.setTimeout(function () {
        if (controller) controller.abort();
      }, 15000);

      fetch(CONTACT_ENDPOINT, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json"
        },
        body: JSON.stringify(buildPayload()),
        signal: controller ? controller.signal : undefined
      })
        .then(function (response) {
          return response.json().then(
            function (data) {
              return { ok: response.ok, data: data };
            },
            function () {
              return { ok: response.ok, data: null };
            }
          );
        })
        .then(function (result) {
          var success = result.ok && result.data && String(result.data.success) !== "false";
          if (!success) {
            throw new Error("submit-failed");
          }
          showSuccess();
        })
        .catch(function () {
          setStatus("The message could not be sent. Check your connection and try again.");
        })
        .then(function () {
          window.clearTimeout(timeoutId);
          setSubmitting(false);
        });
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", resetForm);
  }
})();
