/**
 * js/main.js
 * Punto de entrada modular que inicializa todos los componentes interactivos una sola vez.
 */
document.addEventListener('DOMContentLoaded', function () {
  if (window.UnadApp && window.UnadApp.navigation) {
    window.UnadApp.navigation.init();
  }
  if (window.UnadApp && window.UnadApp.interactions) {
    window.UnadApp.interactions.init();
  }
  if (window.UnadApp && window.UnadApp.quiz) {
    window.UnadApp.quiz.init();
  }
  if (window.UnadApp && window.UnadApp.puzzle) {
    window.UnadApp.puzzle.init();
  }
  if (window.UnadApp && window.UnadApp.studentMedia) {
    window.UnadApp.studentMedia.init();
  }
});
