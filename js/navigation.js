/**
 * js/navigation.js
 * Control del menú fijo, navegación móvil, desplazamiento suave y animaciones al desplazarse.
 */
window.UnadApp = window.UnadApp || {};

window.UnadApp.navigation = (function () {
  function scrollToSection(sectionId) {
    const target = document.getElementById(sectionId);
    if (!target) return;
    target.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  function init() {
    const header = document.getElementById('site-header');
    const navToggle = document.getElementById('nav-toggle');
    const mainNav = document.getElementById('main-nav');
    const navLinks = document.querySelectorAll('.nav-link');
    const btnExplorar = document.getElementById('btn-explorar-procesos');
    const btnDesafio = document.getElementById('btn-iniciar-desafio');
    const brandHome = document.getElementById('brand-home');

    function closeMobileMenu() {
      if (!navToggle || !mainNav) return;
      navToggle.classList.remove('is-open');
      mainNav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', 'false');
      navToggle.setAttribute('aria-label', 'Abrir menú de navegación');
    }

    function toggleMobileMenu() {
      if (!navToggle || !mainNav) return;
      const isOpen = mainNav.classList.toggle('is-open');
      navToggle.classList.toggle('is-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
      navToggle.setAttribute('aria-label', isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación');
    }

    if (navToggle) {
      navToggle.addEventListener('click', toggleMobileMenu);
    }

    // Cerrar menú móvil al seleccionar un enlace
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeMobileMenu();
      });
    });

    // Cerrar menú móvil al presionar Escape o hacer clic fuera
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        closeMobileMenu();
      }
    });

    document.addEventListener('click', function (event) {
      if (!mainNav || !navToggle) return;
      if (mainNav.classList.contains('is-open') &&
          !mainNav.contains(event.target) &&
          !navToggle.contains(event.target)) {
        closeMobileMenu();
      }
    });

    // Botones de la portada (Inicio)
    if (btnExplorar) {
      btnExplorar.addEventListener('click', function () {
        scrollToSection('procesos');
      });
    }

    if (btnDesafio) {
      btnDesafio.addEventListener('click', function () {
        scrollToSection('actividad');
      });
    }

    if (brandHome) {
      brandHome.addEventListener('click', function (event) {
        event.preventDefault();
        closeMobileMenu();
        scrollToSection('inicio');
      });
    }

    // Sombra dinámica del header al desplazarse
    function handleHeaderScroll() {
      if (!header) return;
      header.classList.toggle('scrolled', window.scrollY > 16);
    }
    window.addEventListener('scroll', handleHeaderScroll, { passive: true });
    handleHeaderScroll();

    // Resaltado activo de la sección visible en el menú
    const sections = document.querySelectorAll('main section[id]');
    if ('IntersectionObserver' in window && sections.length > 0) {
      const sectionObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              const id = entry.target.getAttribute('id');
              navLinks.forEach(function (link) {
                link.classList.toggle('active', link.getAttribute('data-section') === id);
              });
            }
          });
        },
        { rootMargin: '-35% 0px -55% 0px', threshold: 0.01 }
      );
      sections.forEach(function (section) {
        sectionObserver.observe(section);
      });
    }

    // Animaciones suaves de aparición al desplazarse
    const revealItems = document.querySelectorAll('.reveal');
    if ('IntersectionObserver' in window && revealItems.length > 0) {
      const revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12 }
      );
      revealItems.forEach(function (item) {
        revealObserver.observe(item);
      });
    } else {
      revealItems.forEach(function (item) {
        item.classList.add('is-visible');
      });
    }
  }

  return { init: init, scrollToSection: scrollToSection };
})();
