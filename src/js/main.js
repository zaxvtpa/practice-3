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

  // ===== Бренды =====
  // Слайдер только на мобилке (<768). При ресайзе вверх уничтожаем, вниз — создаём заново.
  const brandsSwiperEl = document.querySelector('.brands__swiper');
  const mobileQuery = window.matchMedia('(max-width: 767px)');
  let brandsSwiper = null;

  const toggleBrandsSwiper = () => {
    if (!brandsSwiperEl) return;

    if (mobileQuery.matches && !brandsSwiper) {
      brandsSwiper = new Swiper(brandsSwiperEl, {
        modules: [Pagination],
        slidesPerView: 'auto',
        spaceBetween: 16,
        slidesOffsetBefore: 16,
        slidesOffsetAfter: 16,
        observer: true,
        pagination: {
          el: '.brands__pagination',
          clickable: true,
          type: 'bullets',
        },
      });
    } else if (!mobileQuery.matches && brandsSwiper) {
      brandsSwiper.destroy(true, true);
      brandsSwiper = null;
    }
  };

  toggleBrandsSwiper();
  mobileQuery.addEventListener('change', toggleBrandsSwiper);

  // Кнопка «Показать все» / «Скрыть»
  const brands = document.querySelector('.brands');
  const brandsToggle = document.querySelector('.brands__toggle');
  const brandsToggleText = document.querySelector('.brands__toggle-text');

  if (brands && brandsToggle) {
    brandsToggle.addEventListener('click', () => {
      const isExpanded = brands.classList.toggle('brands--expanded');
      brandsToggle.setAttribute('aria-expanded', String(isExpanded));
      brandsToggleText.textContent = isExpanded ? 'Скрыть' : 'Показать все';
    });
  }
});
