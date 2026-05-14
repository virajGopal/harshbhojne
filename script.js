const portfolioData = window.portfolioData || {};

function renderHeroStats() {
  const statsRoot = document.getElementById("heroStats");
  if (!statsRoot || !portfolioData.heroStats) return;

  portfolioData.heroStats.forEach((item) => {
    const card = document.createElement("div");
    card.className = "stat-card";
    card.innerHTML = `<span>${item.label}</span><strong>${item.value}</strong>`;
    statsRoot.appendChild(card);
  });
}

function renderSkills() {
  const skillsRoot = document.getElementById("skillsGrid");
  if (!skillsRoot || !portfolioData.skills) return;

  portfolioData.skills.forEach((skill) => {
    const card = document.createElement("article");
    card.className = "skill-card";
    card.innerHTML = `
      <div class="skill-top">
        <h3>${skill.title}</h3>
        <span class="skill-level">${skill.level}</span>
      </div>
      <div class="progress-track" aria-hidden="true">
        <div class="progress-fill" style="width: ${skill.score}%;"></div>
      </div>
      <p class="skill-note">${skill.note}</p>
    `;
    skillsRoot.appendChild(card);
  });
}

function renderGallery() {
  const galleryRoot = document.getElementById("galleryGrid");
  if (!galleryRoot || !portfolioData.gallery) return;

  portfolioData.gallery.forEach((item) => {
    const card = document.createElement("article");
    card.className = "gallery-card";
    card.innerHTML = `
      <button
        class="gallery-media image-button"
        type="button"
        data-image="${item.image}"
        data-caption="${item.title}"
        aria-label="Open larger view of ${item.title}"
      >
        <img src="${item.image}" alt="${item.alt}">
      </button>
      <div class="gallery-copy">
        <span class="gallery-label">${item.label}</span>
        <h3>${item.title}</h3>
        <p>${item.description}</p>
      </div>
    `;
    galleryRoot.appendChild(card);
  });
}

function renderAchievements() {
  const achievementRoot = document.getElementById("achievementGrid");
  if (!achievementRoot || !portfolioData.achievements) return;

  portfolioData.achievements.forEach((item) => {
    const card = document.createElement("article");
    card.className = "achievement-card";
    card.innerHTML = `
      <div class="achievement-icon">${item.icon}</div>
      <h3>${item.title}</h3>
      <p>${item.description}</p>
    `;
    achievementRoot.appendChild(card);
  });
}

function renderContact() {
  const contactRoot = document.getElementById("contactList");
  if (!contactRoot || !portfolioData.contact) return;

  portfolioData.contact.forEach((item) => {
    const chip = document.createElement(item.href ? "a" : "div");
    chip.className = "contact-chip";
    if (item.href) {
      chip.href = item.href;
      if (item.href.startsWith("http")) {
        chip.target = "_blank";
        chip.rel = "noreferrer";
      }
    }
    chip.innerHTML = `<span>${item.label}</span><span>${item.value}</span>`;
    contactRoot.appendChild(chip);
  });
}

function renderCricketerMedia() {
  const mediaRoot = document.getElementById("cricketerMedia");
  if (!mediaRoot) return;

  const imagePath = portfolioData.cricketer?.image;

  if (imagePath) {
    const button = document.createElement("button");
    button.type = "button";
    button.className = "image-button cricketer-image-button";
    button.dataset.image = imagePath;
    button.dataset.caption = portfolioData.cricketer.name;
    button.setAttribute("aria-label", `Open larger photo of ${portfolioData.cricketer.name}`);
    button.innerHTML = `<img src="${imagePath}" alt="${portfolioData.cricketer.name} portrait">`;
    mediaRoot.appendChild(button);
    return;
  }

  const placeholder = document.createElement("div");
  placeholder.className = "placeholder-card";
  placeholder.innerHTML = `
    <strong>RS</strong>
    <p>Add Rohit Sharma's image to <code>content.js</code> when you're ready.</p>
  `;
  mediaRoot.appendChild(placeholder);
}

function initLightbox() {
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const lightboxCaption = document.getElementById("lightboxCaption");
  const closeButton = document.getElementById("lightboxClose");
  if (!lightbox || !lightboxImage || !lightboxCaption || !closeButton) return;

  const openLightbox = (button) => {
    const image = button.dataset.image;
    const caption = button.dataset.caption || "";
    const sourceAlt = button.querySelector("img")?.alt || caption || "Expanded image";

    if (!image) return;

    lightboxImage.src = image;
    lightboxImage.alt = sourceAlt;
    lightboxCaption.textContent = caption;
    lightbox.classList.add("open");
    lightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
  };

  const closeLightbox = () => {
    lightbox.classList.remove("open");
    lightbox.setAttribute("aria-hidden", "true");
    lightboxImage.src = "";
    lightboxImage.alt = "";
    lightboxCaption.textContent = "";
    document.body.classList.remove("lightbox-open");
  };

  document.addEventListener("click", (event) => {
    const trigger = event.target.closest(".image-button");
    if (trigger) {
      openLightbox(trigger);
    }
  });

  closeButton.addEventListener("click", closeLightbox);

  lightbox.addEventListener("click", (event) => {
    if (event.target === lightbox) {
      closeLightbox();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && lightbox.classList.contains("open")) {
      closeLightbox();
    }
  });
}

function initScrollReveal() {
  const elements = document.querySelectorAll(".fade-in");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("show");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.18 }
  );

  elements.forEach((element) => observer.observe(element));
}

function initScrollProgress() {
  const progress = document.getElementById("scrollProgress");
  if (!progress) return;

  const update = () => {
    const scrollTop = window.scrollY;
    const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percentage = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;
    progress.style.width = `${percentage}%`;
  };

  update();
  window.addEventListener("scroll", update, { passive: true });
}

function initMobileMenu() {
  const button = document.getElementById("menuToggle");
  const menu = document.getElementById("navMenu");
  if (!button || !menu) return;

  const toggleMenu = () => {
    const isOpen = menu.classList.toggle("open");
    button.setAttribute("aria-expanded", String(isOpen));
    document.body.classList.toggle("menu-open", isOpen);
  };

  button.addEventListener("click", toggleMenu);

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("open");
      button.setAttribute("aria-expanded", "false");
      document.body.classList.remove("menu-open");
    });
  });
}

function initCursorGlow() {
  if (!window.matchMedia("(pointer:fine)").matches || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    return;
  }

  const cursor = document.getElementById("cursorGlow");
  if (!cursor) return;

  window.addEventListener("mousemove", (event) => {
    cursor.style.opacity = "1";
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });

  window.addEventListener("mouseleave", () => {
    cursor.style.opacity = "0";
  });
}

function setFooterYear() {
  const footerYear = document.getElementById("footerYear");
  if (footerYear) {
    footerYear.textContent = `${new Date().getFullYear()} Portfolio`;
  }
}

function init() {
  renderHeroStats();
  renderSkills();
  renderGallery();
  renderAchievements();
  renderContact();
  renderCricketerMedia();
  initScrollReveal();
  initScrollProgress();
  initMobileMenu();
  initLightbox();
  initCursorGlow();
  setFooterYear();
}

document.addEventListener("DOMContentLoaded", init);
