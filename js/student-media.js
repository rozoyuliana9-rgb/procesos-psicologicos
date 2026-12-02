/**
 * js/student-media.js
 * Gestión funcional de:
 * 1) Fotografía o escaneo de la reflexión manuscrita del estudiante.
 * 2) Reproductor de video educativo propio (archivo local o URL compatible).
 * 3) Referencias bibliográficas editables en formato APA 7.ª edición.
 */
window.UnadApp = window.UnadApp || {};

window.UnadApp.studentMedia = (function () {
  const STORAGE_KEYS = {
    reflectionImage: 'unad_pp_reflection_image',
    videoUrl: 'unad_pp_video_url',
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
     1. REFLEXIÓN MANUSCRITA (CONTENEDOR DE IMAGEN EDITABLE)
  ========================================================= */
  function initReflectionUploader() {
    const fileInput = document.getElementById('reflection-file-input');
    const btnUpload = document.getElementById('btn-upload-reflection');
    const btnRemove = document.getElementById('btn-remove-reflection');
    const dropzone = document.getElementById('reflection-dropzone');
    const placeholder = document.getElementById('reflection-placeholder');
    const preview = document.getElementById('reflection-preview');
    const statusEl = document.getElementById('reflection-status');

    if (!fileInput || !btnUpload || !preview) return;

    function showImage(dataUrl) {
      preview.src = dataUrl;
      preview.classList.remove('hidden');
      placeholder.classList.add('hidden');
      dropzone.classList.add('has-image');
      btnRemove.classList.remove('hidden');
      btnUpload.textContent = 'Cambiar fotografía o escaneo';
    }

    function clearImage() {
      preview.removeAttribute('src');
      preview.classList.add('hidden');
      placeholder.classList.remove('hidden');
      dropzone.classList.remove('has-image');
      btnRemove.classList.add('hidden');
      btnUpload.textContent = 'Subir fotografía o escaneo';
      fileInput.value = '';
      try {
        localStorage.removeItem(STORAGE_KEYS.reflectionImage);
      } catch (_) {}
      setStatus(statusEl, 'Contenedor restablecido. Puedes subir una nueva fotografía o escaneo.', '');
    }

    // Restaurar imagen guardada si existe
    try {
      const savedImage = localStorage.getItem(STORAGE_KEYS.reflectionImage);
      if (savedImage) {
        showImage(savedImage);
      }
    } catch (_) {}

    btnUpload.addEventListener('click', function () {
      fileInput.click();
    });

    btnRemove.addEventListener('click', clearImage);

    fileInput.addEventListener('change', function (event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      if (!file.type.startsWith('image/')) {
        setStatus(statusEl, 'Por favor selecciona un archivo de imagen válido (JPG, PNG o WebP).', 'error');
        return;
      }

      const reader = new FileReader();
      reader.onload = function (loadEvent) {
        const dataUrl = loadEvent.target.result;
        showImage(dataUrl);
        try {
          localStorage.setItem(STORAGE_KEYS.reflectionImage, dataUrl);
          setStatus(statusEl, 'Fotografía cargada y guardada correctamente en este navegador.', 'success');
        } catch (_) {
          setStatus(statusEl, 'Fotografía cargada en pantalla (la imagen es grande para guardarse en caché local).', 'success');
        }
      };
      reader.readAsDataURL(file);
    });
  }

  /* =========================================================
     2. REPRODUCTOR DE VIDEO EDUCATIVO DEL ESTUDIANTE
  ========================================================= */
  function parseVideoUrl(rawUrl) {
    let url;
    try {
      url = new URL(rawUrl.trim());
    } catch (_) {
      return null;
    }

    const host = url.hostname.replace(/^www\./, '').toLowerCase();

    // YouTube
    if (host === 'youtube.com' || host === 'm.youtube.com') {
      const v = url.searchParams.get('v');
      if (v) {
        return { type: 'iframe', src: 'https://www.youtube.com/embed/' + encodeURIComponent(v) };
      }
      if (url.pathname.startsWith('/embed/')) {
        return { type: 'iframe', src: url.href };
      }
      if (url.pathname.startsWith('/shorts/')) {
        const shortId = url.pathname.split('/')[2];
        if (shortId) {
          return { type: 'iframe', src: 'https://www.youtube.com/embed/' + encodeURIComponent(shortId) };
        }
      }
    }

    if (host === 'youtu.be') {
      const id = url.pathname.slice(1);
      if (id) {
        return { type: 'iframe', src: 'https://www.youtube.com/embed/' + encodeURIComponent(id) };
      }
    }

    // Vimeo
    if (host === 'vimeo.com') {
      const match = url.pathname.match(/^\/(\d+)/);
      if (match && match[1]) {
        return { type: 'iframe', src: 'https://player.vimeo.com/video/' + match[1] };
      }
    }

    // Video directo MP4 / WebM / OGG
    if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(url.pathname)) {
      return { type: 'video', src: url.href };
    }

    return null;
  }

  function initVideoPlayer() {
    const urlInput = document.getElementById('video-url-input');
    const btnLoadUrl = document.getElementById('btn-load-video-url');
    const fileInput = document.getElementById('video-file-input');
    const btnUploadFile = document.getElementById('btn-upload-video-file');
    const btnClear = document.getElementById('btn-clear-video');
    const emptyState = document.getElementById('video-empty-state');
    const localPlayer = document.getElementById('local-video-player');
    const embedPlayer = document.getElementById('embed-video-player');
    const statusEl = document.getElementById('video-status');

    if (!btnLoadUrl || !localPlayer || !embedPlayer) return;

    let currentObjectUrl = null;

    function resetPlayers() {
      if (currentObjectUrl) {
        URL.revokeObjectURL(currentObjectUrl);
        currentObjectUrl = null;
      }
      localPlayer.pause();
      localPlayer.removeAttribute('src');
      localPlayer.load();
      localPlayer.classList.add('hidden');

      embedPlayer.removeAttribute('src');
      embedPlayer.classList.add('hidden');

      emptyState.classList.remove('hidden');
      btnClear.classList.add('hidden');
    }

    function loadFromUrl(rawUrl, persist) {
      const parsed = parseVideoUrl(rawUrl);
      if (!parsed) {
        setStatus(
          statusEl,
          'Ingresa una URL válida de YouTube, Vimeo o un enlace directo a un archivo .mp4, .webm u .ogg.',
          'error'
        );
        return;
      }

      resetPlayers();
      emptyState.classList.add('hidden');
      btnClear.classList.remove('hidden');

      if (parsed.type === 'iframe') {
        embedPlayer.src = parsed.src;
        embedPlayer.classList.remove('hidden');
      } else {
        localPlayer.src = parsed.src;
        localPlayer.classList.remove('hidden');
      }

      if (persist) {
        try {
          localStorage.setItem(STORAGE_KEYS.videoUrl, rawUrl.trim());
        } catch (_) {}
      }

      setStatus(statusEl, 'Video cargado correctamente. Ya puedes reproducirlo en el reproductor.', 'success');
    }

    // Restaurar URL guardada si existe
    try {
      const savedUrl = localStorage.getItem(STORAGE_KEYS.videoUrl);
      if (savedUrl) {
        urlInput.value = savedUrl;
        loadFromUrl(savedUrl, false);
      }
    } catch (_) {}

    btnLoadUrl.addEventListener('click', function () {
      const rawUrl = urlInput.value.trim();
      if (!rawUrl) {
        setStatus(statusEl, 'Escribe o pega una URL de video antes de cargar.', 'error');
        return;
      }
      loadFromUrl(rawUrl, true);
    });

    btnUploadFile.addEventListener('click', function () {
      fileInput.click();
    });

    fileInput.addEventListener('change', function (event) {
      const file = event.target.files && event.target.files[0];
      if (!file) return;

      if (!file.type.startsWith('video/')) {
        setStatus(statusEl, 'Selecciona un archivo de video compatible (MP4, WebM u OGG).', 'error');
        return;
      }

      resetPlayers();
      currentObjectUrl = URL.createObjectURL(file);
      localPlayer.src = currentObjectUrl;
      localPlayer.classList.remove('hidden');
      emptyState.classList.add('hidden');
      btnClear.classList.remove('hidden');

      try {
        localStorage.removeItem(STORAGE_KEYS.videoUrl);
      } catch (_) {}

      setStatus(statusEl, 'Archivo de video "' + file.name + '" cargado y listo para reproducir.', 'success');
    });

    btnClear.addEventListener('click', function () {
      resetPlayers();
      urlInput.value = '';
      fileInput.value = '';
      try {
        localStorage.removeItem(STORAGE_KEYS.videoUrl);
      } catch (_) {}
      setStatus(statusEl, 'Video retirado. El espacio está listo para insertar tu material.', '');
    });
  }

  /* =========================================================
     3. REFERENCIAS BIBLIOGRÁFICAS EDITABLES (APA 7)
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

      // Si existe un espacio de plantilla libre, reemplazar el primero o agregar al final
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
    initReflectionUploader();
    initVideoPlayer();
    initApaReferences();
  }

  return { init: init };
})();
