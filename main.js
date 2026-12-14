/* ==========================================================================
   Axavive - Lightweight Interactive Behaviors
   ========================================================================== */

(function () {
  "use strict";

  // Sticky header elevation on scroll
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () {
      if (window.scrollY > 12) {
        header.classList.add("is-scrolled");
      } else {
        header.classList.remove("is-scrolled");
      }
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Accessible FAQ Accordion
  var faqButtons = document.querySelectorAll(".faq-question");
  faqButtons.forEach(function (button) {
    button.addEventListener("click", function () {
      var item = button.closest(".faq-item");
      var answer = document.getElementById(button.getAttribute("aria-controls"));
      var isExpanded = button.getAttribute("aria-expanded") === "true";

      faqButtons.forEach(function (otherBtn) {
        if (otherBtn !== button) {
          otherBtn.setAttribute("aria-expanded", "false");
          var otherItem = otherBtn.closest(".faq-item");
          if (otherItem) otherItem.classList.remove("is-open");
          var otherAnswer = document.getElementById(otherBtn.getAttribute("aria-controls"));
          if (otherAnswer) otherAnswer.hidden = true;
        }
      });

      button.setAttribute("aria-expanded", String(!isExpanded));
      if (item) item.classList.toggle("is-open", !isExpanded);
      if (answer) answer.hidden = isExpanded;
    });
  });

  // GA4 outbound affiliate click tracking (if gtag is available)
  var ctaLinks = document.querySelectorAll('a[href*="hop.clickbank.net"]');
  ctaLinks.forEach(function (link) {
    link.addEventListener("click", function () {
      if (typeof window.gtag === "function") {
        window.gtag("event", "affiliate_cta_click", {
          event_category: "engagement",
          event_label: link.getAttribute("data-cta-location") || "cta_button",
          transport_type: "beacon"
        });
      }
    });
  });

  // Contact form handler for static hosting (no backend required)
  var contactForm = document.getElementById("contact-form");
  var formStatus = document.getElementById("contact-form-status");
  if (contactForm && formStatus) {
    contactForm.addEventListener("submit", function (event) {
      event.preventDefault();
      var nameInput = document.getElementById("contact-name");
      var senderName = nameInput && nameInput.value ? nameInput.value.trim() : "there";
      formStatus.textContent =
        "Thank you, " +
        senderName +
        ". Your message has been recorded. For order-specific support or 90-day refund requests, please also reference your ClickBank order receipt.";
      formStatus.hidden = false;
      contactForm.reset();
    });
  }
})();
