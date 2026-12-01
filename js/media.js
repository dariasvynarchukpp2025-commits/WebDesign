/* Tidyly — js/media.js (ЛР №10)
   Ініціалізація JS-бібліотек, підключених через CDN: Typed.js, Swiper.js, Fancybox v5.
   Підключати з defer ПІСЛЯ CDN-скриптів бібліотек. */
(function () {
  'use strict';

  document.addEventListener('DOMContentLoaded', function () {
    // Користувачам із «Зменшити рух» не запускаємо автоматичні анімації
    var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- 1. Typed.js: друкований рядок у Hero ---------- */
    var typedEl = document.getElementById('typed-text');
    if (typedEl && typeof Typed !== 'undefined' && !reduceMotion) {
      new Typed('#typed-text', {
        strings: [
          'Генеральне прибирання квартир і офісів',
          'Хімчистка диванів і килимів',
          'Еко-засоби, безпечні для дітей і тварин'
        ],
        typeSpeed: 45,   // швидкість друку, мс
        backSpeed: 25,   // швидкість стирання, мс
        backDelay: 1800, // пауза перед стиранням, мс
        startDelay: 400,
        loop: true,
        smartBackspace: true
      });
    }

    /* ---------- 2. Swiper.js: слайдер відгуків ---------- */
    var reviews = document.querySelector('.reviews-swiper');
    if (reviews && typeof Swiper !== 'undefined') {
      new Swiper('.reviews-swiper', {
        loop: true,
        grabCursor: true,
        spaceBetween: 24,
        speed: 600,                                   // тривалість переходу, мс
        autoplay: reduceMotion ? false : {
          delay: 3500,                                // затримка між слайдами, мс
          disableOnInteraction: false,
          pauseOnMouseEnter: true                     // пауза при наведенні
        },
        pagination: { el: '.reviews-swiper .swiper-pagination', clickable: true },
        navigation: { nextEl: '.reviews-next', prevEl: '.reviews-prev' },
        breakpoints: {                                // адаптивність
          320:  { slidesPerView: 1 },                 // смартфони
          768:  { slidesPerView: 2 },                 // планшети
          1024: { slidesPerView: 3 }                  // десктопи
        },
        a11y: {
          prevSlideMessage: 'Попередній відгук',
          nextSlideMessage: 'Наступний відгук',
          paginationBulletMessage: 'Перейти до відгуку {{index}}'
        }
      });
    }

    /* ---------- 3. Fancybox v5: галерея «До та після» ---------- */
    if (typeof Fancybox !== 'undefined') {
      Fancybox.bind('[data-fancybox="results"]', {
        Carousel: { transition: 'fade' },             // ефект переходу
        Images: { Panzoom: { maxScale: 3 } },         // зум до 3×
        Thumbs: { type: 'classic' }                   // мініатюри знизу
      });
    }
  });
})();