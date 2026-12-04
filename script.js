/* ==========================================================================
   NOVA MEBEL · Костанай — Interactive Logic
   ========================================================================== */

(() => {
  'use strict';

  const WHATSAPP_NUMBER = '77051261258';

  /* --- 1. Real Portfolio Data (6 Real Nova Mebel Kostanay Projects) --- */
  const PROJECTS = [
    {
      title: 'Прихожая с рейками и мягкой зоной',
      category: 'Прихожая · Костанай',
      image: 'assets/images/project-hallway-wood.jpg',
      desc: 'Высокий встроенный шкаф в потолок с антресолями, акцентная стена из тёплых реек под натуральный дуб и удобная мягкая банкетка с выдвижным хранением.',
      specs: [
        'Фасады: матовый МДФ с геометрической фрезеровкой на антресолях',
        'Акцент: декоративные рейки под натуральное дерево и чёрные крючки',
        'Фурнитура: удлинённые чёрные ручки-профили, петли с доводчиками'
      ],
      selectValue: 'Прихожая или встроенный шкаф'
    },
    {
      title: 'ТВ-зона с витринами в латуни',
      category: 'Гостиная · Костанай',
      image: 'assets/images/project-living-tv.jpg',
      desc: 'Элегантная симметричная композиция для гостиной: нижняя тумба с вертикальной рифлёной фрезеровкой и высокие витрины из тонированного стекла в золотом профиле.',
      specs: [
        'Фасады: МДФ эмаль тёплый беж с вертикальной фрезеровкой',
        'Витрины: алюминиевый профиль латунь + тонированное стекло бронза',
        'Наполнение: внутренняя тёплая подсветка и скрытые кабель-каналы'
      ],
      selectValue: 'ТВ-зона / Гостиная'
    },
    {
      title: 'Ресепшн для бутика LIDDI',
      category: 'Коммерция · Костанай',
      image: 'assets/images/project-boutique-reception.jpg',
      desc: 'Авторская стойка ресепшн для бутика: эффектная фронтальная поверхность с фактурой натуральной скалы, парящая полка для гостей и мягкая тёплая LED-подсветка.',
      specs: [
        'Фронт: декоративный рельефный камень ручной проработки',
        'Столешница и полка: износостойкий декор под светлый дуб',
        'Освещение: скрытая тёплая LED-лента под консольной полкой'
      ],
      selectValue: 'Коммерческая мебель / Ресепшн'
    },
    {
      title: 'Подвесная тумба с 3D-фрезеровкой',
      category: 'Ванная комната · Костанай',
      image: 'assets/images/project-bathroom-fluted.jpg',
      desc: 'Современная парящая тумба в ванную комнату, сочетающая гладкие верхние фасады, рифлёный нижний ярус и деликатный золотой профиль-нишу для открывания без ручек.',
      specs: [
        'Материал: влагостойкий МДФ в многослойной матовой эмали',
        'Дизайн: нижние фасады с вертикальной 3D-фрезеровкой',
        'Фурнитура: скрытые направляющие полного выдвижения с доводчиками'
      ],
      selectValue: 'Мебель для ванной'
    },
    {
      title: 'Прихожая в оттенке дымчатый шалфей',
      category: 'Прихожая · Костанай',
      image: 'assets/images/project-hallway-sage.jpg',
      desc: 'Спокойная неоклассическая прихожая в сложном серо-голубом оттенке: вместительный шкаф с тонкой рамочной фрезеровкой, мягкая ниша для переобувания и парящая консоль с зеркалом в пол.',
      specs: [
        'Фасады: МДФ эмаль в индивидуально подобранном серо-голубом цвете',
        'Зеркальная зона: высокое зеркало в тонкой чёрной раме + парящая тумба',
        'Фурнитура: контрастные чёрные длинные ручки, плавное закрывание'
      ],
      selectValue: 'Прихожая или встроенный шкаф'
    },
    {
      title: 'Островные подиумы для шоурума',
      category: 'Коммерция · Костанай',
      image: 'assets/images/project-boutique-tables.jpg',
      desc: 'Комплект торгового оборудования для шоурума: радиусный цилиндрический подиум и каскадные столики на тонких металлических каркасах со столешницами в оттенке светлого дуба.',
      specs: [
        'Подиум: гнутый МДФ с идеальным матовым покрытием',
        'Каркасы: сварной металл с белой порошковой окраской',
        'Столешницы: износостойкий декор светлый дуб с защитной кромкой'
      ],
      selectValue: 'Коммерческая мебель / Ресепшн'
    }
  ];

  /* --- 2. Directions Preview Data --- */
  const DIRECTIONS = {
    kitchen: {
      image: 'assets/images/hero-kitchen.jpg',
      alt: 'Кухни на заказ NOVA MEBEL Костанай',
      material: 'МДФ эмаль / Камень / LED',
      project: 'Кухня на заказ'
    },
    hallway: {
      image: 'assets/images/project-hallway-wood.jpg',
      alt: 'Прихожие и шкафы на заказ NOVA MEBEL Костанай',
      material: 'МДФ / Рейки / Доводчики',
      project: 'Прихожая или встроенный шкаф'
    },
    living: {
      image: 'assets/images/project-living-tv.jpg',
      alt: 'ТВ-зоны и гостиные NOVA MEBEL Костанай',
      material: '3D-фрезеровка / Стекло бронза',
      project: 'ТВ-зона / Гостиная'
    },
    bathroom: {
      image: 'assets/images/project-bathroom-fluted.jpg',
      alt: 'Мебель для ванной на заказ NOVA MEBEL Костанай',
      material: 'Влагостойкий МДФ / Эмаль',
      project: 'Мебель для ванной'
    },
    commercial: {
      image: 'assets/images/project-boutique-reception.jpg',
      alt: 'Коммерческая мебель и стойки ресепшн NOVA MEBEL Костанай',
      material: 'Камень / Металл / LED',
      project: 'Коммерческая мебель / Ресепшн'
    }
  };

  /* --- Helper: Build WhatsApp URL --- */
  function buildWaLink(text) {
    return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;
  }

  /* --- Helper: Toast Notification --- */
  const toastEl = document.getElementById('toast');
  let toastTimer = null;
  function showToast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('is-visible');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('is-visible');
    }, 2800);
  }

  /* --- 3. Header Scroll & Mobile Drawer --- */
  const siteHeader = document.getElementById('siteHeader');
  const burgerBtn = document.getElementById('burgerBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');

  function handleHeaderScroll() {
    if (!siteHeader) return;
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
  }
  window.addEventListener('scroll', handleHeaderScroll, { passive: true });
  handleHeaderScroll();

  function setDrawerOpen(open) {
    if (!burgerBtn || !mobileDrawer) return;
    burgerBtn.classList.toggle('is-open', open);
    burgerBtn.setAttribute('aria-expanded', String(open));
    mobileDrawer.classList.toggle('is-open', open);
    mobileDrawer.setAttribute('aria-hidden', String(!open));
    document.body.style.overflow = open ? 'hidden' : '';
  }

  if (burgerBtn) {
    burgerBtn.addEventListener('click', () => {
      const isOpen = mobileDrawer.classList.contains('is-open');
      setDrawerOpen(!isOpen);
    });
  }

  document.querySelectorAll('.mobile-nav-link').forEach((link) => {
    link.addEventListener('click', () => setDrawerOpen(false));
  });

  /* --- 4. Scroll Reveal Observer --- */
  const revealEls = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
    revealEls.forEach((el) => observer.observe(el));
  } else {
    revealEls.forEach((el) => el.classList.add('is-visible'));
  }

  /* --- 5. Portfolio Category Filtering --- */
  const filterButtons = document.querySelectorAll('.filter-btn');
  const projectCards = document.querySelectorAll('.project-card');

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const category = btn.dataset.filter;
      filterButtons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle('is-active', active);
        b.setAttribute('aria-selected', String(active));
      });

      projectCards.forEach((card) => {
        const match = category === 'all' || card.dataset.category === category;
        card.classList.toggle('is-hidden', !match);
        if (match) {
          card.classList.add('is-visible');
        }
      });
    });
  });

  /* --- 6. Project Lightbox Modal --- */
  const lightboxModal = document.getElementById('lightboxModal');
  const lbImage = document.getElementById('lbImage');
  const lbCategory = document.getElementById('lbCategory');
  const lbTitle = document.getElementById('lbTitle');
  const lbDesc = document.getElementById('lbDesc');
  const lbSpecs = document.getElementById('lbSpecs');
  const lbWhatsapp = document.getElementById('lbWhatsapp');
  const lbRequestMeasure = document.getElementById('lbRequestMeasure');
  const lbClose = document.getElementById('lbClose');
  const lbPrev = document.getElementById('lbPrev');
  const lbNext = document.getElementById('lbNext');

  let currentProjectIndex = 0;

  function renderLightbox(index) {
    const safeIdx = ((index % PROJECTS.length) + PROJECTS.length) % PROJECTS.length;
    currentProjectIndex = safeIdx;
    const proj = PROJECTS[safeIdx];

    lbImage.src = proj.image;
    lbImage.alt = proj.title;
    lbCategory.textContent = proj.category;
    lbTitle.textContent = proj.title;
    lbDesc.textContent = proj.desc;

    lbSpecs.innerHTML = '';
    proj.specs.forEach((spec) => {
      const li = document.createElement('li');
      li.textContent = spec;
      lbSpecs.appendChild(li);
    });

    lbWhatsapp.href = buildWaLink(
      `Здравствуйте! Понравился ваш проект «${proj.title}» на сайте NOVA MEBEL. Хочу узнать примерную стоимость со скидкой 20% под мои размеры.`
    );
  }

  function openLightbox(index) {
    renderLightbox(index);
    lightboxModal.classList.add('is-open');
    lightboxModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeLightbox() {
    lightboxModal.classList.remove('is-open');
    lightboxModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  projectCards.forEach((card) => {
    const idx = Number(card.dataset.index || 0);
    card.addEventListener('click', () => openLightbox(idx));
    card.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightbox(idx);
      }
    });
  });

  if (lbClose) lbClose.addEventListener('click', closeLightbox);
  if (lbPrev) lbPrev.addEventListener('click', () => renderLightbox(currentProjectIndex - 1));
  if (lbNext) lbNext.addEventListener('click', () => renderLightbox(currentProjectIndex + 1));

  if (lightboxModal) {
    lightboxModal.addEventListener('click', (e) => {
      if (e.target === lightboxModal) closeLightbox();
    });
  }

  if (lbRequestMeasure) {
    lbRequestMeasure.addEventListener('click', () => {
      const proj = PROJECTS[currentProjectIndex];
      closeLightbox();
      const leadType = document.getElementById('leadType');
      const leadComment = document.getElementById('leadComment');
      if (leadType && proj.selectValue) leadType.value = proj.selectValue;
      if (leadComment) leadComment.value = `Интересует похожий проект: «${proj.title}»`;
      const contactsEl = document.getElementById('contacts');
      if (contactsEl) contactsEl.scrollIntoView({ behavior: 'smooth' });
    });
  }

  /* --- 7. Interactive Directions Switcher --- */
  const directionButtons = document.querySelectorAll('.direction-item');
  const directionImage = document.getElementById('directionImage');
  const directionMaterial = document.getElementById('directionMaterial');
  const directionCta = document.getElementById('directionCta');

  function setDirection(key) {
    const item = DIRECTIONS[key];
    if (!item || !directionImage) return;

    directionButtons.forEach((btn) => {
      const active = btn.dataset.dir === key;
      btn.classList.toggle('is-active', active);
      btn.setAttribute('aria-selected', String(active));
    });

    directionImage.classList.add('is-fading');
    setTimeout(() => {
      directionImage.src = item.image;
      directionImage.alt = item.alt;
      if (directionMaterial) directionMaterial.textContent = item.material;
      if (directionCta) directionCta.dataset.project = item.project;
      directionImage.classList.remove('is-fading');
    }, 150);
  }

  directionButtons.forEach((btn) => {
    btn.addEventListener('click', () => setDirection(btn.dataset.dir));
  });

  /* --- 8. Quick Measure Modal --- */
  const measureModal = document.getElementById('measureModal');
  const mmClose = document.getElementById('mmClose');
  const modalContext = document.getElementById('modalContext');
  const mmDesc = document.getElementById('mmDesc');
  const modalForm = document.getElementById('modalForm');

  function openMeasureModal(contextTitle) {
    if (!measureModal) return;
    if (modalContext) modalContext.value = contextTitle || 'Бесплатный замер';
    if (mmDesc) {
      mmDesc.textContent = contextTitle && contextTitle !== 'Бесплатный замер'
        ? `Тема заявки: ${contextTitle}. Укажите контакты, чтобы согласовать замер с образцами материалов.`
        : 'Укажите ваш номер — мы свяжемся с вами и согласуем удобное время приезда дизайнера с образцами.';
    }
    measureModal.classList.add('is-open');
    measureModal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closeMeasureModal() {
    if (!measureModal) return;
    measureModal.classList.remove('is-open');
    measureModal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.open-modal-btn').forEach((btn) => {
    btn.addEventListener('click', () => openMeasureModal(btn.dataset.project));
  });

  if (mmClose) mmClose.addEventListener('click', closeMeasureModal);
  if (measureModal) {
    measureModal.addEventListener('click', (e) => {
      if (e.target === measureModal) closeMeasureModal();
    });
  }

  /* --- Keyboard Shortcuts (Esc / Lightbox Arrows) --- */
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightboxModal.classList.contains('is-open')) closeLightbox();
      if (measureModal.classList.contains('is-open')) closeMeasureModal();
      if (mobileDrawer.classList.contains('is-open')) setDrawerOpen(false);
    }
    if (lightboxModal.classList.contains('is-open')) {
      if (e.key === 'ArrowLeft') renderLightbox(currentProjectIndex - 1);
      if (e.key === 'ArrowRight') renderLightbox(currentProjectIndex + 1);
    }
  });

  /* --- 9. Phone Input Formatting (+7 (XXX) XXX-XX-XX) --- */
  function formatKzPhone(raw) {
    let digits = raw.replace(/\D/g, '');
    if (!digits) return '';
    if (digits.startsWith('8')) digits = '7' + digits.slice(1);
    if (!digits.startsWith('7')) digits = '7' + digits;
    digits = digits.slice(0, 11);

    let out = '+7';
    if (digits.length > 1) out += ' (' + digits.slice(1, 4);
    if (digits.length >= 4) out += ') ' + digits.slice(4, 7);
    if (digits.length >= 7) out += '-' + digits.slice(7, 9);
    if (digits.length >= 9) out += '-' + digits.slice(9, 11);
    return out;
  }

  ['leadPhone', 'modalPhone'].forEach((id) => {
    const input = document.getElementById(id);
    if (!input) return;
    input.addEventListener('input', () => {
      input.value = formatKzPhone(input.value);
    });
  });

  /* --- 10. Forms Submission --- */
  const contactForm = document.getElementById('contactForm');
  const formSuccess = document.getElementById('formSuccess');
  const formSuccessMsg = document.getElementById('formSuccessMsg');
  const formWhatsappDirect = document.getElementById('formWhatsappDirect');
  const formResetBtn = document.getElementById('formResetBtn');

  if (contactForm) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('leadName').value.trim();
      const phone = document.getElementById('leadPhone').value.trim();
      const type = document.getElementById('leadType').value;
      const comment = document.getElementById('leadComment').value.trim();

      if (!name || phone.replace(/\D/g, '').length < 10) {
        showToast('Пожалуйста, укажите имя и корректный номер телефона');
        return;
      }

      const msg = `Здравствуйте, NOVA MEBEL! Заявка на замер с сайта:\n• Имя: ${name}\n• Телефон: ${phone}\n• Интересует: ${type}${comment ? `\n• Комментарий: ${comment}` : ''}`;
      formWhatsappDirect.href = buildWaLink(msg);
      formSuccessMsg.textContent = `${name}, заявка по направлению «${type}» сформирована. Нажмите кнопку ниже, чтобы сразу отправить её менеджеру в WhatsApp.`;

      contactForm.hidden = true;
      formSuccess.hidden = false;
      showToast('Заявка сформирована!');
    });
  }

  if (formResetBtn) {
    formResetBtn.addEventListener('click', () => {
      contactForm.reset();
      contactForm.hidden = false;
      formSuccess.hidden = true;
    });
  }

  if (modalForm) {
    modalForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('modalName').value.trim();
      const phone = document.getElementById('modalPhone').value.trim();
      const context = modalContext ? modalContext.value : 'Бесплатный замер';

      if (!name || phone.replace(/\D/g, '').length < 10) {
        showToast('Введите имя и номер телефона');
        return;
      }

      const msg = `Здравствуйте, NOVA MEBEL! Хочу записаться на замер в Костанае.\n• Имя: ${name}\n• Телефон: ${phone}\n• Запрос: ${context}`;
      window.open(buildWaLink(msg), '_blank', 'noopener');
      modalForm.reset();
      closeMeasureModal();
      showToast('Открываем WhatsApp с вашей заявкой');
    });
  }

  /* --- 11. Copy Phone Button --- */
  document.querySelectorAll('.copy-btn').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy;
      try {
        await navigator.clipboard.writeText(text);
        showToast('Номер +7 (705) 126-12-58 скопирован');
      } catch {
        showToast('Телефон: +7 (705) 126-12-58');
      }
    });
  });

  /* --- 12. Current Year --- */
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
})();
