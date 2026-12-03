/**
 * js/puzzle.js
 * Rompecabezas interactivo de razonamiento lógico y atención (matriz 3x3).
 * Evalúa la ubicación simultánea por proceso psicológico (fila) y dimensión (columna).
 */
window.UnadApp = window.UnadApp || {};

window.UnadApp.puzzle = (function () {
  const PIECES = [
    {
      id: 'p1',
      code: 'Pieza 1',
      targetRow: 'memoria',
      targetCol: 'componentes',
      text: 'Codificación, almacenamiento y recuperación de la información.'
    },
    {
      id: 'p2',
      code: 'Pieza 2',
      targetRow: 'memoria',
      targetCol: 'caso',
      text: 'Evocar definiciones, conceptos y experiencias previas de estudio.'
    },
    {
      id: 'p3',
      code: 'Pieza 3',
      targetRow: 'memoria',
      targetCol: 'integracion',
      text: 'Provee la base de conocimientos previos sobre la cual se razona.'
    },
    {
      id: 'p4',
      code: 'Pieza 4',
      targetRow: 'motivacion',
      targetCol: 'componentes',
      text: 'Dirección de la conducta, intensidad del esfuerzo y persistencia.'
    },
    {
      id: 'p5',
      code: 'Pieza 5',
      targetRow: 'motivacion',
      targetCol: 'caso',
      text: 'Mantener el interés, organizar el horario y no rendirse al estudiar.'
    },
    {
      id: 'p6',
      code: 'Pieza 6',
      targetRow: 'motivacion',
      targetCol: 'integracion',
      text: 'Impulsa la acción sostenida y fortalece la atención al aprender.'
    },
    {
      id: 'p7',
      code: 'Pieza 7',
      targetRow: 'pensamiento',
      targetCol: 'componentes',
      text: 'Razonamiento lógico, análisis de información y toma de decisiones.'
    },
    {
      id: 'p8',
      code: 'Pieza 8',
      targetRow: 'pensamiento',
      targetCol: 'caso',
      text: 'Analizar las preguntas, relacionar teorías y argumentar soluciones.'
    },
    {
      id: 'p9',
      code: 'Pieza 9',
      targetRow: 'pensamiento',
      targetCol: 'integracion',
      text: 'Reorganiza los saberes en esquemas nuevos que enriquecen la memoria.'
    }
  ];

  const LOGICAL_HINTS = [
    'Pista 1 (Atención a las columnas): Las piezas de "Componentes clave" nombran elementos teóricos técnicos (codificación, persistencia, razonamiento), mientras que las del "Caso del examen" describen acciones concretas de un estudiante.',
    'Pista 2 (Razonamiento por filas): Si una pieza habla de evocar o conservar conocimientos previos pertenece a Memoria; si habla de esfuerzo, interés o acción sostenida pertenece a Motivación; si habla de analizar, relacionar o reorganizar ideas pertenece a Pensamiento.',
    'Pista 3 (Integración): Las tres piezas de la tercera columna explican cómo cada proceso fortalece o alimenta a los otros dos dentro de la actividad humana.'
  ];

  const state = {
    trayOrder: [],
    board: {},          // key "row|col" -> pieceId
    selectedPieceId: null,
    moves: 0,
    secondsElapsed: 0,
    timerId: null,
    hintsShown: 0,
    checked: false,
    solved: false
  };

  let elements = {};

  function getPieceById(id) {
    return PIECES.find(function (p) {
      return p.id === id;
    }) || null;
  }

  function cellKey(row, col) {
    return row + '|' + col;
  }

  function shuffleArray(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i -= 1) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = arr[i];
      arr[i] = arr[j];
      arr[j] = tmp;
    }
    return arr;
  }

  function formatTime(totalSeconds) {
    const mins = Math.floor(totalSeconds / 60);
    const secs = totalSeconds % 60;
    return String(mins).padStart(2, '0') + ':' + String(secs).padStart(2, '0');
  }

  function startTimerIfNeeded() {
    if (state.timerId !== null || state.solved) return;
    state.timerId = window.setInterval(function () {
      state.secondsElapsed += 1;
      if (elements.timer) {
        elements.timer.textContent = formatTime(state.secondsElapsed);
      }
    }, 1000);
  }

  function stopTimer() {
    if (state.timerId !== null) {
      window.clearInterval(state.timerId);
      state.timerId = null;
    }
  }

  function findPieceLocation(pieceId) {
    const keys = Object.keys(state.board);
    for (let i = 0; i < keys.length; i += 1) {
      if (state.board[keys[i]] === pieceId) {
        return { area: 'board', key: keys[i] };
      }
    }
    return { area: 'tray', key: null };
  }

  function clearFeedback() {
    state.checked = false;
    if (elements.feedback) {
      elements.feedback.classList.add('hidden');
      elements.feedback.classList.remove('is-warning', 'is-partial', 'is-success');
      elements.feedback.textContent = '';
    }
  }

  function updateStats() {
    const placedCount = Object.keys(state.board).length;
    if (elements.placedCount) {
      elements.placedCount.textContent = placedCount + ' / ' + PIECES.length;
    }
    if (elements.movesCount) {
      elements.movesCount.textContent = String(state.moves);
    }
    if (elements.timer) {
      elements.timer.textContent = formatTime(state.secondsElapsed);
    }
  }

  function placePieceInCell(pieceId, targetRow, targetCol) {
    if (state.solved || !pieceId) return;

    const targetKey = cellKey(targetRow, targetCol);
    const source = findPieceLocation(pieceId);

    if (source.area === 'board' && source.key === targetKey) {
      state.selectedPieceId = null;
      renderAll();
      return;
    }

    startTimerIfNeeded();
    clearFeedback();

    const existingPieceId = state.board[targetKey] || null;

    if (source.area === 'tray') {
      state.trayOrder = state.trayOrder.filter(function (id) {
        return id !== pieceId;
      });
      if (existingPieceId) {
        state.trayOrder.push(existingPieceId);
      }
      state.board[targetKey] = pieceId;
    } else {
      // Intercambiar o mover entre casillas del tablero
      if (existingPieceId) {
        state.board[source.key] = existingPieceId;
      } else {
        delete state.board[source.key];
      }
      state.board[targetKey] = pieceId;
    }

    state.moves += 1;
    state.selectedPieceId = null;
    renderAll();
  }

  function returnPieceToTray(pieceId) {
    if (state.solved || !pieceId) return;
    const source = findPieceLocation(pieceId);
    if (source.area !== 'board') return;

    clearFeedback();
    delete state.board[source.key];
    if (state.trayOrder.indexOf(pieceId) === -1) {
      state.trayOrder.push(pieceId);
    }
    state.moves += 1;
    if (state.selectedPieceId === pieceId) {
      state.selectedPieceId = null;
    }
    renderAll();
  }

  function createPieceElement(piece, isOnBoard, validationStatus) {
    const el = document.createElement('div');
    el.className = 'puzzle-piece';
    el.setAttribute('draggable', state.solved ? 'false' : 'true');
    el.setAttribute('tabindex', '0');
    el.setAttribute('role', 'button');
    el.dataset.pieceId = piece.id;

    if (state.selectedPieceId === piece.id) {
      el.classList.add('is-selected');
    }
    if (validationStatus === 'correct') {
      el.classList.add('piece-correct');
    } else if (validationStatus === 'incorrect') {
      el.classList.add('piece-incorrect');
    }

    const header = document.createElement('div');
    header.className = 'piece-badge-row';

    const code = document.createElement('span');
    code.className = 'piece-code';
    code.textContent = piece.code;
    header.appendChild(code);

    if (isOnBoard && !state.solved) {
      const returnBtn = document.createElement('button');
      returnBtn.type = 'button';
      returnBtn.className = 'piece-return-btn';
      returnBtn.textContent = 'Quitar';
      returnBtn.addEventListener('click', function (event) {
        event.stopPropagation();
        returnPieceToTray(piece.id);
      });
      header.appendChild(returnBtn);
    }

    const text = document.createElement('span');
    text.textContent = piece.text;

    el.appendChild(header);
    el.appendChild(text);

    el.addEventListener('click', function (event) {
      event.stopPropagation();
      if (state.solved) return;

      // Si ya hay otra pieza seleccionada y esta está en el tablero, intercambiarlas
      if (state.selectedPieceId && state.selectedPieceId !== piece.id && isOnBoard) {
        const loc = findPieceLocation(piece.id);
        if (loc.area === 'board') {
          const parts = loc.key.split('|');
          placePieceInCell(state.selectedPieceId, parts[0], parts[1]);
          return;
        }
      }

      state.selectedPieceId = state.selectedPieceId === piece.id ? null : piece.id;
      renderAll();
    });

    el.addEventListener('keydown', function (event) {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        el.click();
      }
    });

    el.addEventListener('dragstart', function (event) {
      if (state.solved) {
        event.preventDefault();
        return;
      }
      state.selectedPieceId = piece.id;
      if (event.dataTransfer) {
        event.dataTransfer.setData('text/plain', piece.id);
        event.dataTransfer.effectAllowed = 'move';
      }
    });

    return el;
  }

  function renderBoard() {
    elements.cells.forEach(function (cell) {
      const row = cell.getAttribute('data-row');
      const col = cell.getAttribute('data-col');
      const key = cellKey(row, col);
      const pieceId = state.board[key] || null;

      cell.innerHTML = '';
      cell.classList.remove('has-piece', 'cell-correct', 'cell-incorrect');

      if (pieceId) {
        const piece = getPieceById(pieceId);
        let status = null;
        if (state.checked && piece) {
          status = piece.targetRow === row && piece.targetCol === col ? 'correct' : 'incorrect';
          cell.classList.add(status === 'correct' ? 'cell-correct' : 'cell-incorrect');
        }
        cell.classList.add('has-piece');
        if (piece) {
          cell.appendChild(createPieceElement(piece, true, status));
        }
      } else {
        const hint = document.createElement('span');
        hint.className = 'puzzle-empty-hint';
        hint.textContent = state.selectedPieceId ? 'Clic aquí para ubicar' : 'Casilla disponible';
        cell.appendChild(hint);
      }
    });
  }

  function renderTray() {
    if (!elements.tray) return;
    elements.tray.innerHTML = '';

    if (state.trayOrder.length === 0) {
      elements.tray.classList.add('tray-empty');
      elements.tray.textContent = 'Todas las piezas están ubicadas en el tablero. Pulsa "Comprobar rompecabezas".';
      return;
    }

    elements.tray.classList.remove('tray-empty');
    state.trayOrder.forEach(function (pieceId) {
      const piece = getPieceById(pieceId);
      if (piece) {
        elements.tray.appendChild(createPieceElement(piece, false, null));
      }
    });
  }

  function renderAll() {
    renderBoard();
    renderTray();
    updateStats();
  }

  function showHint() {
    if (!elements.hintBox) return;
    const hintIndex = state.hintsShown % LOGICAL_HINTS.length;
    state.hintsShown += 1;
    elements.hintBox.textContent = LOGICAL_HINTS[hintIndex];
    elements.hintBox.classList.remove('hidden');
  }

  function checkPuzzle() {
    if (!elements.feedback) return;

    const placedCount = Object.keys(state.board).length;
    elements.feedback.classList.remove('hidden', 'is-warning', 'is-partial', 'is-success');

    if (placedCount < PIECES.length) {
      elements.feedback.classList.add('is-warning');
      elements.feedback.textContent =
        'Ubica las 9 piezas en el tablero antes de comprobar (llevas ' + placedCount + ' de 9).';
      return;
    }

    state.checked = true;
    let correctCount = 0;

    elements.cells.forEach(function (cell) {
      const row = cell.getAttribute('data-row');
      const col = cell.getAttribute('data-col');
      const piece = getPieceById(state.board[cellKey(row, col)]);
      if (piece && piece.targetRow === row && piece.targetCol === col) {
        correctCount += 1;
      }
    });

    if (correctCount === PIECES.length) {
      state.solved = true;
      stopTimer();
      elements.feedback.classList.add('is-success');
      elements.feedback.innerHTML =
        '<strong>¡Rompecabezas completado con éxito! (9 / 9 piezas correctas)</strong><br>' +
        'Tiempo: <strong>' + formatTime(state.secondsElapsed) + '</strong> · ' +
        'Movimientos: <strong>' + state.moves + '</strong> · ' +
        'Pistas usadas: <strong>' + state.hintsShown + '</strong>.<br>' +
        'Has reconstruido con precisión cómo la memoria, la motivación y el pensamiento se articulan en sus componentes, en el caso práctico y en la integración cotidiana.';
    } else {
      elements.feedback.classList.add('is-partial');
      elements.feedback.textContent =
        'Tienes ' +
        correctCount +
        ' de 9 piezas en la posición correcta. Las piezas correctas aparecen en verde y las que debes reubicar en rojo: analiza con atención la fila y la columna e inténtalo de nuevo.';
    }

    renderAll();
  }

  function resetPuzzle() {
    stopTimer();
    state.trayOrder = shuffleArray(
      PIECES.map(function (p) {
        return p.id;
      })
    );
    state.board = {};
    state.selectedPieceId = null;
    state.moves = 0;
    state.secondsElapsed = 0;
    state.hintsShown = 0;
    state.checked = false;
    state.solved = false;

    clearFeedback();
    if (elements.hintBox) {
      elements.hintBox.classList.add('hidden');
      elements.hintBox.textContent = '';
    }
    renderAll();
  }

  function bindCellEvents() {
    elements.cells.forEach(function (cell) {
      const row = cell.getAttribute('data-row');
      const col = cell.getAttribute('data-col');

      cell.addEventListener('click', function () {
        if (state.solved) return;
        if (state.selectedPieceId) {
          placePieceInCell(state.selectedPieceId, row, col);
        }
      });

      cell.addEventListener('keydown', function (event) {
        if ((event.key === 'Enter' || event.key === ' ') && state.selectedPieceId) {
          event.preventDefault();
          placePieceInCell(state.selectedPieceId, row, col);
        }
      });

      cell.addEventListener('dragover', function (event) {
        if (state.solved) return;
        event.preventDefault();
        cell.classList.add('drag-over');
      });

      cell.addEventListener('dragleave', function () {
        cell.classList.remove('drag-over');
      });

      cell.addEventListener('drop', function (event) {
        event.preventDefault();
        cell.classList.remove('drag-over');
        if (state.solved) return;
        const pieceId =
          (event.dataTransfer && event.dataTransfer.getData('text/plain')) ||
          state.selectedPieceId;
        if (pieceId) {
          placePieceInCell(pieceId, row, col);
        }
      });
    });

    // Permitir devolver una pieza arrastrándola al banco
    if (elements.tray) {
      elements.tray.addEventListener('dragover', function (event) {
        if (!state.solved) event.preventDefault();
      });
      elements.tray.addEventListener('drop', function (event) {
        event.preventDefault();
        if (state.solved) return;
        const pieceId =
          (event.dataTransfer && event.dataTransfer.getData('text/plain')) ||
          state.selectedPieceId;
        if (pieceId) {
          returnPieceToTray(pieceId);
        }
      });
    }
  }

  function init() {
    elements = {
      app: document.getElementById('puzzle-app'),
      tray: document.getElementById('puzzle-tray'),
      cells: document.querySelectorAll('.puzzle-cell'),
      placedCount: document.getElementById('puzzle-placed-count'),
      movesCount: document.getElementById('puzzle-moves-count'),
      timer: document.getElementById('puzzle-timer'),
      hintBox: document.getElementById('puzzle-hint-box'),
      feedback: document.getElementById('puzzle-feedback'),
      btnHint: document.getElementById('btn-puzzle-hint'),
      btnReset: document.getElementById('btn-puzzle-reset'),
      btnCheck: document.getElementById('btn-puzzle-check')
    };

    if (!elements.app || !elements.tray || elements.cells.length === 0) return;

    bindCellEvents();

    if (elements.btnHint) elements.btnHint.addEventListener('click', showHint);
    if (elements.btnReset) elements.btnReset.addEventListener('click', resetPuzzle);
    if (elements.btnCheck) elements.btnCheck.addEventListener('click', checkPuzzle);

    resetPuzzle();
  }

  return {
    init: init,
    getState: function () {
      return Object.assign({}, state);
    }
  };
})();
