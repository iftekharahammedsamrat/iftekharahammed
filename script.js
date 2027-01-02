(function () {
  "use strict";

  const root = document.documentElement;
  root.classList.replace("no-js", "js");
  const config = window.SITE_CONFIG || {};
  const defaultWhatsAppNumber = "8801572939017";
  const defaultWhatsAppMessage =
    "Hi Iftekhar, I run a [trade] business in [service area]. One call scenario I'd like to test: [describe the call].";

  const whatsappNumber = String(config.whatsappNumber || defaultWhatsAppNumber).replace(/\D/g, "");

  document.querySelectorAll("[data-whatsapp]").forEach(function (link) {
    const message = link.dataset.whatsappMessage || config.whatsappMessage || defaultWhatsAppMessage;
    link.href = "https://wa.me/" + whatsappNumber + "?text=" + encodeURIComponent(message);
  });

  const pilotStatus = String(config.pilotStatus || "open").toLowerCase() === "taken" ? "taken" : "open";

  document.querySelectorAll("[data-pilot-status]").forEach(function (node) {
    node.dataset.pilotStatus = pilotStatus;
  });

  if (pilotStatus === "taken") {
    document.querySelectorAll("[data-pilot-status-text]").forEach(function (node) {
      node.textContent = "Status: Founding pilot place taken — waiting list open";
    });

    document.querySelectorAll("[data-pilot-cta-label]").forEach(function (node) {
      node.textContent = "Ask about the waiting list";
    });

    document.querySelectorAll("[data-pilot-chip]").forEach(function (node) {
      node.textContent = "Waiting list";
    });

    document.querySelectorAll("[data-pilot-status-note]").forEach(function (node) {
      node.textContent = "Founding pilot place taken. Further firms join a waiting list.";
    });
  }

  if (config.email) {
    document.querySelectorAll("[data-email-row]").forEach(function (row) {
      row.hidden = false;
    });

    document.querySelectorAll("[data-email-link]").forEach(function (link) {
      link.href = "mailto:" + config.email;
      link.textContent = config.email;
    });

    document.querySelectorAll("[data-email-popup]").forEach(function (link) {
      link.href = "mailto:" + config.email;
    });

    document.querySelectorAll("[data-email-value]").forEach(function (node) {
      node.textContent = config.email;
    });

    document.querySelectorAll("[data-email-mailto]").forEach(function (link) {
      link.href = "mailto:" + config.email;
    });
  }

  document.querySelectorAll("[data-current-year]").forEach(function (node) {
    node.textContent = String(new Date().getFullYear());
  });

  const header = document.querySelector("[data-site-header]");
  const menuButton = document.querySelector("[data-menu-toggle]");
  const mobileMenu = document.querySelector("[data-mobile-menu]");

  function setMenu(open) {
    if (!menuButton || !mobileMenu) return;

    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation" : "Open navigation");
    mobileMenu.classList.toggle("is-open", open);
    document.body.classList.toggle("menu-open", open);
  }

  if (menuButton && mobileMenu) {
    menuButton.addEventListener("click", function () {
      setMenu(menuButton.getAttribute("aria-expanded") !== "true");
    });

    mobileMenu.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenu(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && menuButton.getAttribute("aria-expanded") === "true") {
        setMenu(false);
        menuButton.focus();
      }
    });

    const desktopQuery = window.matchMedia("(min-width: 921px)");
    const closeAtDesktop = function (event) {
      if (event.matches) setMenu(false);
    };

    if (typeof desktopQuery.addEventListener === "function") {
      desktopQuery.addEventListener("change", closeAtDesktop);
    } else if (typeof desktopQuery.addListener === "function") {
      desktopQuery.addListener(closeAtDesktop);
    }
  }

  function updateHeader() {
    if (header) header.classList.toggle("is-scrolled", window.scrollY > 16);
  }

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  const revealItems = Array.from(document.querySelectorAll("[data-reveal]"));
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (revealItems.length && !reduceMotion && "IntersectionObserver" in window) {
    root.classList.add("reveal-enabled");

    const revealObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { rootMargin: "0px 0px -8%", threshold: 0.08 }
    );

    revealItems.forEach(function (item) {
      revealObserver.observe(item);
    });
  } else {
    revealItems.forEach(function (item) {
      item.classList.add("is-visible");
    });
  }

  const video = document.getElementById("demo-video");
  const playButton = document.querySelector("[data-play-demo]");

  if (video && playButton) {
    root.classList.add("video-enhanced");
    playButton.addEventListener("click", function () {
      const playRequest = video.play();
      playButton.classList.add("is-hidden");

      if (playRequest && typeof playRequest.catch === "function") {
        playRequest.catch(function () {
          playButton.classList.remove("is-hidden");
        });
      }
    });

    video.addEventListener("play", function () {
      playButton.classList.add("is-hidden");
    });

    video.addEventListener("ended", function () {
      playButton.classList.remove("is-hidden");
    });
  }

  document.querySelectorAll("[data-seek]").forEach(function (button) {
    button.addEventListener("click", function () {
      if (!video) return;
      const seconds = Number(button.dataset.seek);
      if (!Number.isFinite(seconds)) return;

      const startPlayback = function () {
        try {
          video.currentTime = seconds;
        } catch (error) {
          // If seeking is unavailable, playback still starts from the current position.
        }
        if (playButton) playButton.classList.add("is-hidden");
        const playRequest = video.play();
        if (playRequest && typeof playRequest.catch === "function") {
          playRequest.catch(function () {
            if (playButton) playButton.classList.remove("is-hidden");
          });
        }
      };

      if (video.readyState >= 1) {
        startPlayback();
      } else {
        video.addEventListener("loadedmetadata", startPlayback, { once: true });
        video.load();
      }
    });
  });

  // Pages other than the homepage (blog, privacy, terms) have email links
  // but no popup markup, so a plain mailto click appears to do nothing when
  // the visitor has no default email app. Build the same popup there.
  if (!document.querySelector("[data-email-modal]") && document.querySelector("[data-email-popup]")) {
    const emailAddress = config.email || "iftekhar@iftekharahammedsamrat.com";
    const modal = document.createElement("div");
    modal.className = "email-modal";
    modal.id = "email-modal";
    modal.setAttribute("data-email-modal", "");
    modal.hidden = true;
    modal.innerHTML =
      '<div class="email-modal-backdrop" data-email-close aria-hidden="true"></div>' +
      '<section class="email-dialog" role="dialog" aria-modal="true" aria-labelledby="email-dialog-title" aria-describedby="email-dialog-description" tabindex="-1" data-email-dialog>' +
      '<button class="email-dialog-close" type="button" data-email-close aria-label="Close email popup">' +
      '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="m6 6 12 12M18 6 6 18" /></svg>' +
      "</button>" +
      '<span class="email-dialog-icon" aria-hidden="true">' +
      '<svg viewBox="0 0 24 24"><path d="M3.5 6.5h17v12h-17v-12Z" /><path d="m4 7 8 6 8-6" /></svg>' +
      "</span>" +
      '<p class="eyebrow">Email Iftekhar</p>' +
      '<h2 id="email-dialog-title">Copy the email address</h2>' +
      '<p id="email-dialog-description">Use the copy button, or open your default email application.</p>' +
      '<div class="email-copy-box">' +
      "<span data-email-value></span>" +
      '<button class="email-copy-button" type="button" data-copy-email>' +
      '<svg aria-hidden="true" viewBox="0 0 24 24"><rect x="8" y="8" width="11" height="11" rx="2" /><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2" /></svg>' +
      "<span data-copy-label>Copy email</span>" +
      "</button>" +
      "</div>" +
      '<p class="email-copy-status" aria-live="polite" data-copy-status></p>' +
      '<a class="button button--teal button--full" href="mailto:' + emailAddress + '" data-email-mailto>' +
      "Open email app" +
      '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 12h14M13 6l6 6-6 6" /></svg>' +
      "</a>" +
      "</section>";
    document.body.appendChild(modal);

    const valueNode = modal.querySelector("[data-email-value]");
    if (valueNode) valueNode.textContent = emailAddress;
  }

  const emailModal = document.querySelector("[data-email-modal]");
  const emailDialog = document.querySelector("[data-email-dialog]");
  const emailTriggers = Array.from(document.querySelectorAll("[data-email-popup]"));
  const emailCloseButtons = Array.from(document.querySelectorAll("[data-email-close]"));
  const copyEmailButton = document.querySelector("[data-copy-email]");
  const copyEmailLabel = document.querySelector("[data-copy-label]");
  const copyEmailStatus = document.querySelector("[data-copy-status]");
  let emailReturnFocus = null;

  function openEmailModal(trigger) {
    if (!emailModal || !emailDialog) return;
    emailReturnFocus = trigger;
    emailModal.hidden = false;
    document.body.classList.add("modal-open");

    if (copyEmailButton) {
      copyEmailButton.classList.remove("is-copied");
    }
    if (copyEmailLabel) copyEmailLabel.textContent = "Copy email";
    if (copyEmailStatus) copyEmailStatus.textContent = "";

    window.requestAnimationFrame(function () {
      (copyEmailButton || emailDialog).focus();
    });
  }

  function closeEmailModal() {
    if (!emailModal || emailModal.hidden) return;
    emailModal.hidden = true;
    document.body.classList.remove("modal-open");
    if (emailReturnFocus && typeof emailReturnFocus.focus === "function") {
      emailReturnFocus.focus();
    }
  }

  emailTriggers.forEach(function (trigger) {
    trigger.addEventListener("click", function (event) {
      if (!emailModal) return;
      event.preventDefault();
      openEmailModal(trigger);
    });
  });

  emailCloseButtons.forEach(function (button) {
    button.addEventListener("click", closeEmailModal);
  });

  async function writeEmailToClipboard() {
    const email = config.email || "iftekhar@iftekharahammedsamrat.com";

    if (navigator.clipboard && window.isSecureContext) {
      try {
        await navigator.clipboard.writeText(email);
        return;
      } catch (error) {
        // Continue to the selection-based fallback below.
      }
    }

    const temporaryInput = document.createElement("textarea");
    temporaryInput.value = email;
    temporaryInput.setAttribute("readonly", "");
    temporaryInput.style.position = "fixed";
    temporaryInput.style.opacity = "0";
    document.body.appendChild(temporaryInput);
    temporaryInput.select();
    const copied = document.execCommand("copy");
    temporaryInput.remove();
    if (!copied) throw new Error("Clipboard copy was not available");
  }

  if (copyEmailButton) {
    copyEmailButton.addEventListener("click", async function () {
      try {
        await writeEmailToClipboard();
        copyEmailButton.classList.add("is-copied");
        if (copyEmailLabel) copyEmailLabel.textContent = "Copied";
        if (copyEmailStatus) copyEmailStatus.textContent = "Email address copied to your clipboard.";
      } catch (error) {
        if (copyEmailStatus) copyEmailStatus.textContent = "Copy failed. Select the email address above and copy it manually.";
      }
    });
  }

  document.addEventListener("keydown", function (event) {
    if (!emailModal || emailModal.hidden) return;

    if (event.key === "Escape") {
      event.preventDefault();
      closeEmailModal();
      return;
    }

    if (event.key === "Tab" && emailDialog) {
      const focusable = Array.from(
        emailDialog.querySelectorAll('a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])')
      );
      if (!focusable.length) return;
      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  });

  const hero = document.querySelector("[data-hero]");
  const finalCta = document.querySelector(".final-cta");
  const mobileSticky = document.querySelector("[data-mobile-sticky]");
  let heroHasPassed = false;
  let finalCtaVisible = false;

  function updateMobileSticky() {
    if (!mobileSticky) return;
    mobileSticky.classList.toggle("is-visible", heroHasPassed && !finalCtaVisible);
  }

  if (hero && mobileSticky && "IntersectionObserver" in window) {
    const heroObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          heroHasPassed = !entry.isIntersecting && entry.boundingClientRect.top < 0;
          updateMobileSticky();
        });
      },
      { threshold: 0.03 }
    );

    heroObserver.observe(hero);

    if (finalCta) {
      const finalObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            finalCtaVisible = entry.isIntersecting;
            updateMobileSticky();
          });
        },
        { threshold: 0.1 }
      );

      finalObserver.observe(finalCta);
    }
  }


  const leadForm = document.querySelector("[data-lead-form]");
  if (leadForm) {
    const status = leadForm.querySelector("[data-lead-status]");
    const submitBtn = leadForm.querySelector("[data-lead-submit]");
    leadForm.addEventListener("submit", function (event) {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(leadForm).entries());
      if (!String(data.name || "").trim()) {
        status.textContent = "Please add your name so I know who I am replying to.";
        status.className = "lead-form-status is-error";
        return;
      }
      if (!String(data.email || "").trim() && !String(data.phone || "").trim()) {
        status.textContent = "Please add an email address or a phone number so I can reply.";
        status.className = "lead-form-status is-error";
        return;
      }
      submitBtn.disabled = true;
      status.textContent = "Sending...";
      status.className = "lead-form-status";
      fetch("https://voiceagent.iftekharahammedsamrat.com/webhook/websiteLead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data)
      })
        .then(function (res) { return res.json(); })
        .then(function (out) {
          if (out && out.ok) {
            leadForm.reset();
            status.textContent = "Thank you. Your details are with me and I will reply within one working day, InshaAllah.";
            status.className = "lead-form-status is-ok";
          } else {
            status.textContent = "Something was not right with those details. Please check them, or message me on WhatsApp instead.";
            status.className = "lead-form-status is-error";
          }
        })
        .catch(function () {
          status.textContent = "That did not send. Please try again, or message me on WhatsApp instead.";
          status.className = "lead-form-status is-error";
        })
        .finally(function () { submitBtn.disabled = false; });
    });
  }


  const missedCalc = document.querySelector("[data-missed-calc]");
  if (missedCalc) {
    const missedInput = missedCalc.querySelector("[data-calc-missed]");
    const valueInput = missedCalc.querySelector("[data-calc-value]");
    const resultEl = missedCalc.querySelector("[data-calc-result]");
    const noteEl = missedCalc.querySelector("[data-calc-note]");
    function updateCalc() {
      const missed = Math.max(0, Number(missedInput.value) || 0);
      const value = Math.max(0, Number(valueInput.value) || 0);
      const monthly = missed * (52 / 12) * (1 / 3) * value;
      resultEl.textContent = "£" + Math.round(monthly).toLocaleString("en-GB") + " a month";
      if (monthly >= 149) {
        const times = monthly / 149;
        noteEl.textContent = "That is about " + (times >= 2 ? Math.round(times) + " times" : "the same as") + " the £149 founding rate.";
      } else if (monthly > 0) {
        noteEl.textContent = "Less than the £149 founding rate on these numbers. The pilot is free, so you can test it first.";
      } else {
        noteEl.textContent = "Add your numbers to see the estimate.";
      }
    }
    missedInput.addEventListener("input", updateCalc);
    valueInput.addEventListener("input", updateCalc);
    updateCalc();
  }

})();
