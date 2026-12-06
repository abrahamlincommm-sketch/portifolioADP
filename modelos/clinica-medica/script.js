(function () {
  "use strict";

  var WA_NUMBER = "5589994756236";

  function trackLead(method, detail) {
    if (typeof window.gtag === "function") {
      window.gtag("event", "generate_lead", {
        method: method,
        detail: detail || "",
        page_title: document.title
      });
    }
  }

  function openWhatsApp(text) {
    var url = "https://wa.me/" + WA_NUMBER + "?text=" + encodeURIComponent(text);
    var opened = window.open(url, "_blank", "noopener");
    if (!opened) {
      window.location.href = url;
    }
    return url;
  }

  document.querySelectorAll('a[href*="wa.me"]').forEach(function (link) {
    link.addEventListener("click", function () {
      trackLead("whatsapp_click", link.textContent.trim());
    });
  });

  // Mobile Menu Toggle
  var menuToggle = document.querySelector(".menu-toggle");
  var navMenu = document.getElementById("nav-menu");

  function setMenuOpen(isOpen) {
    if (!menuToggle || !navMenu) return;
    navMenu.classList.toggle("is-open", isOpen);
    menuToggle.setAttribute("aria-expanded", isOpen ? "true" : "false");
    menuToggle.setAttribute("aria-label", isOpen ? "Fechar menu de navegação" : "Abrir menu de navegação");
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      setMenuOpen(menuToggle.getAttribute("aria-expanded") !== "true");
    });

    navMenu.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") setMenuOpen(false);
    });

    document.addEventListener("click", function (e) {
      if (navMenu.classList.contains("is-open") && !navMenu.contains(e.target) && !menuToggle.contains(e.target)) {
        setMenuOpen(false);
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768 && navMenu.classList.contains("is-open")) {
        setMenuOpen(false);
      }
    });
  }

  // Doctors & Specialties Registry (Unified Hours: Seg a Sex 7h-19h · Sáb 7h-13h)
  var DOCTORS = {
    "Clínica Médica": {
      name: "Dra. Helena Prado",
      reg: "CRM/SP 000.101 / RQE 00.110 (ilustrativo)",
      hours: "Seg a Sex 7h–19h · Sáb 7h–13h"
    },
    "Cardiologia": {
      name: "Dr. Marcos Teles",
      reg: "CRM/SP 000.204 / RQE 00.215 (ilustrativo)",
      hours: "Seg a Sex 7h–19h · Sáb 7h–13h"
    },
    "Dermatologia": {
      name: "Dra. Júlia Nunes",
      reg: "CRM/SP 000.318 / RQE 00.340 (ilustrativo)",
      hours: "Seg a Sex 7h–19h · Sáb 7h–13h"
    },
    "Pediatria": {
      name: "Dr. Pedro Salgado",
      reg: "CRM/SP 000.422 / RQE 00.409 (ilustrativo)",
      hours: "Seg a Sex 7h–19h · Sáb 7h–13h"
    }
  };

  var DOCTOR_TO_SPEC = {
    "Dra. Helena Prado": "Clínica Médica",
    "Dr. Marcos Teles": "Cardiologia",
    "Dra. Júlia Nunes": "Dermatologia",
    "Dr. Pedro Salgado": "Pediatria"
  };

  var specSelect = document.getElementById("bk-especialidade");
  var docSelect = document.getElementById("bk-medico");
  var docSummary = document.getElementById("bk-doctor-pill");
  var daysContainer = document.getElementById("bk-days");
  var timesContainer = document.getElementById("bk-times");
  var dayInput = document.getElementById("bk-dia-input");
  var timeInput = document.getElementById("bk-horario-input");
  var hoursNote = document.getElementById("bk-hours-note");

  function updateDoctorSummary(spec) {
    var doc = DOCTORS[spec];
    if (!doc || !docSummary) return;
    docSummary.innerHTML =
      "<span><strong>" + doc.name + "</strong> · " + spec + " · " + doc.reg + " · " + doc.hours + "</span>";
  }

  function highlightDoctorCard(doctorName) {
    document.querySelectorAll(".doctor-card").forEach(function (card) {
      card.classList.toggle("is-highlighted", card.getAttribute("data-doctor") === doctorName);
    });
  }

  function selectSpecialtyAndDoctor(spec, doctorName) {
    if (specSelect && DOCTORS[spec]) {
      specSelect.value = spec;
    }
    var targetDoc = doctorName || (DOCTORS[spec] && DOCTORS[spec].name);
    if (docSelect && targetDoc) {
      docSelect.value = targetDoc;
    }
    updateDoctorSummary(spec);
    highlightDoctorCard(targetDoc);
  }

  if (specSelect) {
    specSelect.addEventListener("change", function () {
      var spec = specSelect.value;
      selectSpecialtyAndDoctor(spec, DOCTORS[spec] ? DOCTORS[spec].name : "");
    });
  }

  if (docSelect) {
    docSelect.addEventListener("change", function () {
      var doc = docSelect.value;
      var spec = DOCTOR_TO_SPEC[doc] || "Clínica Médica";
      selectSpecialtyAndDoctor(spec, doc);
    });
  }

  // Generate next 6 operating days (Mon-Sat)
  var WEEKDAYS_SHORT = ["Dom", "Seg", "Ter", "Qua", "Qui", "Sex", "Sáb"];
  var WEEKDAY_SLOTS = ["07:00", "08:30", "10:00", "11:30", "14:00", "16:00", "18:00"];
  var SAT_SLOTS = ["07:00", "08:30", "10:00", "11:30", "12:30"];

  function renderTimeSlots(isSaturday) {
    if (!timesContainer || !timeInput) return;
    var slots = isSaturday ? SAT_SLOTS : WEEKDAY_SLOTS;
    timesContainer.innerHTML = "";
    if (hoursNote) {
      hoursNote.textContent = isSaturday ? "(Sábado: 7h às 13h)" : "(Seg a Sex: 7h às 19h)";
    }
    slots.forEach(function (slot, idx) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slot-btn" + (idx === 0 ? " is-selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", idx === 0 ? "true" : "false");
      btn.textContent = slot;
      btn.addEventListener("click", function () {
        timesContainer.querySelectorAll(".slot-btn").forEach(function (b) {
          b.classList.remove("is-selected");
          b.setAttribute("aria-checked", "false");
        });
        btn.classList.add("is-selected");
        btn.setAttribute("aria-checked", "true");
        timeInput.value = slot;
      });
      timesContainer.appendChild(btn);
    });
    timeInput.value = slots[0];
  }

  function renderDays() {
    if (!daysContainer || !dayInput) return;
    daysContainer.innerHTML = "";
    var cursor = new Date();
    var added = 0;
    var firstSat = false;

    while (added < 6) {
      cursor.setDate(cursor.getDate() + 1);
      var dow = cursor.getDay();
      if (dow === 0) continue; // Closed on Sunday
      var dd = String(cursor.getDate()).padStart(2, "0");
      var mm = String(cursor.getMonth() + 1).padStart(2, "0");
      var label = WEEKDAYS_SHORT[dow] + ", " + dd + "/" + mm;
      var isSat = dow === 6;

      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "slot-btn" + (added === 0 ? " is-selected" : "");
      btn.setAttribute("role", "radio");
      btn.setAttribute("aria-checked", added === 0 ? "true" : "false");
      btn.textContent = label;

      (function (btnEl, dayLabel, satFlag) {
        btnEl.addEventListener("click", function () {
          daysContainer.querySelectorAll(".slot-btn").forEach(function (b) {
            b.classList.remove("is-selected");
            b.setAttribute("aria-checked", "false");
          });
          btnEl.classList.add("is-selected");
          btnEl.setAttribute("aria-checked", "true");
          dayInput.value = dayLabel;
          renderTimeSlots(satFlag);
        });
      })(btn, label, isSat);

      if (added === 0) {
        dayInput.value = label;
        firstSat = isSat;
      }
      daysContainer.appendChild(btn);
      added++;
    }
    renderTimeSlots(firstSat);
  }

  renderDays();

  // Select doctor buttons from Specialties Grid
  document.querySelectorAll(".select-doctor-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var spec = btn.getAttribute("data-specialty");
      var doc = btn.getAttribute("data-doctor");
      selectSpecialtyAndDoctor(spec, doc);
      var ag = document.getElementById("agendamento");
      if (ag) {
        ag.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      var nomeField = document.getElementById("bk-nome");
      if (nomeField) {
        setTimeout(function () { nomeField.focus(); }, 350);
      }
    });
  });

  // Portal Search Bar & Quick Chips
  var SEARCH_INDEX = [
    { title: "Clínica Médica · Dra. Helena Prado", sub: "Check-up, rotina e clínica geral", tag: "Especialidade", action: "book", spec: "Clínica Médica", doc: "Dra. Helena Prado" },
    { title: "Cardiologia · Dr. Marcos Teles", sub: "Pressão arterial, risco cirúrgico, ECG e MAPA", tag: "Especialidade", action: "book", spec: "Cardiologia", doc: "Dr. Marcos Teles" },
    { title: "Dermatologia · Dra. Júlia Nunes", sub: "Pintas, dermatoscopia, pele e cabelos", tag: "Especialidade", action: "book", spec: "Dermatologia", doc: "Dra. Júlia Nunes" },
    { title: "Pediatria · Dr. Pedro Salgado", sub: "Puericultura, vacinas e acompanhamento infantil", tag: "Especialidade", action: "book", spec: "Pediatria", doc: "Dr. Pedro Salgado" },
    { title: "Coleta Laboratorial", sub: "Sangue, urina e jejum de preparo", tag: "Exame", action: "exam", tabId: "tab-coleta" },
    { title: "Eletrocardiograma (ECG) e MAPA 24h", sub: "Diagnóstico cardiológico no local", tag: "Exame", action: "exam", tabId: "tab-ecg" },
    { title: "Check-up Preventivo Integrado", sub: "Circuito matinal de exames e avaliação", tag: "Exame", action: "exam", tabId: "tab-checkup" },
    { title: "Dermatoscopia Digital", sub: "Mapeamento de pintas e couro cabeludo", tag: "Exame", action: "exam", tabId: "tab-dermato" }
  ];

  var searchInput = document.getElementById("portal-search-input");
  var searchClear = document.getElementById("portal-search-clear");
  var searchResults = document.getElementById("portal-search-results");

  function activateExamTab(tabId) {
    var tabBtn = document.getElementById(tabId);
    if (tabBtn) tabBtn.click();
    var examesEl = document.getElementById("exames");
    if (examesEl) examesEl.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function renderSearchMatches(query) {
    if (!searchResults) return;
    var q = query.trim().toLowerCase();
    if (!q) {
      searchResults.hidden = true;
      searchResults.innerHTML = "";
      if (searchClear) searchClear.hidden = true;
      return;
    }
    if (searchClear) searchClear.hidden = false;

    var matches = SEARCH_INDEX.filter(function (item) {
      return (item.title + " " + item.sub + " " + item.tag).toLowerCase().indexOf(q) !== -1;
    });

    searchResults.innerHTML = "";
    if (!matches.length) {
      var empty = document.createElement("div");
      empty.className = "search-result-btn";
      empty.innerHTML = "<div><strong>Nenhum item encontrado</strong><span>Tente buscar por Cardiologia, Pediatria, Dra. Helena ou ECG.</span></div>";
      searchResults.appendChild(empty);
      searchResults.hidden = false;
      return;
    }

    matches.slice(0, 5).forEach(function (item) {
      var btn = document.createElement("button");
      btn.type = "button";
      btn.className = "search-result-btn";
      btn.innerHTML =
        "<div><strong>" + item.title + "</strong><span>" + item.sub + "</span></div>" +
        '<span class="search-result-tag">' + item.tag + "</span>";
      btn.addEventListener("click", function () {
        searchResults.hidden = true;
        if (item.action === "book") {
          selectSpecialtyAndDoctor(item.spec, item.doc);
          var ag = document.getElementById("agendamento");
          if (ag) ag.scrollIntoView({ behavior: "smooth", block: "start" });
        } else if (item.action === "exam") {
          activateExamTab(item.tabId);
        }
      });
      searchResults.appendChild(btn);
    });
    searchResults.hidden = false;
  }

  if (searchInput) {
    searchInput.addEventListener("input", function () {
      renderSearchMatches(searchInput.value);
    });
  }

  if (searchClear && searchInput) {
    searchClear.addEventListener("click", function () {
      searchInput.value = "";
      renderSearchMatches("");
      searchInput.focus();
    });
  }

  document.querySelectorAll(".quick-chips .chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      var target = chip.getAttribute("data-target");
      if (target) {
        var el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
        return;
      }
      var spec = chip.getAttribute("data-filter");
      var doc = chip.getAttribute("data-doc");
      if (spec) {
        selectSpecialtyAndDoctor(spec, doc);
        var ag = document.getElementById("agendamento");
        if (ag) ag.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });

  // Exam Tabs
  var examTabs = document.querySelectorAll(".exam-tab");
  var examPanels = document.querySelectorAll(".exam-panel");

  examTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var panelId = tab.getAttribute("aria-controls");
      examTabs.forEach(function (t) {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      examPanels.forEach(function (p) {
        p.classList.remove("is-active");
        p.hidden = true;
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      var activePanel = document.getElementById(panelId);
      if (activePanel) {
        activePanel.classList.add("is-active");
        activePanel.hidden = false;
      }
    });
  });

  // Central Booking Form Submit -> Confirmation Card + WhatsApp
  var bookingForm = document.getElementById("booking-form");
  var bookingConf = document.getElementById("booking-confirmation");
  var bookingErr = document.getElementById("booking-error");
  var confSummary = document.getElementById("conf-summary");
  var confCode = document.getElementById("conf-code");
  var confWaLink = document.getElementById("conf-wa-link");
  var confReset = document.getElementById("conf-reset");

  if (bookingForm && bookingConf && confSummary && confWaLink) {
    bookingForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var esp = (bookingForm.elements.especialidade.value || "").trim();
      var med = (bookingForm.elements.medico.value || "").trim();
      var dia = (bookingForm.elements.dia.value || "").trim();
      var hora = (bookingForm.elements.horario.value || "").trim();
      var nome = (bookingForm.elements.nome.value || "").trim();
      var tel = (bookingForm.elements.telefone.value || "").trim();
      var conv = (bookingForm.elements.convenio.value || "").trim();
      var obs = (bookingForm.elements.observacoes.value || "").trim();

      if (!nome || !tel || !dia || !hora) {
        if (bookingErr) {
          bookingErr.textContent = "Preencha o nome do paciente, WhatsApp/telefone e selecione dia e horário.";
          bookingErr.hidden = false;
        }
        return;
      }

      if (bookingErr) {
        bookingErr.hidden = true;
        bookingErr.textContent = "";
      }

      var code = "VP-" + String(Math.floor(1000 + Math.random() * 9000));
      if (confCode) confCode.textContent = code;

      var rows = [
        ["Paciente", nome],
        ["WhatsApp / Telefone", tel],
        ["Especialidade", esp],
        ["Médico", med],
        ["Dia selecionado", dia],
        ["Horário", hora],
        ["Convênio", conv]
      ];
      if (obs) rows.push(["Observações", obs]);

      confSummary.innerHTML = "";
      rows.forEach(function (pair) {
        var row = document.createElement("div");
        row.className = "conf-row";
        var dt = document.createElement("dt");
        dt.textContent = pair[0];
        var dd = document.createElement("dd");
        dd.textContent = pair[1];
        row.appendChild(dt);
        row.appendChild(dd);
        confSummary.appendChild(row);
      });

      var waLines = [
        "Olá, Clínica Vida Plena! Gostaria de confirmar este pré-agendamento (" + code + "):",
        "Especialidade: " + esp,
        "Médico: " + med,
        "Data: " + dia + " às " + hora,
        "Paciente: " + nome,
        "Telefone: " + tel,
        "Convênio: " + conv
      ];
      if (obs) waLines.push("Motivo/Observações: " + obs);

      var waUrl = openWhatsApp(waLines.join("\n"));
      confWaLink.setAttribute("href", waUrl);

      bookingForm.hidden = true;
      bookingConf.hidden = false;
      trackLead("booking_form", esp + " - " + med);
    });
  }

  if (confReset && bookingForm && bookingConf) {
    confReset.addEventListener("click", function () {
      bookingConf.hidden = true;
      bookingForm.hidden = false;
    });
  }
})();
