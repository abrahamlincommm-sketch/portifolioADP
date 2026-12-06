/* Bruno Alves · Fisioterapia Ortopédica e Esportiva — Seletor de Objetivos, Form WhatsApp & GA4 */
(function () {
  'use strict';

  var WA_NUMBER = '5589994756236';

  function trackLead(method, detail) {
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'generate_lead', {
        method: method,
        detail: detail || '',
        page_title: document.title
      });
    }
  }

  // Mobile Menu Toggle
  var toggle = document.querySelector('.menu-toggle');
  var nav = document.getElementById('nav-menu');

  function setMenuOpen(isOpen) {
    if (!toggle || !nav) return;
    nav.classList.toggle('open', isOpen);
    toggle.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
    toggle.setAttribute('aria-label', isOpen ? 'Fechar menu' : 'Abrir menu');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!expanded);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        setMenuOpen(false);
      }
    });

    document.addEventListener('click', function (e) {
      if (nav.classList.contains('open') && !nav.contains(e.target) && !toggle.contains(e.target)) {
        setMenuOpen(false);
      }
    });
  }

  // Track direct WhatsApp links
  document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
    link.addEventListener('click', function () {
      trackLead('whatsapp_click', link.textContent.trim());
    });
  });

  // Interactive Goal Selector (01 Voltar ao esporte, 02 Vencer dor nas costas, 03 Pós-cirúrgica)
  var goalTabs = document.querySelectorAll('[data-goal-tab]');
  var goalPanels = document.querySelectorAll('[data-goal-panel]');

  if (goalTabs.length && goalPanels.length) {
    goalTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var target = tab.getAttribute('data-goal-tab');
        goalTabs.forEach(function (t) {
          var isSelected = t === tab;
          t.classList.toggle('active', isSelected);
          t.setAttribute('aria-selected', isSelected ? 'true' : 'false');
        });
        goalPanels.forEach(function (panel) {
          panel.classList.toggle('active', panel.getAttribute('data-goal-panel') === target);
        });
      });
    });
  }

  // Contact / Booking Form (A6: opens WhatsApp + shows confirmation card)
  var contactForm = document.getElementById('contact-form');
  var confirmation = document.getElementById('form-confirmation');
  var summaryBox = document.getElementById('confirmation-summary');
  var waConfirmBtn = document.getElementById('wa-confirm-btn');
  var resetBtn = document.getElementById('reset-form-btn');
  var errorBox = document.getElementById('form-error');

  if (contactForm && confirmation) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(contactForm);
      var nome = (data.get('nome') || '').toString().trim();
      var telefone = (data.get('telefone') || '').toString().trim();
      var objetivo = (data.get('objetivo') || '').toString().trim();
      var modalidade = (data.get('modalidade') || '').toString().trim();
      var mensagem = (data.get('mensagem') || '').toString().trim();

      if (!nome || !telefone) {
        if (errorBox) {
          errorBox.textContent = 'Preencha seu nome e WhatsApp para montar a mensagem de avaliação.';
          errorBox.hidden = false;
        }
        return;
      }

      if (errorBox) {
        errorBox.hidden = true;
        errorBox.textContent = '';
      }

      var parts = ['Olá, Bruno Alves! Gostaria de agendar uma avaliação fisioterapêutica.'];
      parts.push('Nome: ' + nome);
      parts.push('WhatsApp: ' + telefone);
      if (objetivo) parts.push('Objetivo / Queixa: ' + objetivo);
      if (modalidade) parts.push('Formato: ' + modalidade);
      if (mensagem) parts.push('Detalhes: ' + mensagem);

      var u = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(parts.join('\n'));

      if (summaryBox) {
        summaryBox.textContent = '';
        var rows = [
          ['Nome', nome],
          ['WhatsApp', telefone],
          ['Objetivo', objetivo || 'Avaliação funcional'],
          ['Formato', modalidade || 'Consultório']
        ];
        if (mensagem) rows.push(['Detalhes', mensagem]);
        rows.forEach(function (row) {
          var p = document.createElement('p');
          var strong = document.createElement('strong');
          strong.textContent = row[0] + ': ';
          p.appendChild(strong);
          p.appendChild(document.createTextNode(row[1]));
          summaryBox.appendChild(p);
        });
      }

      if (waConfirmBtn) {
        waConfirmBtn.setAttribute('href', u);
      }

      contactForm.style.display = 'none';
      confirmation.classList.add('visible');
      trackLead('contact_form', objetivo || 'Avaliação fisioterapêutica');
      window.open(u, '_blank', 'noopener') || (location.href = u);
    });
  }

  if (resetBtn && contactForm && confirmation) {
    resetBtn.addEventListener('click', function () {
      contactForm.reset();
      confirmation.classList.remove('visible');
      contactForm.style.display = '';
    });
  }
})();
