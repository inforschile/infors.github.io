// Carrusel de servicios. Requiere Swiper 11 cargado desde CDN.
(() => {
  const el = document.querySelector('.mySwiper');
  if (!el) return;

  // Si Swiper no cargó (CDN caído o sin internet), aplicar fallback visual
  if (typeof Swiper === 'undefined') {
    el.classList.add('no-swiper');
    console.warn('Swiper no disponible. Se muestra fallback estático.');
    return;
  }

  new Swiper(el, {
    loop: true,
    slidesPerView: 1,
    spaceBetween: 0,
    grabCursor: true,
    autoplay: { delay: 5200, disableOnInteraction: false, pauseOnMouseEnter: true },
    pagination: { el: '.swiper-pagination', clickable: true },
    navigation: { nextEl: '.swiper-button-next', prevEl: '.swiper-button-prev' },
    keyboard: { enabled: true },
    a11y: { enabled: true }
  });
})();
