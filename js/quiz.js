/**
 * js/quiz.js
 * Motor interactivo y con estado para la Actividad: Trivia Psicológica.
 * Garantiza evaluación programática real, bloqueo tras validar y reinicio completo.
 */
window.UnadApp = window.UnadApp || {};

window.UnadApp.quiz = (function () {
  const OPTION_LETTERS = ['A', 'B', 'C', 'D'];

  // Estado centralizado del cuestionario
  const state = {
    screen: 'start',          // 'start' | 'question' | 'result'
    currentQuestionIndex: 0,
    selectedOptionIndex: null,
    score: 0,
    isValidated: false,
    userAnswers: []
  };

  let elements = {};

  function getQuestions() {
    return window.UnadApp.data.quizQuestions;
  }

  function cacheElements() {
    elements = {
      startScreen: document.getElementById('quiz-start-screen'),
      questionScreen: document.getElementById('quiz-question-screen'),
      resultScreen: document.getElementById('quiz-result-screen'),

      btnStart: document.getElementById('btn-start-quiz'),
      btnCheck: document.getElementById('btn-check-answer'),
      btnNext: document.getElementById('btn-next-question'),
      btnRestart: document.getElementById('btn-restart-quiz'),

      progressText: document.getElementById('quiz-progress-text'),
      scoreBadge: document.getElementById('quiz-score-badge'),
      progressTrack: document.getElementById('quiz-progress-track'),
      progressFill: document.getElementById('quiz-progress-fill'),

      topicTag: document.getElementById('quiz-topic-tag'),
      questionText: document.getElementById('quiz-question-text'),
      optionsContainer: document.getElementById('quiz-options'),
      warningBox: document.getElementById('quiz-warning'),
      feedbackBox: document.getElementById('quiz-feedback'),
      feedbackTitle: document.getElementById('quiz-feedback-title'),
      feedbackDetail: document.getElementById('quiz-feedback-detail'),

      resultPercentage: document.getElementById('result-percentage'),
      resultPercentStat: document.getElementById('result-percent-stat'),
      resultMessage: document.getElementById('result-message'),
      resultScore: document.getElementById('result-score'),
      resultCorrect: document.getElementById('result-correct'),
      resultIncorrect: document.getElementById('result-incorrect')
    };
  }

  function showScreen(screenName) {
    state.screen = screenName;
    elements.startScreen.classList.toggle('hidden', screenName !== 'start');
    elements.questionScreen.classList.toggle('hidden', screenName !== 'question');
    elements.resultScreen.classList.toggle('hidden', screenName !== 'result');
  }

  function updateProgressUI() {
    const total = getQuestions().length;
    const currentNumber = state.currentQuestionIndex + 1;
    const completedCount = state.isValidated ? currentNumber : state.currentQuestionIndex;
    const percent = Math.round((completedCount / total) * 100);

    elements.progressText.textContent = 'Pregunta ' + currentNumber + ' de ' + total;
    elements.scoreBadge.textContent = 'Puntaje: ' + state.score + ' / ' + total;
    elements.progressFill.style.width = percent + '%';
    elements.progressTrack.setAttribute('aria-valuenow', String(percent));
  }

  function selectOption(optionIndex) {
    if (state.isValidated) return;

    state.selectedOptionIndex = optionIndex;
    elements.warningBox.classList.add('hidden');

    const optionButtons = elements.optionsContainer.querySelectorAll('.quiz-option-btn');
    optionButtons.forEach(function (btn, idx) {
      const isSelected = idx === optionIndex;
      btn.classList.toggle('selected', isSelected);
      btn.setAttribute('aria-checked', String(isSelected));
    });
  }

  function renderQuestion() {
    const questions = getQuestions();
    const current = questions[state.currentQuestionIndex];
    if (!current) return;

    state.selectedOptionIndex = null;
    state.isValidated = false;

    elements.topicTag.textContent = current.topic;
    elements.questionText.textContent = current.question;
    elements.warningBox.classList.add('hidden');
    elements.feedbackBox.classList.add('hidden');
    elements.feedbackBox.classList.remove('feedback-correct', 'feedback-incorrect');

    elements.btnCheck.classList.remove('hidden');
    elements.btnNext.classList.add('hidden');
    elements.btnNext.textContent =
      state.currentQuestionIndex === questions.length - 1
        ? 'Ver resultados'
        : 'Siguiente pregunta';

    // Renderizar alternativas limpias sin revelar ni preseleccionar ninguna respuesta
    elements.optionsContainer.innerHTML = '';
    current.options.forEach(function (optionText, index) {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'quiz-option-btn';
      button.setAttribute('role', 'radio');
      button.setAttribute('aria-checked', 'false');
      button.dataset.index = String(index);

      const letter = document.createElement('span');
      letter.className = 'option-letter';
      letter.textContent = OPTION_LETTERS[index];

      const label = document.createElement('span');
      label.className = 'option-text';
      label.textContent = optionText;

      button.appendChild(letter);
      button.appendChild(label);

      button.addEventListener('click', function () {
        selectOption(index);
      });

      elements.optionsContainer.appendChild(button);
    });

    updateProgressUI();
  }

  function validateAnswer() {
    if (state.isValidated) return;

    // Validación obligatoria si no se ha seleccionado ninguna alternativa
    if (state.selectedOptionIndex === null) {
      elements.warningBox.textContent = 'Selecciona una respuesta antes de continuar';
      elements.warningBox.classList.remove('hidden');
      return;
    }

    const current = getQuestions()[state.currentQuestionIndex];
    const isCorrect = state.selectedOptionIndex === current.correctIndex;

    state.isValidated = true;
    state.userAnswers.push({
      questionId: current.id,
      selectedIndex: state.selectedOptionIndex,
      correctIndex: current.correctIndex,
      isCorrect: isCorrect
    });

    if (isCorrect) {
      state.score += 1;
    }

    // Bloquear selección y marcar visualmente el resultado tras comprobar
    const optionButtons = elements.optionsContainer.querySelectorAll('.quiz-option-btn');
    optionButtons.forEach(function (btn, idx) {
      btn.disabled = true;
      btn.classList.remove('selected');
      if (idx === current.correctIndex) {
        btn.classList.add('correct');
      } else if (idx === state.selectedOptionIndex && !isCorrect) {
        btn.classList.add('incorrect');
      }
    });

    // Mostrar retroalimentación específica
    elements.warningBox.classList.add('hidden');
    elements.feedbackBox.classList.remove('hidden', 'feedback-correct', 'feedback-incorrect');

    if (isCorrect) {
      elements.feedbackBox.classList.add('feedback-correct');
      elements.feedbackTitle.textContent = '¡Correcto! Excelente respuesta.';
      elements.feedbackDetail.textContent = current.explanation;
    } else {
      const correctLetter = OPTION_LETTERS[current.correctIndex];
      const correctOptionText = current.options[current.correctIndex];
      elements.feedbackBox.classList.add('feedback-incorrect');
      elements.feedbackTitle.textContent = 'Respuesta incorrecta.';
      elements.feedbackDetail.textContent =
        'La respuesta correcta era ' +
        correctLetter +
        ') ' +
        correctOptionText +
        ' ' +
        current.explanation;
    }

    elements.btnCheck.classList.add('hidden');
    elements.btnNext.classList.remove('hidden');
    updateProgressUI();
  }

  function getResultMessage(score) {
    if (score === 5) {
      return '¡Excelente! Demuestras un gran dominio de los procesos psicológicos';
    }
    if (score === 4) {
      return '¡Muy buen trabajo! Tienes una comprensión sólida';
    }
    if (score === 3) {
      return 'Buen esfuerzo. Puedes reforzar algunos conceptos';
    }
    return 'Continúa practicando. Cada desafío es una oportunidad para aprender';
  }

  function renderResults() {
    const total = getQuestions().length;
    const correctCount = state.score;
    const incorrectCount = total - correctCount;
    const percentage = Math.round((correctCount / total) * 100);

    elements.resultScore.textContent = correctCount + ' / ' + total;
    elements.resultPercentage.textContent = percentage + '%';
    elements.resultPercentStat.textContent = percentage + '%';
    elements.resultCorrect.textContent = String(correctCount);
    elements.resultIncorrect.textContent = String(incorrectCount);
    elements.resultMessage.textContent = getResultMessage(correctCount);

    showScreen('result');
  }

  function goToNextQuestion() {
    if (!state.isValidated) return;

    const total = getQuestions().length;
    if (state.currentQuestionIndex < total - 1) {
      state.currentQuestionIndex += 1;
      renderQuestion();
    } else {
      renderResults();
    }
  }

  function startQuiz() {
    state.currentQuestionIndex = 0;
    state.selectedOptionIndex = null;
    state.score = 0;
    state.isValidated = false;
    state.userAnswers = [];

    showScreen('question');
    renderQuestion();
  }

  function resetQuiz() {
    state.currentQuestionIndex = 0;
    state.selectedOptionIndex = null;
    state.score = 0;
    state.isValidated = false;
    state.userAnswers = [];

    elements.progressFill.style.width = '0%';
    elements.progressTrack.setAttribute('aria-valuenow', '0');
    elements.warningBox.classList.add('hidden');
    elements.feedbackBox.classList.add('hidden');

    showScreen('start');
  }

  function init() {
    cacheElements();
    if (!elements.startScreen || !elements.btnStart) return;

    elements.btnStart.addEventListener('click', startQuiz);
    elements.btnCheck.addEventListener('click', validateAnswer);
    elements.btnNext.addEventListener('click', goToNextQuestion);
    elements.btnRestart.addEventListener('click', resetQuiz);

    showScreen('start');
  }

  return {
    init: init,
    getState: function () {
      return Object.assign({}, state);
    }
  };
})();
