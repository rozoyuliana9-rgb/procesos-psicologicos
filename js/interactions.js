/**
 * js/interactions.js
 * Modal de explicación completa de procesos, diagrama interactivo de integración y flujo del caso práctico.
 */
window.UnadApp = window.UnadApp || {};

window.UnadApp.interactions = (function () {
  function initProcessModal() {
    const modal = document.getElementById('process-modal');
    const modalCategory = document.getElementById('modal-category');
    const modalTitle = document.getElementById('modal-title');
    const modalBody = document.getElementById('modal-body');
    const btnCloseTop = document.getElementById('btn-close-modal');
    const btnCloseFooter = document.getElementById('btn-close-modal-footer');
    const openButtons = document.querySelectorAll('.open-process-modal');

    if (!modal || !modalCategory || !modalTitle || !modalBody) return;

    let lastFocusedElement = null;

    function openModal(processKey) {
      const info = window.UnadApp.data.processes[processKey];
      if (!info) return;

      lastFocusedElement = document.activeElement;
      modalCategory.textContent = info.category;
      modalCategory.className = 'category-badge ' + info.badgeClass;
      modalTitle.textContent = info.title;

      modalBody.innerHTML = '';
      info.sections.forEach(function (sec) {
        const block = document.createElement('div');
        block.className = 'modal-section-item';

        const heading = document.createElement('h4');
        heading.textContent = sec.heading;

        const para = document.createElement('p');
        para.textContent = sec.body;

        block.appendChild(heading);
        block.appendChild(para);
        modalBody.appendChild(block);
      });

      modal.classList.remove('hidden');
      document.body.style.overflow = 'hidden';
      if (btnCloseTop) btnCloseTop.focus();
    }

    function closeModal() {
      modal.classList.add('hidden');
      document.body.style.overflow = '';
      if (lastFocusedElement && typeof lastFocusedElement.focus === 'function') {
        lastFocusedElement.focus();
      }
    }

    openButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        const key = btn.getAttribute('data-process');
        openModal(key);
      });
    });

    if (btnCloseTop) btnCloseTop.addEventListener('click', closeModal);
    if (btnCloseFooter) btnCloseFooter.addEventListener('click', closeModal);

    modal.addEventListener('click', function (event) {
      if (event.target === modal) {
        closeModal();
      }
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && !modal.classList.contains('hidden')) {
        closeModal();
      }
    });
  }

  function initIntegrationDiagram() {
    const nodes = document.querySelectorAll('.diagram-node');
    const tabs = document.querySelectorAll('.diagram-tab');
    const edges = document.querySelectorAll('.diagram-edge');
    const badgeEl = document.getElementById('integration-detail-badge');
    const titleEl = document.getElementById('integration-detail-title');
    const textEl = document.getElementById('integration-detail-text');
    const connectionsEl = document.getElementById('integration-detail-connections');

    if (!badgeEl || !titleEl || !textEl || !connectionsEl) return;

    function selectNode(nodeKey) {
      const nodeData = window.UnadApp.data.integrationNodes[nodeKey];
      if (!nodeData) return;

      // Actualizar nodos del SVG
      nodes.forEach(function (node) {
        node.classList.toggle('active', node.getAttribute('data-node') === nodeKey);
      });

      // Actualizar botones de pestaña
      tabs.forEach(function (tab) {
        const isActive = tab.getAttribute('data-node') === nodeKey;
        tab.classList.toggle('active', isActive);
        tab.setAttribute('aria-selected', String(isActive));
      });

      // Resaltar conexiones bidireccionales asociadas
      edges.forEach(function (edge) {
        const isHighlighted = nodeData.edges.indexOf(edge.id) !== -1;
        edge.classList.toggle('highlighted', isHighlighted);
        edge.setAttribute('marker-start', isHighlighted ? 'url(#arrowActive)' : 'url(#arrowBidirectional)');
        edge.setAttribute('marker-end', isHighlighted ? 'url(#arrowActive)' : 'url(#arrowBidirectional)');
      });

      // Actualizar panel explicativo
      badgeEl.textContent = nodeData.badge;
      titleEl.textContent = nodeData.title;
      textEl.textContent = nodeData.text;

      connectionsEl.innerHTML = '';
      nodeData.connections.forEach(function (conn) {
        const item = document.createElement('div');
        item.className = 'connection-item';

        const strong = document.createElement('strong');
        strong.textContent = conn.label;

        const span = document.createElement('span');
        span.textContent = conn.desc;

        item.appendChild(strong);
        item.appendChild(span);
        connectionsEl.appendChild(item);
      });
    }

    nodes.forEach(function (node) {
      node.addEventListener('click', function () {
        selectNode(node.getAttribute('data-node'));
      });
      node.addEventListener('keydown', function (event) {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault();
          selectNode(node.getAttribute('data-node'));
        }
      });
    });

    tabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        selectNode(tab.getAttribute('data-node'));
      });
    });

    // Estado inicial
    selectNode('interdependencia');
  }

  function initCaseStudyFlowchart() {
    const flowButtons = document.querySelectorAll('.flow-node');
    const caseCards = document.querySelectorAll('.case-card');
    const feedbackEl = document.getElementById('flowchart-feedback');

    if (!feedbackEl || flowButtons.length === 0) return;

    function selectStep(stepKey) {
      const detailHtml = window.UnadApp.data.caseFlowDetails[stepKey];
      if (!detailHtml) return;

      flowButtons.forEach(function (btn) {
        btn.classList.toggle('active', btn.getAttribute('data-case-step') === stepKey);
      });

      caseCards.forEach(function (card) {
        card.classList.toggle('active-case-card', card.getAttribute('data-case-step') === stepKey);
      });

      feedbackEl.innerHTML = detailHtml;
    }

    flowButtons.forEach(function (btn) {
      btn.addEventListener('click', function () {
        selectStep(btn.getAttribute('data-case-step'));
      });
    });

    selectStep('memoria');
  }

  function init() {
    initProcessModal();
    initIntegrationDiagram();
    initCaseStudyFlowchart();
  }

  return { init: init };
})();
