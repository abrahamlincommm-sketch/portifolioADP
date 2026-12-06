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

  // Portfolio Category Filters
  var filterPills = document.querySelectorAll(".filter-pill");
  var projectCards = document.querySelectorAll(".project-card");

  filterPills.forEach(function (pill) {
    pill.addEventListener("click", function () {
      var cat = pill.getAttribute("data-cat");
      filterPills.forEach(function (p) {
        p.classList.remove("is-active");
      });
      pill.classList.add("is-active");

      projectCards.forEach(function (card) {
        var match = cat === "todos" || card.getAttribute("data-category") === cat;
        card.hidden = !match;
      });
    });
  });

  // 6 Projects Registry + Secondary Schematic Floorplan SVGs
  var PROJECTS = {
    "casa-patio": {
      title: "Casa Pátio",
      category: "Residencial",
      img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
      alt: "Casa Pátio — fachada contemporânea e pátio central (imagem ilustrativa)",
      summary: "Residência térrea organizada em U ao redor de um pátio central ajardinado, garantindo privacidade urbana, iluminação natural abundante e ventilação cruzada em todos os dormitórios.",
      area: "340 m²",
      local: "Alto de Pinheiros, São Paulo (ilustrativo)",
      ano: "2025",
      escopo: "Arquitetura + Interiores + Executivo BIM",
      materiais: "Concreto aparente ripado, freijó natural, caixilho alumínio preto e pedra natural",
      formType: "Casa nova (terreno)",
      planSvg: '<svg viewBox="0 0 360 110" fill="none"><rect x="14" y="10" width="332" height="90" stroke="#141413" stroke-width="2" fill="#FFFFFF"/><rect x="115" y="32" width="130" height="46" fill="#E6F2C5" stroke="#141413" stroke-dasharray="4 3"/><text x="180" y="59" text-anchor="middle" fill="#141413" font-size="10" font-family="DM Sans,sans-serif" font-weight="700">PÁTIO CENTRAL</text><line x1="115" y1="10" x2="115" y2="100" stroke="#141413" stroke-width="1.5"/><line x1="245" y1="10" x2="245" y2="100" stroke="#141413" stroke-width="1.5"/><text x="64" y="59" text-anchor="middle" fill="#565650" font-size="9" font-family="DM Sans,sans-serif">ÁREA ÍNTIMA</text><text x="296" y="59" text-anchor="middle" fill="#565650" font-size="9" font-family="DM Sans,sans-serif">SOCIAL</text></svg>'
    },
    "residencia-mirante": {
      title: "Residência Mirante",
      category: "Residencial",
      img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=900&q=80",
      alt: "Residência Mirante — casa em terreno em declive (imagem ilustrativa)",
      summary: "Implantada em dois pavimentos que acompanham o desnível original do terreno, reduzindo movimentação de terra e abrindo a sala de estar para a copa das árvores.",
      area: "410 m²",
      local: "Granja Viana, Cotia - SP (ilustrativo)",
      ano: "2024",
      escopo: "Arquitetura + Compatibilização Estrutural",
      materiais: "Estrutura metálica, cumaru certificado, vidro duplo de controle solar",
      formType: "Casa nova (terreno)",
      planSvg: '<svg viewBox="0 0 360 110" fill="none"><rect x="20" y="12" width="150" height="86" stroke="#141413" stroke-width="2" fill="#FFFFFF"/><rect x="190" y="12" width="150" height="86" stroke="#141413" stroke-width="2" fill="#FFFFFF"/><rect x="150" y="42" width="60" height="26" fill="#B8E62E" stroke="#141413" stroke-width="1.5"/><text x="85" y="59" text-anchor="middle" fill="#565650" font-size="9" font-family="DM Sans,sans-serif">BLOCO TÉRREO</text><text x="275" y="59" text-anchor="middle" fill="#565650" font-size="9" font-family="DM Sans,sans-serif">MIRANTE SUPERIOR</text></svg>'
    },
    "ap-jardins": {
      title: "Reforma Ap. Jardins",
      category: "Interiores",
      img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=900&q=80",
      alt: "Reforma Ap. Jardins — estar integrado (imagem ilustrativa)",
      summary: "Reforma integral de apartamento dos anos 1980 com demolição de alvenarias não estruturais para integrar cozinha, jantar e estar ao redor de uma ilha única.",
      area: "185 m²",
      local: "Jardins, São Paulo (ilustrativo)",
      ano: "2025",
      escopo: "Interiores + Executivo + Acompanhamento de Obra",
      materiais: "Lâmina natural de carvalho, quartzito escovado, piso monolítico cimentício",
      formType: "Reforma residencial / Apartamento",
      planSvg: '<svg viewBox="0 0 360 110" fill="none"><rect x="24" y="12" width="312" height="86" stroke="#141413" stroke-width="2" fill="#FFFFFF"/><line x1="160" y1="12" x2="160" y2="98" stroke="#141413" stroke-dasharray="3 3"/><rect x="180" y="34" width="76" height="22" fill="#B8E62E" stroke="#141413"/><text x="92" y="59" text-anchor="middle" fill="#565650" font-size="9" font-family="DM Sans,sans-serif">SUÍTES</text><text x="256" y="76" text-anchor="middle" fill="#565650" font-size="9" font-family="DM Sans,sans-serif">ESTAR + COZINHA INTEGRADOS</text></svg>'
    },
    "apartamento-luz": {
      title: "Apartamento Luz",
      category: "Interiores",
      img: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?auto=format&fit=crop&w=900&q=80",
      alt: "Apartamento Luz — sala iluminada (imagem ilustrativa)",
      summary: "Planta reconfigurada para otimizar circulação sem corredores longos, ampliando a sala de leitura e integrando marcenaria técnica para home office silencioso.",
      area: "128 m²",
      local: "Vila Mariana, São Paulo (ilustrativo)",
      ano: "2024",
      escopo: "Interiores + Detalhamento de Marcenaria",
      materiais: "Taco restaurado, laca fosca mineral, perfis lineares de iluminação indireta",
      formType: "Reforma residencial / Apartamento",
      planSvg: '<svg viewBox="0 0 360 110" fill="none"><rect x="30" y="12" width="300" height="86" stroke="#141413" stroke-width="2" fill="#FFFFFF"/><line x1="190" y1="12" x2="190" y2="98" stroke="#141413" stroke-width="1.5"/><line x1="190" y1="55" x2="330" y2="55" stroke="#141413" stroke-width="1.5"/><text x="110" y="59" text-anchor="middle" fill="#565650" font-size="9" font-family="DM Sans,sans-serif">LIVING AMPLIADO</text><text x="260" y="38" text-anchor="middle" fill="#565650" font-size="9" font-family="DM Sans,sans-serif">HOME OFFICE</text><text x="260" y="80" text-anchor="middle" fill="#565650" font-size="9" font-family="DM Sans,sans-serif">SUÍTE</text></svg>'
    },
    "consultorio-prisma": {
      title: "Consultório Prisma",
      category: "Comercial",
      img: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=900&q=80",
      alt: "Consultório Prisma — recepção comercial (imagem ilustrativa)",
      summary: "Conjunto comercial convertido em clínica multidisciplinar com 4 salas de atendimento, isolamento acústico entre divisórias e recepção acolhedora com iluminação quente.",
      area: "220 m²",
      local: "Bela Vista, São Paulo (ilustrativo)",
      ano: "2025",
      escopo: "Arquitetura Comercial + Aprovação Condominial + Obra",
      materiais: "Drywall acústico duplo, painéis ripados, vinílico hospitalar e iluminação dimerizável",
      formType: "Arquitetura comercial / Clínica / Loja",
      planSvg: '<svg viewBox="0 0 360 110" fill="none"><rect x="20" y="12" width="320" height="86" stroke="#141413" stroke-width="2" fill="#FFFFFF"/><line x1="120" y1="12" x2="120" y2="98" stroke="#141413" stroke-width="1.5"/><line x1="120" y1="55" x2="340" y2="55" stroke="#141413" stroke-width="1.5"/><line x1="230" y1="12" x2="230" y2="98" stroke="#141413" stroke-width="1.5"/><text x="70" y="59" text-anchor="middle" fill="#141413" font-size="9" font-family="DM Sans,sans-serif" font-weight="700">RECEPÇÃO</text><text x="175" y="38" text-anchor="middle" fill="#565650" font-size="8.5" font-family="DM Sans,sans-serif">SALA 01</text><text x="285" y="38" text-anchor="middle" fill="#565650" font-size="8.5" font-family="DM Sans,sans-serif">SALA 02</text><text x="175" y="80" text-anchor="middle" fill="#565650" font-size="8.5" font-family="DM Sans,sans-serif">SALA 03</text><text x="285" y="80" text-anchor="middle" fill="#565650" font-size="8.5" font-family="DM Sans,sans-serif">APOIO</text></svg>'
    },
    "casa-brisa": {
      title: "Casa Brisa",
      category: "Residencial",
      img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=900&q=80",
      alt: "Casa Brisa — residência com varanda e piscina (imagem ilustrativa)",
      summary: "Casa de veraneio e moradia permanente desenhada com grandes beirais de proteção térmica, varanda gourmet integrada à piscina e paisagismo nativo de baixa manutenção.",
      area: "295 m²",
      local: "Itu, São Paulo (ilustrativo)",
      ano: "2024",
      escopo: "Arquitetura + Paisagismo Integrado",
      materiais: "Alvenaria branca texturizada, brises em madeira itaúba, deck ecológico e fulget",
      formType: "Casa nova (terreno)",
      planSvg: '<svg viewBox="0 0 360 110" fill="none"><rect x="20" y="12" width="320" height="86" stroke="#141413" stroke-width="2" fill="#FFFFFF"/><rect x="44" y="64" width="160" height="24" fill="#DFF0FA" stroke="#141413"/><line x1="20" y1="54" x2="340" y2="54" stroke="#141413" stroke-dasharray="4 3"/><text x="180" y="37" text-anchor="middle" fill="#565650" font-size="9" font-family="DM Sans,sans-serif">VARANDA + PAVILHÃO PRINCIPAL</text><text x="124" y="80" text-anchor="middle" fill="#141413" font-size="8.5" font-family="DM Sans,sans-serif" font-weight="700">PISCINA LINEAR</text></svg>'
    }
  };

  var modal = document.getElementById("project-modal");
  var modalTitle = document.getElementById("modal-title");
  var modalCat = document.getElementById("modal-category");
  var modalImg = document.getElementById("modal-img");
  var modalSummary = document.getElementById("modal-summary");
  var modalArea = document.getElementById("modal-area");
  var modalLocal = document.getElementById("modal-local");
  var modalAno = document.getElementById("modal-ano");
  var modalEscopo = document.getElementById("modal-escopo");
  var modalMateriais = document.getElementById("modal-materiais");
  var modalPlanSvg = document.getElementById("modal-plan-svg");
  var modalClose = document.getElementById("modal-close");
  var modalQuoteBtn = document.getElementById("modal-quote-btn");
  var currentProject = null;

  function openProjectModal(projectId) {
    var data = PROJECTS[projectId];
    if (!data || !modal) return;
    currentProject = data;

    if (modalTitle) modalTitle.textContent = data.title;
    if (modalCat) modalCat.textContent = data.category;
    if (modalImg) {
      modalImg.src = data.img;
      modalImg.alt = data.alt;
    }
    if (modalSummary) modalSummary.textContent = data.summary;
    if (modalArea) modalArea.textContent = data.area;
    if (modalLocal) modalLocal.textContent = data.local;
    if (modalAno) modalAno.textContent = data.ano;
    if (modalEscopo) modalEscopo.textContent = data.escopo;
    if (modalMateriais) modalMateriais.textContent = data.materiais;
    if (modalPlanSvg) modalPlanSvg.innerHTML = data.planSvg;

    if (typeof modal.showModal === "function") {
      modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }
  }

  function closeProjectModal() {
    if (!modal) return;
    if (typeof modal.close === "function") {
      modal.close();
    } else {
      modal.removeAttribute("open");
    }
  }

  document.querySelectorAll("[data-project]").forEach(function (btn) {
    btn.addEventListener("click", function () {
      openProjectModal(btn.getAttribute("data-project"));
    });
  });

  if (modalClose) {
    modalClose.addEventListener("click", closeProjectModal);
  }

  if (modal) {
    modal.addEventListener("click", function (e) {
      if (e.target === modal) {
        closeProjectModal();
      }
    });
  }

  if (modalQuoteBtn) {
    modalQuoteBtn.addEventListener("click", function () {
      var proj = currentProject;
      closeProjectModal();
      var tipoSelect = document.getElementById("arch-tipo");
      var msgField = document.getElementById("arch-mensagem");
      if (proj && tipoSelect) {
        tipoSelect.value = proj.formType;
      }
      if (proj && msgField && !msgField.value.trim()) {
        msgField.value = "Gostaria de conversar sobre um projeto com referência em " + proj.title + " (" + proj.area + ").";
      }
      var contato = document.getElementById("contato");
      if (contato) contato.scrollIntoView({ behavior: "smooth", block: "start" });
      var nomeField = document.getElementById("arch-nome");
      if (nomeField) setTimeout(function () { nomeField.focus(); }, 350);
    });
  }

  // Meeting Form Submit -> Confirmation Card + WhatsApp
  var archForm = document.getElementById("arch-form");
  var archConf = document.getElementById("arch-confirmation");
  var archErr = document.getElementById("arch-error");
  var archSummary = document.getElementById("arch-conf-summary");
  var archWaLink = document.getElementById("arch-conf-wa");
  var archReset = document.getElementById("arch-conf-reset");

  if (archForm && archConf && archSummary && archWaLink) {
    archForm.addEventListener("submit", function (e) {
      e.preventDefault();

      var nome = (archForm.elements.nome.value || "").trim();
      var telefone = (archForm.elements.telefone.value || "").trim();
      var tipo = (archForm.elements.tipo.value || "").trim();
      var area = (archForm.elements.area.value || "").trim();
      var cidade = (archForm.elements.cidade.value || "").trim();
      var formato = (archForm.elements.formato.value || "").trim();
      var mensagem = (archForm.elements.mensagem.value || "").trim();

      if (!nome || !telefone || !mensagem) {
        if (archErr) {
          archErr.textContent = "Por favor, preencha seu nome, WhatsApp/telefone e os objetivos do projeto.";
          archErr.hidden = false;
        }
        return;
      }

      if (archErr) {
        archErr.hidden = true;
        archErr.textContent = "";
      }

      var rows = [
        ["Nome", nome],
        ["WhatsApp / Telefone", telefone],
        ["Tipo de projeto", tipo],
        ["Área aproximada", area || "A definir"],
        ["Bairro / Cidade", cidade || "A informar"],
        ["Formato", formato],
        ["Objetivos", mensagem]
      ];

      archSummary.innerHTML = "";
      rows.forEach(function (pair) {
        var row = document.createElement("div");
        row.className = "conf-row";
        var dt = document.createElement("dt");
        dt.textContent = pair[0];
        var dd = document.createElement("dd");
        dd.textContent = pair[1];
        row.appendChild(dt);
        row.appendChild(dd);
        archSummary.appendChild(row);
      });

      var waLines = [
        "Olá, Studio Linha Arquitetos! Gostaria de agendar uma reunião inicial:",
        "Nome: " + nome,
        "Telefone: " + telefone,
        "Tipo de projeto: " + tipo,
        "Área aproximada: " + (area || "A definir"),
        "Local do imóvel: " + (cidade || "A informar"),
        "Formato preferido: " + formato,
        "Objetivos: " + mensagem
      ];

      var waUrl = openWhatsApp(waLines.join("\n"));
      archWaLink.setAttribute("href", waUrl);

      archForm.hidden = true;
      archConf.hidden = false;
      trackLead("arch_meeting_form", tipo);
    });
  }

  if (archReset && archForm && archConf) {
    archReset.addEventListener("click", function () {
      archConf.hidden = true;
      archForm.hidden = false;
    });
  }
})();
