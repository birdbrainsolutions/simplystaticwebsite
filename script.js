document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.getElementById("navLinks");

  if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
      navLinks.classList.toggle("open");
    });

    navLinks.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navLinks.classList.remove("open");
      });
    });
  }

  // 2. Interactive Static vs. WordPress Comparison
  const data = {
    static: {
      speed: "0.4 sec (Instant CDN)",
      cost: "₹0 – ₹1,500 / year",
      security: "Zero database or plugin vulnerabilities",
      maintenance: "None — set it and forget it"
    },
    wordpress: {
      speed: "3.2 – 5.5 sec (Database queries)",
      cost: "₹12,000 – ₹35,000 / year (Hosting + Plugins)",
      security: "High risk from outdated themes & plugins",
      maintenance: "Weekly updates, backups & security patches"
    }
  };

  const tabs = document.querySelectorAll(".cmp-tab");
  const speedEl = document.getElementById("cmpSpeed");
  const costEl = document.getElementById("cmpCost");
  const secEl = document.getElementById("cmpSec");
  const maintEl = document.getElementById("cmpMaint");

  tabs.forEach((tab) => {
    tab.addEventListener("click", () => {
      tabs.forEach((t) => t.classList.remove("active"));
      tab.classList.add("active");

      const item = data[tab.dataset.type];
      if (item && speedEl) {
        speedEl.textContent = item.speed;
        costEl.textContent = item.cost;
        secEl.textContent = item.security;
        maintEl.textContent = item.maintenance;
      }
    });
  });
});