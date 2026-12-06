window.dataLayer = window.dataLayer || [];
function gtag() {
  window.dataLayer.push(arguments);
}
gtag('js', new Date());
gtag('config', 'G-DEMO000000');

(function () {
  var WA_NUMBER = '5589994756236';
  var STUDIO_ADDRESS = 'Alameda Campinas, 802 · Conj. 11 · Jardim Paulista, São Paulo - SP (endereço ilustrativo)';

  var PROFESSIONALS = {
    larissa: {
      slug: 'larissa',
      name: 'Larissa Nogueira',
      specialty: 'Arquitetura Residencial',
      cau: 'CAU/SP A00000-0 · ilustrativo',
      days: [1, 2, 3, 4, 5],
      shifts: 'Seg a Sex · 09h às 18h',
      satOnlyMorning: false
    },
    tiago: {
      slug: 'tiago',
      name: 'Tiago Ferraz',
      specialty: 'Arquitetura Comercial e Obra',
      cau: 'CAU/SP A00000-0 · ilustrativo',
      days: [1, 3, 5, 6],
      shifts: 'Seg, Qua e Sex (09h–18h) · Sáb (09h–12h)',
      satOnlyMorning: true
    },
    marina: {
      slug: 'marina',
      name: 'Marina Sales',
      specialty: 'Interiores e Marcenaria',
      cau: 'CAU/SP A00000-0 · ilustrativo',
      days: [2, 4, 5, 6],
      shifts: 'Ter, Qui e Sex (09h–18h) · Sáb (09h–12h)',
      satOnlyMorning: true
    },
    rafael: {
      slug: 'rafael',
      name: 'Rafael Pires',
      specialty: 'Projetos Executivos e Compatibilização',
      cau: 'CAU/SP A00000-0 · ilustrativo',
      days: [1, 2, 3, 4, 5],
      shifts: 'Seg a Sex · 09h às 18h',
      satOnlyMorning: false
    }
  };

  var SPECIALTY_TO_PROF = {
    'Arquitetura Residencial': 'larissa',
    'Arquitetura Comercial e Obra': 'tiago',
    'Interiores e Marcenaria': 'marina',
    'Projetos Executivos e Compatibilização': 'rafael',
    'Estudo de Viabilidade e Reforma': 'larissa',
    'Consultoria de Espaço Corporativo': 'tiago'
  };

  var ALL_SLOTS = ['09:00', '10:30', '11:30', '14:00', '15:30', '17:00'];
  var WEEKDAYS_SHORT = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'];
  var MONTHS_SHORT = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

  function trackEvent(name, params) {
    window.dataLayer.push(Object.assign({ event: name }, params || {}));
  }

  var toggle = document.querySelector('.nav-toggle');
  var nav = document.querySelector('.site-nav');

  function closeMenu() {
    if (!toggle || !nav) return;
    nav.classList.remove('is-open');
    toggle.setAttribute('aria-expanded', 'false');
  }

  if (toggle && nav) {
    toggle.addEventListener('click', function () {
      var expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('is-open', !expanded);
    });

    nav.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') closeMenu();
    });
  }

  document.querySelectorAll('a[href*="wa.me"]').forEach(function (el) {
    el.addEventListener('click', function () {
      trackEvent('whatsapp_click', {
        source: el.classList.contains('wa') ? 'floating_button' : 'inline_cta'
      });
    });
  });

  var bookingForm = document.getElementById('booking-form');
  if (!bookingForm) return;

  var specialtySelect = document.getElementById('bk-specialty');
  var profSelect = document.getElementById('bk-prof');
  var scheduleInfo = document.getElementById('bk-prof-schedule');
  var dayChipsEl = document.getElementById('bk-day-chips');
  var dateInput = document.getElementById('bk-date');
  var slotGridEl = document.getElementById('bk-slots');
  var errorBox = document.getElementById('bk-error');
  var receiptCard = document.getElementById('bk-receipt');

  var state = {
    selectedDate: '',
    selectedTime: ''
  };

  function formatISO(date) {
    var y = date.getFullYear();
    var m = String(date.getMonth() + 1).padStart(2, '0');
    var d = String(date.getDate()).padStart(2, '0');
    return y + '-' + m + '-' + d;
  }

  function formatDisplayDate(iso) {
    var parts = iso.split('-');
    var dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return WEEKDAYS_SHORT[dt.getDay()] + ', ' + parts[2] + '/' + parts[1] + '/' + parts[0];
  }

  function getNextBusinessDays(count) {
    var list = [];
    var cursor = new Date();
    cursor.setHours(12, 0, 0, 0);
    while (list.length < count) {
      cursor.setDate(cursor.getDate() + 1);
      if (cursor.getDay() !== 0) {
        list.push(new Date(cursor.getTime()));
      }
    }
    return list;
  }

  var businessDays = getNextBusinessDays(10);

  function isSlotOccupied(profSlug, isoDate, slot) {
    var seedStr = 'arq|' + profSlug + '|' + isoDate + '|' + slot;
    var hash = 0;
    for (var i = 0; i < seedStr.length; i++) {
      hash = (hash * 29 + seedStr.charCodeAt(i)) % 983;
    }
    return hash % 5 === 0;
  }

  function isDateAllowedForProf(prof, iso) {
    var parts = iso.split('-');
    var dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return prof.days.indexOf(dt.getDay()) !== -1;
  }

  function updateProfInfo() {
    var prof = PROFESSIONALS[profSelect.value];
    if (!prof) return;
    scheduleInfo.innerHTML = '<strong>' + prof.name + '</strong> · ' + prof.cau + '<br>Reuniões: ' + prof.shifts;
  }

  function renderDayChips() {
    var prof = PROFESSIONALS[profSelect.value];
    dayChipsEl.innerHTML = '';
    var firstAvailable = '';

    businessDays.forEach(function (dt) {
      var iso = formatISO(dt);
      var allowed = isDateAllowedForProf(prof, iso);
      if (allowed && !firstAvailable) firstAvailable = iso;

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'day-chip';
      btn.disabled = !allowed;
      btn.dataset.date = iso;
      btn.innerHTML = '<strong>' + WEEKDAYS_SHORT[dt.getDay()] + ' ' + String(dt.getDate()).padStart(2, '0') + '/' + MONTHS_SHORT[dt.getMonth()] + '</strong><span>' + (allowed ? 'Disponível' : 'Sem agenda') + '</span>';

      btn.addEventListener('click', function () {
        state.selectedDate = iso;
        dateInput.value = iso;
        state.selectedTime = '';
        syncDayChipSelection();
        renderSlots();
      });

      dayChipsEl.appendChild(btn);
    });

    if (!state.selectedDate || !isDateAllowedForProf(prof, state.selectedDate)) {
      state.selectedDate = firstAvailable;
      dateInput.value = firstAvailable;
      state.selectedTime = '';
    }

    if (businessDays.length) {
      dateInput.min = formatISO(businessDays[0]);
    }

    syncDayChipSelection();
  }

  function syncDayChipSelection() {
    dayChipsEl.querySelectorAll('.day-chip').forEach(function (chip) {
      chip.classList.toggle('is-selected', chip.dataset.date === state.selectedDate);
    });
  }

  function renderSlots() {
    var prof = PROFESSIONALS[profSelect.value];
    slotGridEl.innerHTML = '';

    if (!state.selectedDate || !isDateAllowedForProf(prof, state.selectedDate)) {
      slotGridEl.innerHTML = '<p style="grid-column:1/-1;color:var(--muted);font-size:.92rem;">Este arquiteto não possui horários para reuniões neste dia. Escolha uma data disponível acima.</p>';
      state.selectedTime = '';
      return;
    }

    var parts = state.selectedDate.split('-');
    var dt = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    var isSaturday = dt.getDay() === 6;

    ALL_SLOTS.forEach(function (slot) {
      var afternoonOnSat = isSaturday && Number(slot.split(':')[0]) >= 12;
      var occupied = afternoonOnSat || isSlotOccupied(prof.slug, state.selectedDate, slot);

      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'slot-btn';
      btn.textContent = slot;
      btn.disabled = occupied;
      if (state.selectedTime === slot && !occupied) {
        btn.classList.add('is-selected');
      }

      btn.addEventListener('click', function () {
        state.selectedTime = slot;
        slotGridEl.querySelectorAll('.slot-btn').forEach(function (b) {
          b.classList.toggle('is-selected', b.textContent === slot);
        });
        errorBox.classList.remove('is-visible');
      });

      slotGridEl.appendChild(btn);
    });
  }

  var params = new URLSearchParams(window.location.search);
  var urlProf = params.get('prof');
  if (urlProf && PROFESSIONALS[urlProf]) {
    profSelect.value = urlProf;
    specialtySelect.value = PROFESSIONALS[urlProf].specialty;
  }

  specialtySelect.addEventListener('change', function () {
    var mappedProf = SPECIALTY_TO_PROF[specialtySelect.value];
    if (mappedProf && PROFESSIONALS[mappedProf]) {
      profSelect.value = mappedProf;
      state.selectedTime = '';
      updateProfInfo();
      renderDayChips();
      renderSlots();
    }
  });

  profSelect.addEventListener('change', function () {
    var prof = PROFESSIONALS[profSelect.value];
    if (prof) {
      specialtySelect.value = prof.specialty;
      trackEvent('profissional_select', { professional: prof.name });
    }
    state.selectedTime = '';
    updateProfInfo();
    renderDayChips();
    renderSlots();
  });

  dateInput.addEventListener('change', function () {
    if (!dateInput.value) return;
    state.selectedDate = dateInput.value;
    state.selectedTime = '';
    syncDayChipSelection();
    renderSlots();
  });

  updateProfInfo();
  renderDayChips();
  renderSlots();

  bookingForm.addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('bk-name').value.trim();
    var phone = document.getElementById('bk-phone').value.trim();
    var property = document.getElementById('bk-property').value.trim();
    var mode = document.getElementById('bk-mode').value;
    var details = document.getElementById('bk-details').value.trim();
    var prof = PROFESSIONALS[profSelect.value];

    if (!state.selectedDate || !isDateAllowedForProf(prof, state.selectedDate)) {
      errorBox.textContent = 'Selecione um dia disponível na agenda de ' + prof.name + '.';
      errorBox.classList.add('is-visible');
      return;
    }

    if (!state.selectedTime) {
      errorBox.textContent = 'Escolha um dos horários disponíveis para a reunião inicial.';
      errorBox.classList.add('is-visible');
      return;
    }

    if (!name || !phone || !property) {
      errorBox.textContent = 'Preencha seu nome, WhatsApp e o tipo de imóvel / metragem aproximada.';
      errorBox.classList.add('is-visible');
      return;
    }

    errorBox.classList.remove('is-visible');

    var protocol = '#ADP-SL-' + String(Math.floor(100000 + Math.random() * 899999));
    var dateDisplay = formatDisplayDate(state.selectedDate);

    document.getElementById('rc-protocol').textContent = protocol;
    document.getElementById('rc-prof').textContent = prof.name;
    document.getElementById('rc-specialty').textContent = specialtySelect.value;
    document.getElementById('rc-datetime').textContent = dateDisplay + ' às ' + state.selectedTime;
    document.getElementById('rc-client').textContent = name + ' · ' + mode;
    document.getElementById('rc-property').textContent = property;
    document.getElementById('rc-phone').textContent = phone;
    document.getElementById('rc-notes').textContent = details || 'Sem detalhes adicionais informados';
    document.getElementById('rc-address').textContent = mode.indexOf('Vídeo') !== -1 ? 'Reunião por videoconferência (link enviado após confirmação)' : STUDIO_ADDRESS;

    var waMessage =
      'Olá! Gostaria de confirmar minha reunião inicial no Studio Linha Arquitetos:\n' +
      'Protocolo: ' + protocol + '\n' +
      'Escopo: ' + specialtySelect.value + '\n' +
      'Arquiteto(a): ' + prof.name + '\n' +
      'Data e horário: ' + dateDisplay + ' às ' + state.selectedTime + '\n' +
      'Modalidade: ' + mode + '\n' +
      'Cliente: ' + name + '\n' +
      'Imóvel / metragem: ' + property + '\n' +
      'WhatsApp: ' + phone +
      (details ? '\nDetalhes: ' + details : '');

    var waBtn = document.getElementById('rc-wa-btn');
    waBtn.href = 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(waMessage);

    receiptCard.classList.add('is-visible');
    bookingForm.style.display = 'none';
    receiptCard.scrollIntoView({ behavior: 'smooth', block: 'start' });

    trackEvent('agendamento_submit', {
      protocol: protocol,
      specialty: specialtySelect.value,
      professional: prof.name,
      date: state.selectedDate,
      time: state.selectedTime
    });
  });

  var resetBtn = document.getElementById('rc-edit-btn');
  if (resetBtn) {
    resetBtn.addEventListener('click', function () {
      receiptCard.classList.remove('is-visible');
      bookingForm.style.display = '';
    });
  }
})();
