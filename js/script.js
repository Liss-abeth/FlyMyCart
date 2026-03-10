function isValidEmail(email) {
  return /\S+@\S+\.\S+/.test(email);
}

function isFileProtocol() {
  return window.location.protocol === "file:";
}

async function loadSectionComponents() {
  const container = document.getElementById("main-content");
  if (!container) return;

  if (isFileProtocol()) {
    container.innerHTML = `
      <div class="container">
        <p style="text-align:center; font-weight:600; color: #0b2a67; padding: 5rem 0;">
          Cannot load component fragments from file:// due browser CORS restrictions.<br>
          Please run a local web server (e.g., <code>py -m http.server 8000</code>) and open via http://localhost:8000
        </p>
      </div>
    `;
    return;
  }

  const parts = ["Hero", "About", "Services", "WhyUs", "QandA", "Contact"];
  let aggregated = "";

  for (const part of parts) {
    const path = `Component/${part}.html`;
    try {
      const response = await fetch(path);
      if (!response.ok) throw new Error(`Failed to load ${path}`);
      aggregated += await response.text();
    } catch (error) {
      console.warn(error);
      aggregated += `<section class='error-section'><div class='container'><p>Unable to load ${part} section.</p></div></section>`;
    }
  }

  container.innerHTML = aggregated;
}

function initNavigation() {
  const navbar = document.getElementById("navbar");
  const navToggle = document.getElementById("nav-toggle");

  if (navToggle && navbar) {
    navToggle.addEventListener("click", () => {
      navbar.classList.toggle("open");
    });

    navbar.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        if (navbar.classList.contains("open")) {
          navbar.classList.remove("open");
        }
      });
    });
  }
}

function initSmoothScroll() {
  document.querySelectorAll("a[href^='#']").forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const target = document.querySelector(this.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

function initFAQ() {
  document.querySelectorAll(".accordion-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const panel = document.getElementById(btn.dataset.target);
      const openPanel = document.querySelector(".panel.active");

      if (openPanel && openPanel !== panel) {
        openPanel.classList.remove("active");
      }

      if (panel) panel.classList.toggle("active");
    });
  });
}

function initForms() {
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const email = contactForm.email.value.trim();

      if (!isValidEmail(email)) {
        alert("Please enter a valid email.");
        return;
      }

      alert("Thanks for reaching out! Our team will contact you soon.");
      contactForm.reset();
    });
  }

  const trackingForm = document.getElementById("tracking-form");
  if (trackingForm) {
    trackingForm.addEventListener("submit", (e) => {
      e.preventDefault();
      const trackingId = document.getElementById("trackingId").value.trim();
      if (!trackingId) {
        alert("Please enter a tracking number.");
        return;
      }

      alert(`Tracking request received for ${trackingId}. Please check your email for updates.`);
      trackingForm.reset();
    });
  }
}

async function initializeApp() {
  await loadSectionComponents();
  initNavigation();
  initSmoothScroll();
  initFAQ();
  initForms();
}

window.addEventListener("DOMContentLoaded", initializeApp);
