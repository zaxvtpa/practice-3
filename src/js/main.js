import Swiper from 'swiper';
import { Pagination } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/pagination';

// src/js/main.js

document.addEventListener('DOMContentLoaded', () => {
  const burgerBtn = document.querySelector('.header__burger');
  const sidebar = document.querySelector('.sidebar');
  const closeBtn = document.querySelector('.sidebar__close');
  const overlay = document.querySelector('.overlay');

  const openMenu = () => {
    sidebar.classList.add('sidebar--active');
    overlay.classList.add('overlay--active');
    document.body.style.overflow = 'hidden';
  };

  const closeMenu = () => {
    sidebar.classList.remove('sidebar--active');
    overlay.classList.remove('overlay--active');
    document.body.style.overflow = '';
  };

  if (burgerBtn) burgerBtn.addEventListener('click', openMenu);
  if (closeBtn) closeBtn.addEventListener('click', closeMenu);
  if (overlay) overlay.addEventListener('click', closeMenu);

  const menuLinks = document.querySelectorAll('.sidebar__link');
  menuLinks.forEach(link => {
    link.addEventListener('click', function(e) {
      e.preventDefault();
    
      menuLinks.forEach(l => l.classList.remove('sidebar__link--active'));

      this.classList.add('sidebar__link--active');
    });
  });

  const langLinks = document.querySelectorAll('.sidebar__lang');
  langLinks.forEach(lang => {
    lang.addEventListener('click', function(e) {
      e.preventDefault();

      langLinks.forEach(l => l.classList.remove('sidebar__lang--active'));

      this.classList.add('sidebar__lang--active');
    });
  });

  // Табы: выбранный фиксируется после клика
  const tabs = document.querySelectorAll('.tabs__item');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => {
        t.classList.remove('tabs__item--active');
        t.setAttribute('aria-selected', 'false');
      });

      tab.classList.add('tabs__item--active');
      tab.setAttribute('aria-selected', 'true');
    });
  });

  // ===== Слайдеры на мобилке =====
  // Любой блок с атрибутом data-mobile-swiper превращается в Swiper только на ширине < 768.
  // При ресайзе вверх слайдер уничтожается (остаётся сетка/таблица), вниз — создаётся заново.
  const mobileQuery = window.matchMedia('(max-width: 767px)');
  const sliders = [];

  document.querySelectorAll('[data-mobile-swiper]').forEach(el => {
    sliders.push({ el, instance: null });
  });

  const toggleSliders = () => {
    sliders.forEach(slider => {
      if (mobileQuery.matches && !slider.instance) {
        slider.instance = new Swiper(slider.el, {
          modules: [Pagination],
          slidesPerView: 'auto',
          spaceBetween: 16,
          slidesOffsetBefore: 16,
          slidesOffsetAfter: 16,
          observer: true,
          pagination: {
            el: slider.el.querySelector('.swiper-pagination'),
            clickable: true,
            type: 'bullets',
          },
        });
      } else if (!mobileQuery.matches && slider.instance) {
        slider.instance.destroy(true, true);
        slider.instance = null;
      }
    });
  };

  toggleSliders();
  mobileQuery.addEventListener('change', toggleSliders);

  // ===== Кнопки «Показать все / Скрыть» и «Читать далее / Скрыть» =====
  // Класс-модификатор на блоке включает раскрытое состояние, остальное делает CSS.
  const initExpandable = ({ block, toggle, text, modifier, labels }) => {
    const blockEl = document.querySelector(block);
    const toggleEl = document.querySelector(toggle);
    const textEl = document.querySelector(text);

    if (!blockEl || !toggleEl || !textEl) return;

    toggleEl.addEventListener('click', () => {
      const isExpanded = blockEl.classList.toggle(modifier);
      toggleEl.setAttribute('aria-expanded', String(isExpanded));
      textEl.textContent = isExpanded ? labels.open : labels.closed;
    });
  };

  initExpandable({
    block: '.services',
    toggle: '.services__more',
    text: '.services__more-text',
    modifier: 'services--expanded',
    labels: { closed: 'Читать далее', open: 'Скрыть' },
  });

  initExpandable({
    block: '.brands',
    toggle: '.brands__toggle',
    text: '.brands__toggle-text',
    modifier: 'brands--expanded',
    labels: { closed: 'Показать все', open: 'Скрыть' },
  });

  initExpandable({
    block: '.devices',
    toggle: '.devices__toggle',
    text: '.devices__toggle-text',
    modifier: 'devices--expanded',
    labels: { closed: 'Показать все', open: 'Скрыть' },
  });

  // ===== Модалки «Заказать звонок» и «Обратная связь» =====
  let activeModal = null;
  let lastTrigger = null;

  const openModal = (name, trigger) => {
    const modal = document.getElementById(`modal-${name}`);
    if (!modal) return;

    if (activeModal) closeModal();

    // на телефоне кнопки лежат в меню: меню плавно уезжает, модалка выезжает справа
    closeMenu();

    lastTrigger = trigger;
    activeModal = modal;
    modal.classList.add('modal--active');
    document.body.style.overflow = 'hidden';

    const firstField = modal.querySelector('input, textarea');
    if (firstField) requestAnimationFrame(() => firstField.focus({ preventScroll: true }));
  };

  function closeModal() {
    if (!activeModal) return;

    const modal = activeModal;
    modal.classList.remove('modal--active');
    activeModal = null;
    document.body.style.overflow = '';

    // неотправленное не должно оставаться: чистим форму, когда модалка уже уехала
    setTimeout(() => {
      if (!modal.classList.contains('modal--active')) {
        modal.querySelector('form').reset();
      }
    }, 300);

    if (lastTrigger) lastTrigger.focus({ preventScroll: true });
  }

  // Делегирование: один обработчик на документе вместо отдельных на каждой кнопке
  document.addEventListener('click', e => {
    const opener = e.target.closest('[data-modal-open]');
    if (opener) {
      e.preventDefault();
      openModal(opener.dataset.modalOpen, opener);
      return;
    }

    if (e.target.closest('[data-modal-close]')) closeModal();
  });

  document.addEventListener('keydown', e => {
    if (e.key === 'Escape') closeModal();
  });

  // Отправка форм: проверка полей, затем сброс и закрытие
  document.querySelectorAll('.modal__form').forEach(form => {
    form.addEventListener('submit', e => {
      e.preventDefault();

      if (!form.checkValidity()) {
        form.reportValidity();
        return;
      }

      closeModal(); // форма очистится при закрытии
    });
  });
});
