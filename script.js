var anoEl = document.getElementById('ano');
if (anoEl) anoEl.textContent = new Date().getFullYear();

// Sombra sutil no cabeçalho + destaque determinístico da seção visível ao rolar
var header = document.querySelector('.site-header');
var navLinks = document.querySelectorAll('.nav a[href^="#"]:not(.btn)');
var trackedSections = [];
navLinks.forEach(function (link) {
  var id = link.getAttribute('href').slice(1);
  var sec = id && document.getElementById(id);
  if (sec) trackedSections.push({ id: id, sec: sec, link: link });
});

function syncScrollState() {
  var y = window.scrollY || window.pageYOffset || 0;
  if (header) header.classList.toggle('is-scrolled', y > 24);
  if (!trackedSections.length) return;
  var activeId = '';
  if (y >= 220) {
    for (var i = 0; i < trackedSections.length; i++) {
      if (trackedSections[i].sec.getBoundingClientRect().top <= 180) {
        activeId = trackedSections[i].id;
      }
    }
  }
  for (var j = 0; j < trackedSections.length; j++) {
    if (trackedSections[j].id === activeId) trackedSections[j].link.setAttribute('aria-current', 'true');
    else trackedSections[j].link.removeAttribute('aria-current');
  }
}
syncScrollState();
window.addEventListener('scroll', syncScrollState, { passive: true });

// Alternador de áreas na vitrine do hero
var tabs = document.querySelectorAll('.showcase-tabs .tab');
var scQuery = document.getElementById('sc-query');
var scDomain = document.getElementById('sc-domain');
var scImg = document.getElementById('sc-img');
var scLink = document.getElementById('sc-link');
var scPlan = document.getElementById('sc-plan');
var scDesc = document.getElementById('sc-desc');
tabs.forEach(function (tab) {
  tab.addEventListener('click', function () {
    tabs.forEach(function (t) {
      t.classList.remove('is-active');
      t.setAttribute('aria-selected', 'false');
    });
    tab.classList.add('is-active');
    tab.setAttribute('aria-selected', 'true');
    if (scQuery) scQuery.textContent = tab.getAttribute('data-query');
    if (scDomain) scDomain.textContent = tab.getAttribute('data-domain');
    if (scPlan && tab.getAttribute('data-plan')) scPlan.textContent = tab.getAttribute('data-plan');
    if (scDesc && tab.getAttribute('data-desc')) scDesc.textContent = tab.getAttribute('data-desc');
    if (scImg) {
      scImg.src = tab.getAttribute('data-img');
      scImg.alt = tab.getAttribute('data-alt');
    }
    if (scLink) scLink.href = tab.getAttribute('data-href');
  });
});

// Formulário -> abre WhatsApp com mensagem preenchida (+ envio secundário Formspree)
var f = document.getElementById('f');
if (f) {
  f.addEventListener('submit', function (e) {
    e.preventDefault();
    var ok = document.getElementById('ok'), er = document.getElementById('err');
    if (ok) ok.style.display = 'none';
    if (er) er.style.display = 'none';
    var fd = new FormData(f);
    var linhas = ['Olá, Victor! Quero pedir um orçamento de site.'];
    if (fd.get('nome')) linhas.push('• Nome: ' + fd.get('nome'));
    if (fd.get('contato')) linhas.push('• Contato: ' + fd.get('contato'));
    if (fd.get('area')) linhas.push('• Área: ' + fd.get('area'));
    if (fd.get('plano')) linhas.push('• Plano de interesse: ' + fd.get('plano'));
    if (fd.get('site_atual')) linhas.push('• Site atual: ' + fd.get('site_atual'));
    if (fd.get('mensagem')) linhas.push('• O que precisa: ' + fd.get('mensagem'));
    var waUrl = 'https://wa.me/5589994756236?text=' + encodeURIComponent(linhas.join('\n'));
    try { fetch(f.action, { method: 'POST', body: fd, headers: { Accept: 'application/json' } }).catch(function () {}); } catch (_) {}
    window.open(waUrl, '_blank', 'noopener') || (location.href = waUrl);
    if (ok) ok.style.display = 'block';
  });
}

// Plano escolhido nos cards de preço
var planoInput = document.getElementById('plano'), planoTag = document.getElementById('plano-tag');
function setPlano(nome) {
  if (!planoInput || !planoTag) return;
  planoInput.value = nome;
  if (nome) { planoTag.textContent = 'Plano de interesse: ' + nome; planoTag.hidden = false; }
  else { planoTag.hidden = true; }
}
document.querySelectorAll('[data-plano]').forEach(function (b) {
  b.addEventListener('click', function () { setPlano(b.getAttribute('data-plano')); });
});

// Menu no celular
var btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
function closeMenu() {
  if (!btn || !menu) return;
  menu.classList.remove('open'); document.body.classList.remove('menu-open');
  btn.setAttribute('aria-expanded', 'false'); btn.setAttribute('aria-label', 'Abrir menu');
}
if (btn && menu) {
  btn.addEventListener('click', function () {
    var open = !menu.classList.contains('open');
    menu.classList.toggle('open', open); document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') closeMenu(); });
}

// Rolagem suave para âncoras
document.addEventListener('click', function (e) {
  var a = e.target.closest('a[href^="#"]'); if (!a) return;
  var id = a.getAttribute('href').slice(1); var t = id && document.getElementById(id); if (!t) return;
  e.preventDefault(); closeMenu();
  t.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
  history.replaceState(null, '', '#' + id);
});
