/**
 * js/student-media.js
 * Visor ampliado (lightbox) para las fotografías de la reflexión manuscrita y los gráficos del recurso.
 */
window.UnadApp = window.UnadApp || {};

window.UnadApp.studentMedia = (function () {
  function initReflectionLightbox() {
    const modal = document.getElementById('image-lightbox-modal');
    const titleEl = document.getElementById('lightbox-title');
    const imgEl = document.getElementById('lightbox-image');
    const btnCloseTop = document.getElementById('btn-close-lightbox');
    const btnCloseFooter = document.getElementById('btn-close-lightbox-footer');
    const zoomButtons = document.querySelectorAll('.btn-zoom-reflection');
    const zoomImages = document.querySelectorAll('.reflection-zoomable');

    if (!modal || !imgEl || !titleEl) return;

    let lastFocused = null;

    function openLightbox(sourceImg) {
      if (!sourceImg) return;
      lastFocused = document.activeElement;
      imgEl.src = sourceImg.src;
      imgEl.alt = sourceImg.alt;
      titleEl.textContent = sourceImg.getAttribute('data-zoom-title') || 'Vista ampliada';
      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      if (btnCloseTop) btnCloseTop.focus();
    }

    function closeLightbox() {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
      if (lastFocused && typeof lastFocused.focus === 'function') {
        lastFocused.focus();
      }
    }

    zoomButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const targetId = btn.getAttribute('data-target-img');
        openLightbox(document.getElementById(targetId));
      });
    });

    zoomImages.forEach(function (img) {
      img.addEventListener('click', function () {
        openLightbox(img);
      });
    });

    if (btnCloseTop) btnCloseTop.addEventListener('click', closeLightbox);
    if (btnCloseFooter) btnCloseFooter.addEventListener('click', closeLightbox);

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeLightbox();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeLightbox();
      }
    });
  }

  function init() {
    initReflectionLightbox();
  }

  return { init: init };
})();
