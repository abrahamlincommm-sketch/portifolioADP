/* Dr. André Lima · Odontologia & Ortodontia — Interações, Antes/Depois & GA4 */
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

  // Track all direct WhatsApp links
  document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
    link.addEventListener('click', function () {
      trackLead('whatsapp_click', link.textContent.trim());
    });
  });

  // Interactive Before / After Comparison Cards
  document.querySelectorAll('[data-ba-card]').forEach(function (card) {
    var stage = card.querySelector('.ba-stage');
    var range = card.querySelector('.ba-range');
    var btns = card.querySelectorAll('.ba-btn');

    function setPos(val) {
      var clamped = Math.max(0, Math.min(100, Number(val)));
      if (stage) stage.style.setProperty('--pos', clamped + '%');
      if (range) range.value = String(clamped);
      btns.forEach(function (btn) {
        var target = Number(btn.getAttribute('data-pos'));
        btn.classList.toggle('active', target === clamped);
      });
    }

    if (range) {
      range.addEventListener('input', function () {
        setPos(range.value);
      });
    }

    btns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        setPos(btn.getAttribute('data-pos'));
      });
    });

    setPos(50);
  });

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
      var tratamento = (data.get('tratamento') || '').toString().trim();
      var periodo = (data.get('periodo') || '').toString().trim();
      var mensagem = (data.get('mensagem') || '').toString().trim();

      if (!nome || !telefone) {
        if (errorBox) {
          errorBox.textContent = 'Preencha seu nome e WhatsApp para montar a mensagem de agendamento.';
          errorBox.hidden = false;
        }
        return;
      }

      if (errorBox) {
        errorBox.hidden = true;
        errorBox.textContent = '';
      }

      var parts = ['Olá, Dr. André Lima! Gostaria de agendar uma avaliação odontológica.'];
      parts.push('Nome: ' + nome);
      parts.push('WhatsApp: ' + telefone);
      if (tratamento) parts.push('Tratamento de interesse: ' + tratamento);
      if (periodo) parts.push('Preferência de horário: ' + periodo);
      if (mensagem) parts.push('Observações: ' + mensagem);

      var u = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(parts.join('\n'));

      if (summaryBox) {
        summaryBox.textContent = '';
        var rows = [
          ['Nome', nome],
          ['WhatsApp', telefone],
          ['Tratamento', tratamento || 'Avaliação inicial'],
          ['Horário preferido', periodo || 'A combinar']
        ];
        if (mensagem) rows.push(['Observações', mensagem]);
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
      trackLead('contact_form', tratamento || 'Avaliação odontológica');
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
