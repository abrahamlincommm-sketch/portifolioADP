(function () {
  "use strict";

  var WHATSAPP_NUMBER = "5589994756236";

  // Mobile hamburger navigation
  var menuToggle = document.querySelector(".menu-toggle");
  var navMenu = document.getElementById("nav-menu");

  function closeMenu() {
    if (!menuToggle || !navMenu) return;
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.setAttribute("aria-label", "Abrir menu de navegação");
    navMenu.classList.remove("is-open");
  }

  function openMenu() {
    if (!menuToggle || !navMenu) return;
    menuToggle.setAttribute("aria-expanded", "true");
    menuToggle.setAttribute("aria-label", "Fechar menu de navegação");
    navMenu.classList.add("is-open");
  }

  if (menuToggle && navMenu) {
    menuToggle.addEventListener("click", function () {
      var expanded = menuToggle.getAttribute("aria-expanded") === "true";
      if (expanded) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    navMenu.querySelectorAll('a[href^="#"]').forEach(function (link) {
      link.addEventListener("click", function () {
        closeMenu();
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
        closeMenu();
        menuToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (!navMenu.classList.contains("is-open")) return;
      if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        closeMenu();
      }
    });

    window.addEventListener("resize", function () {
      if (window.innerWidth >= 768 && navMenu.classList.contains("is-open")) {
        closeMenu();
      }
    });
  }

  // Quiet form: ONLY "Seu nome" is required (A3); Mensagem is optional.
  // On submit: build formatted WhatsApp message from all filled fields, open WhatsApp, and show confirmation card (A6).
  var form = document.getElementById("contact-form");
  var confirmation = document.getElementById("form-confirmation");
  var summaryList = document.getElementById("conf-summary");
  var waLink = document.getElementById("conf-wa-link");
  var resetBtn = document.getElementById("conf-reset");
  var errorBox = document.getElementById("form-error");

  if (form && confirmation && summaryList && waLink) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      var nome = (form.elements.Nome.value || "").trim();
      var modalidade = (form.elements.Modalidade.value || "").trim();
      var mensagem = (form.elements.Mensagem.value || "").trim();

      if (!nome) {
        if (errorBox) {
          errorBox.textContent = "Por favor, informe apenas o seu nome para iniciarmos a conversa.";
          errorBox.hidden = false;
        }
        return;
      }

      if (errorBox) {
        errorBox.hidden = true;
        errorBox.textContent = "";
      }

      var items = [
        { label: "Nome", value: nome },
        { label: "Preferência", value: modalidade }
      ];

      if (mensagem) {
        items.push({ label: "Mensagem", value: mensagem });
      }

      summaryList.innerHTML = "";
      items.forEach(function (item) {
        var row = document.createElement("div");
        row.className = "conf-summary-item";

        var dt = document.createElement("dt");
        dt.textContent = item.label;

        var dd = document.createElement("dd");
        dd.textContent = item.value;

        row.appendChild(dt);
        row.appendChild(dd);
        summaryList.appendChild(row);
      });

      var waLines = [
        "Olá, Marina! Gostaria de agendar uma primeira conversa.",
        "Nome: " + nome,
        "Preferência: " + modalidade
      ];
      if (mensagem) {
        waLines.push("Mensagem: " + mensagem);
      }

      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(waLines.join("\n"));
      waLink.href = url;

      form.hidden = true;
      confirmation.hidden = false;
      confirmation.scrollIntoView({ behavior: "smooth", block: "nearest" });

      window.open(url, "_blank", "noopener") || (location.href = url);
    });

    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        confirmation.hidden = true;
        form.hidden = false;
        var firstInput = form.querySelector("input");
        if (firstInput) firstInput.focus();
      });
    }
  }
})();
