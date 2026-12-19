/**
 * Abdullateef Yusuf Ajelende Agricultural Enterprises (AYAAE)
 * Lightweight interactive behaviour (no external dependencies).
 */
(function () {
  "use strict";

  const BUSINESS_NAME = "Abdullateef Yusuf Ajelende Agricultural Enterprises";
  const WHATSAPP_NUMBER = "2348067621011";
  /**
   * Optional Form Endpoint Placeholder:
   * To send enquiries directly to an email inbox, set a form endpoint URL below
   * (for example, a Formspree, Web3Forms, or custom backend URL) and return JSON.
   * Keep private API keys or credentials on the server side only.
   */
  const FORM_ENDPOINT = "";

  /* ------------------------------------------------------------------------
     1. Dynamic Copyright Year
     ------------------------------------------------------------------------ */
  document.querySelectorAll("[data-current-year]").forEach((el) => {
    el.textContent = String(new Date().getFullYear());
  });

  /* ------------------------------------------------------------------------
     2. Accessible Mobile Navigation
     ------------------------------------------------------------------------ */
  const navToggle = document.querySelector(".nav-toggle");
  const primaryNav = document.getElementById("primary-nav");

  if (navToggle && primaryNav) {
    const closeNav = () => {
      navToggle.setAttribute("aria-expanded", "false");
      navToggle.setAttribute("aria-label", "Open navigation menu");
      primaryNav.classList.remove("is-open");
    };

    navToggle.addEventListener("click", () => {
      const isOpen = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!isOpen));
      navToggle.setAttribute(
        "aria-label",
        isOpen ? "Open navigation menu" : "Close navigation menu"
      );
      primaryNav.classList.toggle("is-open", !isOpen);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && primaryNav.classList.contains("is-open")) {
        closeNav();
        navToggle.focus();
      }
    });

    document.addEventListener("click", (event) => {
      if (
        primaryNav.classList.contains("is-open") &&
        !primaryNav.contains(event.target) &&
        !navToggle.contains(event.target)
      ) {
        closeNav();
      }
    });

    window.addEventListener("resize", () => {
      if (window.innerWidth >= 980) {
        closeNav();
      }
    });
  }

  /* ------------------------------------------------------------------------
     3. Product Category Filtering (Products Page)
     ------------------------------------------------------------------------ */
  const filterButtons = document.querySelectorAll("[data-filter]");
  const productCards = document.querySelectorAll("[data-category]");
  const filterCount = document.getElementById("filter-count");

  if (filterButtons.length > 0 && productCards.length > 0) {
    filterButtons.forEach((btn) => {
      btn.addEventListener("click", () => {
        const selected = btn.getAttribute("data-filter") || "all";
        let visibleCount = 0;

        filterButtons.forEach((other) => {
          other.setAttribute("aria-pressed", String(other === btn));
        });

        productCards.forEach((card) => {
          const category = card.getAttribute("data-category") || "";
          const show = selected === "all" || category.split(" ").includes(selected);
          card.hidden = !show;
          if (show) visibleCount += 1;
        });

        if (filterCount) {
          filterCount.textContent =
            visibleCount === 1
              ? "Showing 1 product category"
              : `Showing ${visibleCount} product categories`;
        }
      });
    });
  }

  /* ------------------------------------------------------------------------
     4. Pre-select Product on Contact Form via URL Query (?product=...)
     ------------------------------------------------------------------------ */
  const productSelect = document.getElementById("product");
  if (productSelect) {
    const params = new URLSearchParams(window.location.search);
    const requested = params.get("product");
    if (requested) {
      const normalized = requested.trim().toLowerCase();
      for (const option of productSelect.options) {
        if (option.value.toLowerCase() === normalized) {
          productSelect.value = option.value;
          break;
        }
      }
    }
  }

  /* ------------------------------------------------------------------------
     5. Contact Form Validation, Accessible Feedback & WhatsApp Handoff
     ------------------------------------------------------------------------ */
  const contactForm = document.getElementById("inquiry-form");
  const formStatus = document.getElementById("form-status");

  if (contactForm && formStatus) {
    const fields = {
      name: document.getElementById("name"),
      phone: document.getElementById("phone"),
      product: document.getElementById("product"),
      quantity: document.getElementById("quantity"),
      message: document.getElementById("message"),
    };

    const setFieldError = (key, message) => {
      const input = fields[key];
      const errorEl = document.getElementById(`${key}-error`);
      if (!input || !errorEl) return;
      if (message) {
        input.setAttribute("aria-invalid", "true");
        errorEl.textContent = message;
      } else {
        input.removeAttribute("aria-invalid");
        errorEl.textContent = "";
      }
    };

    const clearAllErrors = () => {
      Object.keys(fields).forEach((key) => setFieldError(key, ""));
    };

    const buildWhatsAppUrl = (values) => {
      const lines = [
        `Hello ${BUSINESS_NAME}.`,
        "I would like to request current price and availability:",
        `- Name: ${values.name}`,
        `- Phone: ${values.phone}`,
        `- Product of Interest: ${values.product}`,
        `- Quantity: ${values.quantity}`,
      ];
      if (values.message) {
        lines.push(`- Message: ${values.message}`);
      }
      return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(lines.join("\n"))}`;
    };

    const showStatus = (type, heading, body, whatsappUrl) => {
      formStatus.className = `form-status ${
        type === "success" ? "form-status-success" : "form-status-error"
      }`;
      formStatus.innerHTML = "";

      const title = document.createElement("strong");
      title.textContent = heading;
      formStatus.appendChild(title);

      const paragraph = document.createElement("p");
      paragraph.style.marginTop = "0.35rem";
      paragraph.style.marginBottom = "0";
      paragraph.textContent = body;
      formStatus.appendChild(paragraph);

      if (whatsappUrl) {
        const actions = document.createElement("div");
        actions.className = "form-status-actions";

        const waLink = document.createElement("a");
        waLink.href = whatsappUrl;
        waLink.target = "_blank";
        waLink.rel = "noopener noreferrer";
        waLink.className = "btn btn-whatsapp btn-sm";
        waLink.textContent = "Send This Enquiry on WhatsApp";
        actions.appendChild(waLink);

        const callLink = document.createElement("a");
        callLink.href = "tel:+2348067621011";
        callLink.className = "btn btn-outline btn-sm";
        callLink.textContent = "Call +234 806 762 1011";
        actions.appendChild(callLink);

        formStatus.appendChild(actions);
      }

      formStatus.hidden = false;
      formStatus.focus();
    };

    // Clear individual field errors as the user corrects them
    Object.entries(fields).forEach(([key, input]) => {
      if (!input) return;
      const eventName = input.tagName === "SELECT" ? "change" : "input";
      input.addEventListener(eventName, () => {
        if (input.getAttribute("aria-invalid") === "true") {
          setFieldError(key, "");
        }
      });
    });

    contactForm.addEventListener("submit", async (event) => {
      event.preventDefault();
      clearAllErrors();
      formStatus.hidden = true;

      const values = {
        name: (fields.name?.value || "").trim(),
        phone: (fields.phone?.value || "").trim(),
        product: (fields.product?.value || "").trim(),
        quantity: (fields.quantity?.value || "").trim(),
        message: (fields.message?.value || "").trim(),
      };

      let firstInvalid = null;

      if (values.name.length < 2) {
        setFieldError("name", "Please enter your full name.");
        firstInvalid = firstInvalid || fields.name;
      }

      const phoneDigits = values.phone.replace(/\D/g, "");
      if (phoneDigits.length < 10 || phoneDigits.length > 15) {
        setFieldError(
          "phone",
          "Please enter a valid phone or WhatsApp number (e.g. +234 806 762 1011)."
        );
        firstInvalid = firstInvalid || fields.phone;
      }

      if (!values.product) {
        setFieldError("product", "Please select a product or enquiry type.");
        firstInvalid = firstInvalid || fields.product;
      }

      const qtyNumber = Number(values.quantity);
      if (!values.quantity || Number.isNaN(qtyNumber) || qtyNumber < 1) {
        setFieldError("quantity", "Please enter a quantity of 1 or more.");
        firstInvalid = firstInvalid || fields.quantity;
      }

      if (values.message.length < 10) {
        setFieldError(
          "message",
          "Please share a short message (at least 10 characters) about what you need."
        );
        firstInvalid = firstInvalid || fields.message;
      }

      if (firstInvalid) {
        showStatus(
          "error",
          "Please check the highlighted fields.",
          "Some required details are missing or need correction before we can prepare your enquiry."
        );
        firstInvalid.focus();
        return;
      }

      const whatsappUrl = buildWhatsAppUrl(values);

      if (FORM_ENDPOINT) {
        const submitBtn = contactForm.querySelector('button[type="submit"]');
        const originalText = submitBtn ? submitBtn.textContent : "";
        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.textContent = "Sending...";
        }

        try {
          const response = await fetch(FORM_ENDPOINT, {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              Accept: "application/json",
            },
            body: JSON.stringify(values),
          });

          if (!response.ok) {
            throw new Error("Server returned an error");
          }

          contactForm.reset();
          showStatus(
            "success",
            "Thank you — your enquiry has been sent.",
            "We have received your request and will contact you as soon as possible. You may also send it directly on WhatsApp for a faster reply.",
            whatsappUrl
          );
        } catch {
          showStatus(
            "error",
            "We could not submit the form online right now.",
            "Please check your internet connection and try again, or send your prepared enquiry directly on WhatsApp or by phone.",
            whatsappUrl
          );
        } finally {
          if (submitBtn) {
            submitBtn.disabled = false;
            submitBtn.textContent = originalText;
          }
        }
        return;
      }

      // Default mode before a backend endpoint is connected
      showStatus(
        "success",
        "Your enquiry is ready to send.",
        "Online email delivery is not yet connected on this site. Please tap the WhatsApp button below to send your complete enquiry directly to +234 806 762 1011, or call us directly.",
        whatsappUrl
      );
    });
  }
})();
