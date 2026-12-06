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

  // Species Interactive Tabs
  var speciesTabs = document.querySelectorAll(".species-tab");
  var speciesPanels = document.querySelectorAll(".species-panel");

  speciesTabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      var panelId = tab.getAttribute("aria-controls");
      speciesTabs.forEach(function (t) {
        t.classList.remove("is-active");
        t.setAttribute("aria-selected", "false");
      });
      speciesPanels.forEach(function (p) {
        p.classList.remove("is-active");
        p.hidden = true;
      });
      tab.classList.add("is-active");
      tab.setAttribute("aria-selected", "true");
      var targetPanel = document.getElementById(panelId);
      if (targetPanel) {
        targetPanel.classList.add("is-active");
        targetPanel.hidden = false;
      }
    });
  });

  // Pre-fill species from species panel CTA buttons
  var petSpeciesSelect = document.getElementById("pet-especie");
  var petServiceSelect = document.getElementById("pet-servico");
  var petDateInput = document.getElementById("pet-data");

  if (petDateInput && !petDateInput.value) {
    var tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    var yyyy = tomorrow.getFullYear();
    var mm = String(tomorrow.getMonth() + 1).padStart(2, "0");
    var dd = String(tomorrow.getDate()).padStart(2, "0");
    petDateInput.value = yyyy + "-" + mm + "-" + dd;
    petDateInput.min = yyyy + "-" + mm + "-" + dd;
  }

  document.querySelectorAll(".species-book-btn").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var species = btn.getAttribute("data-species");
      if (petSpeciesSelect && species) {
        petSpeciesSelect.value = species;
      }
      if (petServiceSelect && species === "Gato") {
        petServiceSelect.value = "Consulta Ala Cat-Friendly";
      }
      var ag = document.getElementById("agendamento");
      if (ag) {
        ag.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      var tutorField = document.getElementById("pet-tutor");
      if (tutorField) {
        setTimeout(function () { tutorField.focus(); }, 350);
      }
    });
  });

  // Pet Booking Form Submit -> Confirmation Card + WhatsApp
  var petForm = document.getElementById("pet-booking-form");
  var petConf = document.getElementById("pet-confirmation");
  var petErr = document.getElementById("pet-form-error");
  var petSummary = document.getElementById("pet-conf-summary");
  var petWaLink = document.getElementById("pet-conf-wa");
  var petReset = document.getElementById("pet-conf-reset");

  function formatDateBR(isoDate) {
    if (!isoDate || isoDate.indexOf("-") === -1) return isoDate;
    var parts = isoDate.split("-");
    return parts[2] + "/" + parts[1] + "/" + parts[0];
  }

  if (petForm && petConf && petSummary && petWaLink) {
    petForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var especie = (petForm.elements.especie.value || "").trim();
      var servico = (petForm.elements.servico.value || "").trim();
      var vet = (petForm.elements.veterinario.value || "").trim();
      var dataRaw = (petForm.elements.data.value || "").trim();
      var dataBR = formatDateBR(dataRaw);
      var horario = (petForm.elements.horario.value || "").trim();
      var tutor = (petForm.elements.tutor.value || "").trim();
      var petNome = (petForm.elements.petNome.value || "").trim();
      var telefone = (petForm.elements.telefone.value || "").trim();
      var obs = (petForm.elements.observacoes.value || "").trim();

      if (!tutor || !petNome || !telefone || !dataRaw) {
        if (petErr) {
          petErr.textContent = "Preencha o nome do tutor, nome do pet, WhatsApp/telefone e data preferida.";
          petErr.hidden = false;
        }
        return;
      }

      if (petErr) {
        petErr.hidden = true;
        petErr.textContent = "";
      }

      var rows = [
        ["Tutor", tutor],
        ["Pet", petNome],
        ["Espécie", especie],
        ["Serviço", servico],
        ["Veterinário", vet],
        ["Data e horário", dataBR + " às " + horario],
        ["WhatsApp / Telefone", telefone]
      ];
      if (obs) rows.push(["Observações", obs]);

      petSummary.innerHTML = "";
      rows.forEach(function (pair) {
        var row = document.createElement("div");
        row.className = "conf-row";
        var dt = document.createElement("dt");
        dt.textContent = pair[0];
        var dd = document.createElement("dd");
        dd.textContent = pair[1];
        row.appendChild(dt);
        row.appendChild(dd);
        petSummary.appendChild(row);
      });

      var waLines = [
        "Olá, Clínica Amigo Pet! Gostaria de agendar um atendimento:",
        "Tutor: " + tutor,
        "Pet: " + petNome + " (" + especie + ")",
        "Serviço: " + servico,
        "Profissional: " + vet,
        "Data preferida: " + dataBR + " às " + horario,
        "Telefone: " + telefone
      ];
      if (obs) waLines.push("Observações: " + obs);

      var waUrl = openWhatsApp(waLines.join("\n"));
      petWaLink.setAttribute("href", waUrl);

      petForm.hidden = true;
      petConf.hidden = false;
      trackLead("pet_booking_form", especie + " - " + servico);
    });
  }

  if (petReset && petForm && petConf) {
    petReset.addEventListener("click", function () {
      petConf.hidden = true;
      petForm.hidden = false;
    });
  }
})();
