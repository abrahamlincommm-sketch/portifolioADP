/* Camila Rocha · Nutrição Clínica e Esportiva — Receitas, Formulário Guiado 3 Etapas & GA4 */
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

  // Recipe Category Filters
  var filterTabs = document.querySelectorAll('[data-recipe-filter]');
  var recipeCards = document.querySelectorAll('[data-recipe-category]');

  if (filterTabs.length && recipeCards.length) {
    filterTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        var filter = tab.getAttribute('data-recipe-filter');
        filterTabs.forEach(function (btn) {
          var isActive = btn === tab;
          btn.classList.toggle('active', isActive);
          btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
        });
        recipeCards.forEach(function (card) {
          var cat = card.getAttribute('data-recipe-category');
          var show = filter === 'all' || cat === filter;
          card.classList.toggle('is-hidden', !show);
        });
      });
    });
  }

  // 3-Step Guided Plan Builder ("Montar meu plano")
  document.querySelectorAll('[data-guided-wrapper]').forEach(function (wrapper) {
    var form = wrapper.querySelector('[data-guided-form]');
    var steps = wrapper.querySelectorAll('.guided-step');
    var pills = wrapper.querySelectorAll('.step-pill');
    var errorBox = wrapper.querySelector('[data-form-error]');
    var confirmation = wrapper.querySelector('[data-form-confirmation]');
    var summaryBox = wrapper.querySelector('[data-confirmation-summary]');
    var waConfirmBtn = wrapper.querySelector('[data-wa-confirm-btn]');
    var resetBtn = wrapper.querySelector('[data-reset-form-btn]');

    if (!form || !steps.length) return;

    var currentStep = 1;

    function showStep(stepNumber) {
      currentStep = stepNumber;
      steps.forEach(function (el) {
        var n = Number(el.getAttribute('data-step'));
        el.classList.toggle('active', n === stepNumber);
      });
      pills.forEach(function (pill) {
        var n = Number(pill.getAttribute('data-step-pill'));
        pill.classList.toggle('active', n === stepNumber);
        pill.classList.toggle('done', n < stepNumber);
      });
      if (errorBox) {
        errorBox.hidden = true;
        errorBox.textContent = '';
      }
    }

    wrapper.querySelectorAll('[data-next-step]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var next = Number(btn.getAttribute('data-next-step'));
        showStep(next);
      });
    });

    wrapper.querySelectorAll('[data-prev-step]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var prev = Number(btn.getAttribute('data-prev-step'));
        showStep(prev);
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(form);
      var objetivo = (data.get('objetivo') || 'Mudar hábitos sem dieta restritiva').toString().trim();
      var rotina = (data.get('rotina') || 'Pouco tempo para cozinhar').toString().trim();
      var preferencia = (data.get('preferencia') || 'Comida do dia a dia').toString().trim();
      var modalidade = (data.get('modalidade') || 'Presencial em São Paulo').toString().trim();
      var nome = (data.get('nome') || '').toString().trim();
      var telefone = (data.get('telefone') || '').toString().trim();
      var detalhes = (data.get('detalhes') || '').toString().trim();

      if (!nome || !telefone) {
        if (errorBox) {
          errorBox.textContent = 'Preencha seu nome e WhatsApp na etapa 3 para montar seu plano.';
          errorBox.hidden = false;
        }
        return;
      }

      if (errorBox) {
        errorBox.hidden = true;
        errorBox.textContent = '';
      }

      var lines = [
        'Olá, Camila Rocha! Montei meu perfil para agendar uma consulta:',
        'Nome: ' + nome,
        'WhatsApp: ' + telefone,
        'Etapa 1 · Objetivo principal: ' + objetivo,
        'Etapa 2 · Rotina alimentar: ' + rotina,
        'Preferência / estilo: ' + preferencia,
        'Modalidade: ' + modalidade
      ];
      if (detalhes) lines.push('Observações: ' + detalhes);

      var u = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));

      if (summaryBox) {
        summaryBox.textContent = '';
        var rows = [
          ['Nome', nome],
          ['WhatsApp', telefone],
          ['Objetivo principal', objetivo],
          ['Rotina', rotina],
          ['Preferência', preferencia],
          ['Atendimento', modalidade]
        ];
        if (detalhes) rows.push(['Observações', detalhes]);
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

      form.style.display = 'none';
      if (confirmation) confirmation.classList.add('visible');
      trackLead('guided_plan_form', objetivo);
      window.open(u, '_blank', 'noopener') || (location.href = u);
    });

    if (resetBtn && confirmation) {
      resetBtn.addEventListener('click', function () {
        form.reset();
        confirmation.classList.remove('visible');
        form.style.display = '';
        showStep(1);
      });
    }

    showStep(currentStep);
  });

  // Direct 1-Step Plan Form ("Montar meu plano (envio direto)")
  var directForm = document.getElementById('direct-plan-form');
  var directError = document.getElementById('direct-form-error');
  var directConfirmation = document.getElementById('direct-confirmation');
  var directSummary = document.getElementById('direct-confirmation-summary');
  var directWaBtn = document.getElementById('direct-wa-confirm-btn');
  var directResetBtn = document.getElementById('direct-reset-btn');

  if (directForm && directConfirmation) {
    directForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(directForm);
      var nome = (data.get('nome') || '').toString().trim();
      var whatsapp = (data.get('whatsapp') || '').toString().trim();
      var objetivo = (data.get('objetivo') || '').toString().trim();
      var modalidade = (data.get('modalidade') || '').toString().trim();
      var observacoes = (data.get('observacoes') || '').toString().trim();

      if (!nome || !whatsapp) {
        if (directError) {
          directError.textContent = 'Preencha seu nome e WhatsApp para enviar seu plano.';
          directError.hidden = false;
        }
        return;
      }

      if (directError) {
        directError.hidden = true;
        directError.textContent = '';
      }

      var lines = [
        'Olá, Camila Rocha! Quero montar meu plano nutricional (envio direto):',
        'Nome: ' + nome,
        'WhatsApp: ' + whatsapp
      ];
      if (objetivo) lines.push('Objetivo / trilha de interesse: ' + objetivo);
      if (modalidade) lines.push('Modalidade: ' + modalidade);
      if (observacoes) lines.push('Observações: ' + observacoes);

      var u = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n'));

      if (directSummary) {
        directSummary.textContent = '';
        var rows = [
          ['Nome', nome],
          ['WhatsApp', whatsapp],
          ['Objetivo / trilha', objetivo || 'A definir na consulta'],
          ['Modalidade', modalidade || 'Presencial']
        ];
        if (observacoes) rows.push(['Observações', observacoes]);
        rows.forEach(function (row) {
          var p = document.createElement('p');
          var strong = document.createElement('strong');
          strong.textContent = row[0] + ': ';
          p.appendChild(strong);
          p.appendChild(document.createTextNode(row[1]));
          directSummary.appendChild(p);
        });
      }

      if (directWaBtn) {
        directWaBtn.setAttribute('href', u);
      }

      directForm.style.display = 'none';
      directConfirmation.classList.add('visible');
      trackLead('direct_plan_form', objetivo || 'Envio direto');
      window.open(u, '_blank', 'noopener') || (location.href = u);
    });
  }

  if (directResetBtn && directForm && directConfirmation) {
    directResetBtn.addEventListener('click', function () {
      directForm.reset();
      directConfirmation.classList.remove('visible');
      directForm.style.display = '';
    });
  }
})();
