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

  // Calculadora funcional de custo mensal do MEI
  // Base 2026: Salário mínimo R$ 1.621,00 -> 5% INSS = R$ 81,05 + R$ 1,00 (ICMS) / R$ 5,00 (ISS) / R$ 6,00 (ICMS+ISS)
  var SALARIO_MINIMO = 1621.0;
  var INSS_MEI = Number((SALARIO_MINIMO * 0.05).toFixed(2)); // 81.05
  var LIMITE_ANUAL_MEI = 81000.0;

  var ATIVIDADES = {
    comercio: {
      label: "Comércio / Indústria",
      extra: 1.0,
      detalhe: "5% base R$ 1.621,00 (R$ 81,05) + R$ 1,00 ICMS"
    },
    servicos: {
      label: "Serviços",
      extra: 5.0,
      detalhe: "5% base R$ 1.621,00 (R$ 81,05) + R$ 5,00 ISS"
    },
    ambos: {
      label: "Comércio e Serviços",
      extra: 6.0,
      detalhe: "5% base R$ 1.621,00 (R$ 81,05) + R$ 1,00 ICMS + R$ 5,00 ISS"
    }
  };

  var faturamentoInput = document.getElementById("mei-faturamento");
  var faturamentoRange = document.getElementById("mei-faturamento-range");
  var faturamentoDisplay = document.getElementById("mei-faturamento-display");
  var atividadeSelect = document.getElementById("mei-atividade");
  var dasMensalEl = document.getElementById("mei-das-mensal");
  var dasDetalheEl = document.getElementById("mei-das-detalhe");
  var projecaoAnualEl = document.getElementById("mei-projecao-anual");
  var alertaEl = document.getElementById("mei-alerta");
  var calcWaBtn = document.getElementById("mei-wa-btn");

  function formatBRL(value) {
    return value.toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });
  }

  function updateCalculator(source) {
    if (!faturamentoInput || !atividadeSelect) return;

    var raw = source === "range" && faturamentoRange
      ? parseFloat(faturamentoRange.value)
      : parseFloat(faturamentoInput.value);

    if (isNaN(raw) || raw < 0) raw = 0;

    if (source === "range") {
      faturamentoInput.value = String(raw);
    } else if (faturamentoRange) {
      faturamentoRange.value = String(Math.min(raw, 15000));
    }

    var ativKey = atividadeSelect.value in ATIVIDADES ? atividadeSelect.value : "servicos";
    var ativ = ATIVIDADES[ativKey];

    var dasMensal = INSS_MEI + ativ.extra;
    var projecaoAnual = raw * 12;

    if (faturamentoDisplay) {
      faturamentoDisplay.textContent = formatBRL(raw);
    }
    if (dasMensalEl) {
      dasMensalEl.textContent = formatBRL(dasMensal);
    }
    if (dasDetalheEl) {
      dasDetalheEl.textContent = ativ.detalhe;
    }
    if (projecaoAnualEl) {
      projecaoAnualEl.textContent = formatBRL(projecaoAnual);
    }

    if (alertaEl) {
      if (projecaoAnual > LIMITE_ANUAL_MEI) {
        var excedente = projecaoAnual - LIMITE_ANUAL_MEI;
        alertaEl.className = "calc-alert calc-alert-warn";
        alertaEl.textContent =
          "Atenção: projeção anual de " +
          formatBRL(projecaoAnual) +
          " ultrapassa o limite de R$ 81.000,00/ano do MEI em " +
          formatBRL(excedente) +
          ". Recomendamos avaliar a transição planejada para o Simples Nacional.";
      } else {
        var margem = LIMITE_ANUAL_MEI - projecaoAnual;
        alertaEl.className = "calc-alert calc-alert-ok";
        alertaEl.textContent =
          "Dentro do limite anual do MEI (até R$ 81.000,00/ano). Margem disponível estimada: " +
          formatBRL(margem) +
          ".";
      }
    }

    return {
      faturamento: raw,
      atividade: ativ.label,
      dasMensal: dasMensal,
      projecaoAnual: projecaoAnual,
      acimaLimite: projecaoAnual > LIMITE_ANUAL_MEI
    };
  }

  if (faturamentoInput && atividadeSelect) {
    faturamentoInput.addEventListener("input", function () {
      updateCalculator("number");
    });

    if (faturamentoRange) {
      faturamentoRange.addEventListener("input", function () {
        updateCalculator("range");
      });
    }

    atividadeSelect.addEventListener("change", function () {
      updateCalculator("select");
    });

    var presetBtns = document.querySelectorAll("[data-mei-preset]");
    presetBtns.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var val = parseFloat(btn.getAttribute("data-mei-preset"));
        if (!isNaN(val)) {
          faturamentoInput.value = String(val);
          presetBtns.forEach(function (b) { b.classList.remove("is-active"); });
          btn.classList.add("is-active");
          updateCalculator("number");
        }
      });
    });

    updateCalculator("init");

    if (calcWaBtn) {
      calcWaBtn.addEventListener("click", function () {
        var state = updateCalculator("click");
        if (!state) return;

        var statusLimite = state.acimaLimite
          ? "Acima do limite anual de R$ 81.000,00/ano (avaliar transição MEI -> Simples Nacional)"
          : "Dentro do limite anual do MEI (até R$ 81.000,00/ano)";

        var waText = [
          "Olá, Souza Contabilidade! Fiz uma simulação na calculadora de MEI do site:",
          "Atividade: " + state.atividade,
          "Faturamento mensal estimado: " + formatBRL(state.faturamento),
          "DAS mensal estimado: " + formatBRL(state.dasMensal),
          "Projeção anual (12x): " + formatBRL(state.projecaoAnual),
          "Situação do limite: " + statusLimite
        ].join("\n");

        var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(waText);
        window.open(url, "_blank", "noopener") || (location.href = url);
      });
    }
  }

  // Contact form: build formatted WhatsApp message, open WhatsApp, and show confirmation card (A6)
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
      var telefone = (form.elements.Telefone.value || "").trim();
      var perfil = (form.elements.Perfil.value || "").trim();
      var mensagem = (form.elements.Mensagem.value || "").trim();

      if (!nome || !telefone || !mensagem) {
        if (errorBox) {
          errorBox.textContent = "Por favor, preencha seu nome, WhatsApp e objetivo ou faturamento aproximado.";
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
        { label: "WhatsApp", value: telefone },
        { label: "Enquadramento", value: perfil },
        { label: "Objetivo", value: mensagem }
      ];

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

      var waText = [
        "Olá, Souza Contabilidade! Gostaria de solicitar atendimento.",
        "Nome: " + nome,
        "WhatsApp: " + telefone,
        "Enquadramento: " + perfil,
        "Objetivo: " + mensagem
      ].join("\n");

      var url = "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(waText);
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
