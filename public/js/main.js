(() => {
  "use strict";

  const config = window.SPA_CONFIG || {};
  const $ = (selector, root = document) => root.querySelector(selector);
  const $$ = (selector, root = document) => Array.from(root.querySelectorAll(selector));
  const setText = (selector, value) => $$(selector).forEach((el) => { el.textContent = value; });

  setText("[data-year]", String(new Date().getFullYear()));

  const formatHour = (h) => `${h % 12 || 12} ${h % 24 < 12 ? "AM" : "PM"}`;
  const { opensAt, closesAt, weekendClosesAt, timeZone } = config;

  if (Number.isInteger(opensAt) && Number.isInteger(closesAt)) {
    const clock = new Intl.DateTimeFormat("en-GB", { weekday: "short", hour: "2-digit", hourCycle: "h23", timeZone });
    $("[data-status]").hidden = false;

    const updateStatus = () => {
      const parts = clock.formatToParts(new Date());
      const part = (type) => parts.find((item) => item.type === type).value;
      const weekend = part("weekday") === "Sat" || part("weekday") === "Sun";
      const closes = weekend && Number.isInteger(weekendClosesAt) ? weekendClosesAt : closesAt;
      const hour = Number(part("hour"));
      const open = hour >= opensAt && hour < closes;
      setText("[data-open-status]", open ? `Open now · until ${formatHour(closes)}` : `Closed now · opens ${formatHour(opensAt)}`);
      $("[data-status-dot]").classList.toggle("is-open", open);
    };
    updateStatus();
    setInterval(updateStatus, 60000);
  }

  const dialog = $("[data-booking]");
  const dialogs = $$("dialog");

  const syncLock = () => {
    document.documentElement.classList.toggle("is-locked", dialogs.some((item) => item.hasAttribute("open")));
  };
  const openDialog = (item) => {
    if (typeof item.showModal === "function") item.showModal();
    else item.setAttribute("open", "");
    syncLock();
  };
  const closeDialog = (item) => {
    if (typeof item.close === "function") item.close();
    else item.removeAttribute("open");
    syncLock();
  };
  dialogs.forEach((item) => item.addEventListener("close", syncLock));
  const callLink = $("[data-call]");
  const altLink = $("[data-call-alt]");
  const chatLink = $("[data-whatsapp]");

  const digits = (value) => String(value || "").replace(/\D/g, "");
  const isNumber = (value) => /^\d{8,15}$/.test(value);
  const phone = digits(config.phone);
  const phoneAlt = digits(config.phoneAlt);
  const whatsapp = digits(config.whatsapp);

  if (isNumber(phone)) setText("[data-phone-text]", String(config.phone));
  if (isNumber(phoneAlt)) setText("[data-phone-alt-text]", String(config.phoneAlt));

  const openBooking = (service) => {
    const message = String(config.whatsappMessage || "").replace("{service}", service ? ` for ${service}` : "");

    callLink.hidden = !isNumber(phone);
    altLink.hidden = !isNumber(phoneAlt);
    chatLink.hidden = !isNumber(whatsapp);
    if (isNumber(phone)) callLink.href = `tel:+${phone}`;
    if (isNumber(phoneAlt)) altLink.href = `tel:+${phoneAlt}`;
    if (isNumber(whatsapp)) chatLink.href = `https://wa.me/${whatsapp}?text=${encodeURIComponent(message)}`;

    setText("[data-booking-service]", service ? `For ${service}. How would you like to reach us?` : "How would you like to reach us?");
    if (typeof dialog.showModal !== "function") {
      window.location.href = `tel:+${phone}`;
      return;
    }
    openDialog(dialog);
  };

  const detailDialogs = $$("[data-details-dialog]");

  document.addEventListener("click", (event) => {
    const more = event.target.closest("[data-details]");
    if (more) {
      const target = document.getElementById(more.dataset.details);
      if (target) openDialog(target);
      return;
    }
    const trigger = event.target.closest("[data-book]");
    if (trigger) {
      detailDialogs.filter((item) => item.hasAttribute("open")).forEach(closeDialog);
      openBooking(trigger.dataset.book);
    }
  });

  dialog.addEventListener("click", (event) => {
    if (event.target === dialog || event.target.closest("[data-close]")) closeDialog(dialog);
    else if (event.target.closest(".choice")) setTimeout(() => closeDialog(dialog), 300);
  });

  detailDialogs.forEach((item) => {
    item.addEventListener("click", (event) => {
      if (event.target === item || event.target.closest("[data-close]")) closeDialog(item);
    });
  });

  const header = $("[data-header]");
  const toggle = $("[data-menu-toggle]");
  const nav = $("#site-nav");

  const updateHeader = () => {
    header.classList.toggle("is-solid", window.scrollY > 20 || nav.classList.contains("is-open"));
  };
  const setMenu = (open) => {
    nav.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    updateHeader();
  };

  toggle.addEventListener("click", () => setMenu(toggle.getAttribute("aria-expanded") !== "true"));
  nav.addEventListener("click", (event) => { if (event.target.closest("a")) setMenu(false); });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      setMenu(false);
      toggle.focus();
    }
  });
  window.addEventListener("scroll", updateHeader, { passive: true });
  updateHeader();

  const tabRoot = $("[data-tabs]");
  const tabs = $$('[role="tab"]', tabRoot);

  const selectTab = (selected) => {
    tabs.forEach((tab) => {
      const active = tab === selected;
      tab.setAttribute("aria-selected", String(active));
      tab.tabIndex = active ? 0 : -1;
      document.getElementById(tab.getAttribute("aria-controls")).hidden = !active;
    });
  };

  tabRoot.classList.add("has-tabs");
  selectTab(tabs[0]);

  tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => selectTab(tab));
    tab.addEventListener("keydown", (event) => {
      const target = {
        ArrowRight: (index + 1) % tabs.length,
        ArrowLeft: (index - 1 + tabs.length) % tabs.length,
        Home: 0,
        End: tabs.length - 1
      }[event.key];
      if (target === undefined) return;
      event.preventDefault();
      tabs[target].focus();
      selectTab(tabs[target]);
    });
  });

  const carousel = $("[data-carousel]");
  const arrows = $$("[data-slide]");

  const updateArrows = () => {
    const end = carousel.scrollWidth - carousel.clientWidth - 2;
    arrows.forEach((arrow) => {
      arrow.disabled = arrow.dataset.slide === "-1" ? carousel.scrollLeft <= 2 : carousel.scrollLeft >= end;
    });
  };

  arrows.forEach((arrow) => {
    arrow.addEventListener("click", () => {
      const slide = $("li", carousel);
      carousel.scrollBy({ left: Number(arrow.dataset.slide) * (slide.offsetWidth + 22), behavior: "smooth" });
    });
  });
  carousel.addEventListener("scroll", updateArrows, { passive: true });
  window.addEventListener("resize", updateArrows);
  updateArrows();

  const questions = $$(".faq details");
  questions.forEach((item) => {
    item.addEventListener("toggle", () => {
      if (item.open) questions.forEach((other) => { if (other !== item) other.open = false; });
    });
  });

  if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -8% 0px" });

    $$("[data-reveal]").forEach((el) => observer.observe(el));
    document.documentElement.classList.add("can-reveal");
  }
})();
