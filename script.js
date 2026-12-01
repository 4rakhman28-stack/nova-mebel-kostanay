document.addEventListener("DOMContentLoaded", () => {
  const navbar = document.querySelector(".navbar");
  const navToggle = document.querySelector(".nav-toggle");
  const navMenu = document.querySelector(".nav-menu");
  const navLinks = document.querySelectorAll(".nav-menu a");

  // Sticky navbar background on scroll
  const handleScroll = () => {
    if (!navbar) return;
    navbar.classList.toggle("is-scrolled", window.scrollY > 40);
  };
  handleScroll();
  window.addEventListener("scroll", handleScroll, { passive: true });

  // Mobile menu toggle
  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");
      navToggle.classList.toggle("is-active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
      document.body.style.overflow = isOpen ? "hidden" : "";
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        navToggle.classList.remove("is-active");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
      });
    });
  }

  // Portfolio filtering
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectCards = document.querySelectorAll(".project-card");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => {
        const active = btn === button;
        btn.classList.toggle("is-active", active);
        btn.setAttribute("aria-selected", String(active));
      });

      projectCards.forEach((card) => {
        const matches = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("is-hidden", !matches);
      });
    });
  });

  // Lightbox modal for portfolio items
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const lightboxTag = document.getElementById("lightbox-tag");
  const lightboxTitle = document.getElementById("lightbox-title");
  const lightboxDesc = document.getElementById("lightbox-desc");
  const lightboxCta = document.getElementById("lightbox-cta");
  const furnitureTypeSelect = document.getElementById("furniture-type");
  const commentTextarea = document.getElementById("client-comment");

  const closeLightbox = () => {
    if (!lightbox) return;
    lightbox.classList.remove("is-open");
    lightbox.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  };

  projectCards.forEach((card) => {
    card.addEventListener("click", () => {
      if (!lightbox) return;
      lightboxImg.src = card.dataset.image || "";
      lightboxImg.alt = card.dataset.title || "";
      lightboxTag.textContent = card.dataset.tag || "";
      lightboxTitle.textContent = card.dataset.title || "";
      lightboxDesc.textContent = card.dataset.details || "";
      lightboxCta.dataset.projectTitle = card.dataset.title || "";
      lightbox.classList.add("is-open");
      lightbox.setAttribute("aria-hidden", "false");
      document.body.style.overflow = "hidden";
    });
  });

  document.querySelectorAll("[data-close-lightbox]").forEach((el) => {
    el.addEventListener("click", closeLightbox);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeLightbox();
    }
  });

  if (lightboxCta) {
    lightboxCta.addEventListener("click", () => {
      const title = lightboxCta.dataset.projectTitle;
      if (commentTextarea && title) {
        commentTextarea.value = `Интересует похожий проект: «${title}»`;
      }
      closeLightbox();
    });
  }

  // Prefill select from direction links
  document.querySelectorAll("[data-prefill]").forEach((link) => {
    link.addEventListener("click", () => {
      if (!furnitureTypeSelect) return;
      const targetValue = link.dataset.prefill;
      for (const option of furnitureTypeSelect.options) {
        if (option.value === targetValue) {
          furnitureTypeSelect.value = targetValue;
          break;
        }
      }
    });
  });

  // Order / consultation form handling
  const orderForm = document.getElementById("order-form");
  const formStatus = document.getElementById("form-status");

  if (orderForm && formStatus) {
    orderForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const nameInput = document.getElementById("client-name");
      const phoneInput = document.getElementById("client-phone");
      const typeValue = furnitureTypeSelect ? furnitureTypeSelect.value : "Мебель на заказ";

      const name = nameInput.value.trim();
      const phone = phoneInput.value.trim();

      if (name.length < 2) {
        formStatus.textContent = "Пожалуйста, укажите ваше имя.";
        formStatus.className = "form-status is-error";
        nameInput.focus();
        return;
      }

      if (phone.replace(/\D/g, "").length < 7) {
        formStatus.textContent = "Укажите корректный номер телефона для связи.";
        formStatus.className = "form-status is-error";
        phoneInput.focus();
        return;
      }

      formStatus.textContent = `Спасибо, ${name}! Заявка по направлению «${typeValue}» сформирована. Также вы можете написать нам напрямую в Instagram @nova_mebel_kostanay.`;
      formStatus.className = "form-status is-success";
      orderForm.reset();
    });
  }
});
