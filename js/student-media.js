/**
 * js/student-media.js
 * Gestión funcional de:
 * 1) Visor ampliado (lightbox) para las 2 fotografías de la reflexión manuscrita.
 * 2) Referencias bibliográficas editables en formato APA 7.ª edición.
 */
window.UnadApp = window.UnadApp || {};

window.UnadApp.studentMedia = (function () {
  const STORAGE_KEYS = {
    apaReferences: 'unad_pp_apa_references'
  };

  const DEFAULT_APA_SLOTS = [
    {
      id: 'slot-1',
      text: '[Espacio editable 1 — Inserta aquí tu primera fuente bibliográfica real en formato APA 7.ª edición]',
      isPlaceholder: true
    },
    {
      id: 'slot-2',
      text: '[Espacio editable 2 — Inserta aquí tu segunda fuente bibliográfica real en formato APA 7.ª edición]',
      isPlaceholder: true
    },
    {
      id: 'slot-3',
      text: '[Espacio editable 3 — Inserta aquí tu tercera fuente bibliográfica real en formato APA 7.ª edición]',
      isPlaceholder: true
    }
  ];

  function setStatus(el, message, type) {
    if (!el) return;
    el.textContent = message;
    el.classList.remove('is-success', 'is-error');
    if (type === 'success') el.classList.add('is-success');
    if (type === 'error') el.classList.add('is-error');
  }

  /* =========================================================
     1. VISOR AMPLIADO DE FOTOGRAFÍAS DE REFLEXIÓN
  ========================================================= */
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
      titleEl.textContent = sourceImg.getAttribute('data-zoom-title') || 'Reflexión manuscrita';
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

  /* =========================================================
     2. REFERENCIAS BIBLIOGRÁFICAS EDITABLES (APA 7)
  ========================================================= */
  function initApaReferences() {
    const listEl = document.getElementById('apa-references-list');
    const formEl = document.getElementById('apa-form');
    const inputEl = document.getElementById('apa-input');
    const btnReset = document.getElementById('btn-reset-references');
    const statusEl = document.getElementById('apa-status');

    if (!listEl || !formEl || !inputEl) return;

    let references = [];

    function loadReferences() {
      try {
        const raw = localStorage.getItem(STORAGE_KEYS.apaReferences);
        if (raw) {
          const parsed = JSON.parse(raw);
          if (Array.isArray(parsed) && parsed.length > 0) {
            return parsed;
          }
        }
      } catch (_) {}
      return DEFAULT_APA_SLOTS.map(function (item) {
        return Object.assign({}, item);
      });
    }

    function saveReferences() {
      try {
        localStorage.setItem(STORAGE_KEYS.apaReferences, JSON.stringify(references));
      } catch (_) {}
    }

    function renderReferences() {
      listEl.innerHTML = '';

      references.forEach(function (ref, index) {
        const li = document.createElement('li');
        li.className = 'apa-item';

        const p = document.createElement('p');
        p.className = 'apa-text' + (ref.isPlaceholder ? ' is-placeholder' : '');
        p.textContent = ref.text;

        const actions = document.createElement('div');
        actions.className = 'apa-item-actions';

        const editBtn = document.createElement('button');
        editBtn.type = 'button';
        editBtn.className = 'apa-mini-btn';
        editBtn.textContent = 'Editar';
        editBtn.addEventListener('click', function () {
          const currentValue = ref.isPlaceholder ? '' : ref.text;
          const updated = window.prompt(
            'Edita esta referencia en formato APA 7.ª edición:',
            currentValue
          );
          if (updated === null) return;
          const trimmed = updated.trim();
          if (!trimmed) {
            setStatus(statusEl, 'La referencia no puede quedar vacía.', 'error');
            return;
          }
          references[index] = {
            id: ref.id,
            text: trimmed,
            isPlaceholder: false
          };
          saveReferences();
          renderReferences();
          setStatus(statusEl, 'Referencia actualizada correctamente.', 'success');
        });

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'apa-mini-btn delete-btn';
        deleteBtn.textContent = 'Eliminar';
        deleteBtn.addEventListener('click', function () {
          references.splice(index, 1);
          if (references.length === 0) {
            references = [
              {
                id: 'slot-empty',
                text: '[Espacio editable — Agrega aquí tu referencia real en formato APA 7.ª edición]',
                isPlaceholder: true
              }
            ];
          }
          saveReferences();
          renderReferences();
          setStatus(statusEl, 'Referencia eliminada de la lista.', '');
        });

        actions.appendChild(editBtn);
        actions.appendChild(deleteBtn);

        li.appendChild(p);
        li.appendChild(actions);
        listEl.appendChild(li);
      });
    }

    formEl.addEventListener('submit', function (event) {
      event.preventDefault();
      const value = inputEl.value.trim();
      if (!value) {
        setStatus(statusEl, 'Escribe una referencia bibliográfica antes de agregarla.', 'error');
        return;
      }

      const placeholderIdx = references.findIndex(function (r) {
        return r.isPlaceholder;
      });

      if (placeholderIdx !== -1) {
        references[placeholderIdx] = {
          id: 'ref-' + Date.now(),
          text: value,
          isPlaceholder: false
        };
      } else {
        references.push({
          id: 'ref-' + Date.now(),
          text: value,
          isPlaceholder: false
        });
      }

      inputEl.value = '';
      saveReferences();
      renderReferences();
      setStatus(statusEl, 'Referencia agregada en formato APA 7.ª edición.', 'success');
    });

    if (btnReset) {
      btnReset.addEventListener('click', function () {
        references = DEFAULT_APA_SLOTS.map(function (item) {
          return Object.assign({}, item);
        });
        saveReferences();
        renderReferences();
        setStatus(statusEl, 'Se restablecieron los espacios editables para tus referencias.', '');
      });
    }

    references = loadReferences();
    renderReferences();
  }

  function init() {
    initReflectionLightbox();
    initApaReferences();
  }

  return { init: init };
})();
