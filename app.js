const PROJECTS = {
  'tv-wall': {
    category: 'Жилой интерьер · Гостиная',
    title: 'ТВ-зона и высокие витрины в латунном профиле',
    image: './public/images/living-tv-wall.jpg',
    desc: 'Встроенная мебельная композиция во всю стену гостиной. Нижняя тумба с вертикальной рифлёной фрезеровкой в тёплом бежевом оттенке объединена с двумя высокими витринами из тонированного стекла в золотистом профиле.',
    specs: [
      { label: 'Фасады', value: 'Фрезерованный МДФ' },
      { label: 'Витрины', value: 'Бронзовое стекло + профиль' },
      { label: 'Интеграция', value: 'Под мраморное панно' },
      { label: 'Город', value: 'Костанай' }
    ]
  },
  'liddi-reception': {
    category: 'Коммерция · Бутик LIDDI',
    title: 'Фактурная стойка ресепшн с LED-подсветкой',
    image: './public/images/boutique-reception.jpg',
    desc: 'Индивидуальная стойка ресепшн для бутика в Костанае. Передняя панель выполнена с выразительным рельефом под светлый камень, дополнена консольной полкой с тёплой подсветкой и столешницей в древесном декоре.',
    specs: [
      { label: 'Отделка', value: 'Декоративный рельеф' },
      { label: 'Подсветка', value: 'Тёплый LED-контур' },
      { label: 'Столешница', value: 'Износостойкий ЛДСП/МДФ' },
      { label: 'Назначение', value: 'Бутик / Шоурум' }
    ]
  },
  'hallway-wood': {
    category: 'Прихожая · Встроенная мебель',
    title: 'Прихожая с реечной зоной и антресолями',
    image: './public/images/hallway-wood.jpg',
    desc: 'Функциональная входная группа до потолка: открытая вешалка на фоне натуральных деревянных реек с чёрными крючками, мягкая банкетка с ящиками, рельефные верхние антресоли и распашной шкаф с высокими ручками.',
    specs: [
      { label: 'Акцент', value: 'Деревянные рейки' },
      { label: 'Фурнитура', value: 'Чёрные ручки-профили' },
      { label: 'Посадка', value: 'Мягкая банкетка + ниша' },
      { label: 'Монтаж', value: 'От стены до потолка' }
    ]
  },
  'showroom-tables': {
    category: 'Коммерция · Торговое оборудование',
    title: 'Островной подиум и приставные столы',
    image: './public/images/showroom-tables.jpg',
    desc: 'Комплект демонстрационных столов для выкладки товара в шоуруме. Центральный цилиндрический подиум с объёмной надписью NOVA MEBEL и набор лёгких столов на сварном белом металлокаркасе.',
    specs: [
      { label: 'Основание', value: 'Эмаль + металлокаркас' },
      { label: 'Столешница', value: 'Светлый дуб с бортиком' },
      { label: 'Формат', value: 'Модульная группа' },
      { label: 'Город', value: 'Костанай' }
    ]
  },
  'bathroom-vanity': {
    category: 'Ванная комната · Влагостойкая серия',
    title: 'Подвесная тумба с комбинированной фрезеровкой',
    image: './public/images/bathroom-vanity.jpg',
    desc: 'Двухъярусная подвесная тумба под накладную столешницу-раковину. Гладкий глянцевый верхний уровень сочетается с вертикальной фрезеровкой нижних ящиков и скрытым теневым профилем открывания.',
    specs: [
      { label: 'Верхний ярус', value: 'Гладкая эмаль / акрил' },
      { label: 'Нижний ярус', value: 'Вертикальная фрезеровка' },
      { label: 'Защита', value: 'Влагостойкая основа' },
      { label: 'Монтаж', value: 'Подвесная система' }
    ]
  },
  'hallway-blue': {
    category: 'Прихожая · Единый ансамбль',
    title: 'Прихожая в пыльно-голубом цвете с зеркалом',
    image: './public/images/hallway-blue.jpg',
    desc: 'Полная меблировка коридора в спокойной пыльно-голубой гамме: высокий распашной шкаф с чёрными вертикальными ручками и встроенной банкеткой справа, парящая консоль и ростовое зеркало слева.',
    specs: [
      { label: 'Палитра', value: 'Пыльно-голубой + чёрный' },
      { label: 'Зеркало', value: 'В тонкой чёрной раме' },
      { label: 'Консоль', value: 'Подвесная с ящиком' },
      { label: 'Город', value: 'Костанай' }
    ]
  }
};

// Year
document.getElementById('yearSpan').textContent = new Date().getFullYear();

// Header scroll state
const header = document.getElementById('header');
window.addEventListener('scroll', () => {
  header.classList.toggle('scrolled', window.scrollY > 12);
}, { passive: true });

// Mobile menu
const burgerBtn = document.getElementById('burgerBtn');
const mobileMenu = document.getElementById('mobileMenu');
burgerBtn.addEventListener('click', () => {
  const isOpen = mobileMenu.classList.toggle('open');
  burgerBtn.setAttribute('aria-expanded', String(isOpen));
});
mobileMenu.querySelectorAll('a').forEach((link) => {
  link.addEventListener('click', () => {
    mobileMenu.classList.remove('open');
    burgerBtn.setAttribute('aria-expanded', 'false');
  });
});

// Scroll Reveal
const revealEls = document.querySelectorAll('.reveal');
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach((el) => revealObserver.observe(el));

// Portfolio Filtering
const portfolioGrid = document.getElementById('portfolioGrid');
const filterBtns = document.querySelectorAll('.filter-btn');
const projectCards = document.querySelectorAll('.project-card');

filterBtns.forEach((btn) => {
  btn.addEventListener('click', () => {
    const filter = btn.dataset.filter;
    filterBtns.forEach((b) => {
      b.classList.remove('active');
      b.setAttribute('aria-selected', 'false');
    });
    btn.classList.add('active');
    btn.setAttribute('aria-selected', 'true');

    let visibleCount = 0;
    projectCards.forEach((card) => {
      const match = filter === 'all' || card.dataset.category === filter;
      card.classList.toggle('is-hidden', !match);
      if (match) {
        visibleCount += 1;
        card.classList.add('visible');
      }
    });

    portfolioGrid.classList.toggle('portfolio-grid--two', visibleCount === 2);
  });
});

// Modal Case Study
const modal = document.getElementById('projectModal');
const modalClose = document.getElementById('modalClose');
const modalImg = document.getElementById('modalImg');
const modalCategory = document.getElementById('modalCategory');
const modalTitle = document.getElementById('modalTitle');
const modalDesc = document.getElementById('modalDesc');
const modalSpecs = document.getElementById('modalSpecs');
const modalCalcBtn = document.getElementById('modalCalcBtn');

function openModal(projectId) {
  const data = PROJECTS[projectId];
  if (!data) return;

  modalImg.src = data.image;
  modalImg.alt = data.title;
  modalCategory.textContent = data.category;
  modalTitle.textContent = data.title;
  modalDesc.textContent = data.desc;
  modalSpecs.innerHTML = data.specs
    .map((s) => `<div class="spec-box"><span>${s.label}</span><strong>${s.value}</strong></div>`)
    .join('');

  modal.hidden = false;
  document.body.style.overflow = 'hidden';
}

function closeModal() {
  modal.hidden = true;
  document.body.style.overflow = '';
}

projectCards.forEach((card) => {
  card.addEventListener('click', () => openModal(card.dataset.project));
});

modalClose.addEventListener('click', closeModal);
modalCalcBtn.addEventListener('click', closeModal);
modal.addEventListener('click', (e) => {
  if (e.target === modal) closeModal();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !modal.hidden) closeModal();
});

// Interactive Calculator
const lengthRange = document.getElementById('lengthRange');
const lengthValue = document.getElementById('lengthValue');
const calcEstimate = document.getElementById('calcEstimate');
const calcForm = document.getElementById('calcForm');
const formResult = document.getElementById('formResult');
const formResultText = document.getElementById('formResultText');
const copyBriefBtn = document.getElementById('copyBriefBtn');

let state = {
  type: 'Кухня на заказ',
  base: 420000,
  finish: 'Матовый МДФ',
  mult: 1,
  length: 3.0
};

function updateEstimate() {
  const lenFactor = Math.max(0.75, state.length / 2.6);
  const raw = state.base * state.mult * lenFactor;
  const rounded = Math.round(raw / 10000) * 10000;
  calcEstimate.textContent = `от ${rounded.toLocaleString('ru-RU')} ₸`;
}

document.querySelectorAll('.chip-group').forEach((group) => {
  const groupName = group.dataset.group;
  group.querySelectorAll('.chip').forEach((chip) => {
    chip.addEventListener('click', () => {
      group.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
      chip.classList.add('active');

      if (groupName === 'type') {
        state.type = chip.dataset.value;
        state.base = Number(chip.dataset.base);
      } else if (groupName === 'finish') {
        state.finish = chip.dataset.value;
        state.mult = Number(chip.dataset.mult);
      }
      updateEstimate();
    });
  });
});

lengthRange.addEventListener('input', () => {
  state.length = Number(lengthRange.value);
  lengthValue.textContent = `${state.length.toFixed(1)} м`;
  updateEstimate();
});

let lastBrief = '';
calcForm.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = document.getElementById('clientName').value.trim();
  const phone = document.getElementById('clientPhone').value.trim();
  lastBrief = `NOVA MEBEL Костанай — расчёт:\nИмя: ${name}\nКонтакт: ${phone}\nИзделие: ${state.type}\nОтделка: ${state.finish}\nГабариты: ~${state.length.toFixed(1)} м\nОриентир: ${calcEstimate.textContent}`;

  formResultText.textContent = `${name}, мы подготовили бриф: ${state.type} (${state.finish}, ~${state.length.toFixed(1)} м, ориентир ${calcEstimate.textContent}). Скопируйте параметры и отправьте в Direct @nova_mebel_kostanay для записи на замер.`;
  formResult.hidden = false;
});

copyBriefBtn.addEventListener('click', async () => {
  if (!lastBrief) return;
  try {
    await navigator.clipboard.writeText(lastBrief);
    copyBriefBtn.textContent = 'Скопировано ✓';
    setTimeout(() => {
      copyBriefBtn.textContent = 'Скопировать параметры';
    }, 2200);
  } catch {
    copyBriefBtn.textContent = 'Готово к отправке';
  }
});

updateEstimate();
