// Carrusel de servicios (solo móvil/tablet). En escritorio (>1024px) se muestra una grilla de 3 columnas.
(() => {
  const el = document.querySelector('.mySwiper');
  if (!el) return;

  const desktopQuery = window.matchMedia('(min-width: 1025px)');
  let swiper = null;

  function initSwiper() {
    if (swiper) return;

    // Si Swiper no cargó (CDN caído o sin internet), mostrar fallback
    if (typeof Swiper === 'undefined') {
      el.classList.add('no-swiper');
      console.warn('Swiper no disponible. Se muestra fallback estático.');
      return;
    }

    el.classList.remove('no-swiper');
    swiper = new Swiper(el, {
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
  }

  function destroySwiper() {
    if (!swiper) return;
    swiper.destroy(true, true);
    swiper = null;
  }

  function syncLayout() {
    if (desktopQuery.matches) {
      destroySwiper();
    } else {
      initSwiper();
    }
  }

  syncLayout();

  if (desktopQuery.addEventListener) {
    desktopQuery.addEventListener('change', syncLayout);
  } else if (desktopQuery.addListener) {
    desktopQuery.addListener(syncLayout);
  }
})();
