/* Camila Rocha · Nutrição Clínica e Esportiva — Interações & GA4 */
(function () {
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

  // Track WhatsApp clicks
  document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
    link.addEventListener('click', function () {
      trackLead('whatsapp_click', link.textContent.trim());
    });
  });

  // Contact form handling with instant confirmation card + WhatsApp shortcut
  var contactForm = document.getElementById('contact-form');
  var confirmation = document.getElementById('form-confirmation');
  var summaryBox = document.getElementById('confirmation-summary');
  var waConfirmBtn = document.getElementById('wa-confirm-btn');
  var resetBtn = document.getElementById('reset-form-btn');

  if (contactForm && confirmation) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var data = new FormData(contactForm);
      var nome = (data.get('nome') || '').toString().trim();
      var telefone = (data.get('telefone') || '').toString().trim();
      var objetivo = (data.get('objetivo') || '').toString().trim();
      var modalidade = (data.get('modalidade') || '').toString().trim();
      var mensagem = (data.get('mensagem') || '').toString().trim();

      var parts = ['Olá, Camila! Gostaria de marcar uma consulta de nutrição.'];
      if (nome) parts.push('Nome: ' + nome);
      if (telefone) parts.push('Telefone: ' + telefone);
      if (objetivo) parts.push('Objetivo: ' + objetivo);
      if (modalidade) parts.push('Modalidade: ' + modalidade);
      if (mensagem) parts.push('Rotina / observações: ' + mensagem);

      var waUrl = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(parts.join('\n'));

      if (summaryBox) {
        summaryBox.textContent = '';
        var rows = [
          ['Nome', nome || 'Não informado'],
          ['Telefone / WhatsApp', telefone || 'Não informado'],
          ['Acompanhamento', objetivo || 'Consulta inicial'],
          ['Modalidade', modalidade || 'A definir']
        ];
        if (mensagem) rows.push(['Mensagem', mensagem]);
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
        waConfirmBtn.setAttribute('href', waUrl);
      }

      contactForm.style.display = 'none';
      confirmation.classList.add('visible');
      trackLead('contact_form', objetivo || 'Consulta nutricional');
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
