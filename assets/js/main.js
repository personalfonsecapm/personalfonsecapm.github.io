(function () {
  document.documentElement.classList.remove('sem-js');

  /* ---------- Cabeçalho ao rolar ---------- */
  var topo = document.getElementById('topo');
  function aoRolar() { if (topo) topo.classList.toggle('rolado', window.scrollY > 30); }
  window.addEventListener('scroll', aoRolar, { passive: true });
  aoRolar();

  /* ---------- Menu no celular ---------- */
  var botao = document.querySelector('.menu-botao');
  function fechaMenu() {
    document.body.classList.remove('menu-aberto');
    if (botao) { botao.setAttribute('aria-expanded', 'false'); botao.setAttribute('aria-label', 'Abrir menu'); }
  }
  if (botao) {
    botao.addEventListener('click', function () {
      var abrir = !document.body.classList.contains('menu-aberto');
      document.body.classList.toggle('menu-aberto', abrir);
      botao.setAttribute('aria-expanded', String(abrir));
      botao.setAttribute('aria-label', abrir ? 'Fechar menu' : 'Abrir menu');
    });
    document.querySelectorAll('.menu a').forEach(function (a) { a.addEventListener('click', fechaMenu); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechaMenu(); });
  }

  /* ---------- Carrossel do app (celular): indicadores ---------- */
  var trilho = document.getElementById('carrossel-app');
  var pontos = document.querySelector('.pontos');
  if (trilho && pontos) {
    var telas = trilho.querySelectorAll('.tela');
    telas.forEach(function (t, i) {
      var b = document.createElement('button');
      b.type = 'button';
      b.setAttribute('aria-label', 'Mostrar tela ' + (i + 1) + ' de ' + telas.length);
      b.addEventListener('click', function () {
        trilho.scrollTo({ left: t.offsetLeft - (trilho.clientWidth - t.clientWidth) / 2, behavior: 'smooth' });
      });
      pontos.appendChild(b);
    });
    var marca = function () {
      var centro = trilho.scrollLeft + trilho.clientWidth / 2, ativo = 0, menor = Infinity;
      telas.forEach(function (t, i) {
        var d = Math.abs(t.offsetLeft + t.clientWidth / 2 - centro);
        if (d < menor) { menor = d; ativo = i; }
      });
      pontos.querySelectorAll('button').forEach(function (b, i) { b.setAttribute('aria-current', i === ativo ? 'true' : 'false'); });
    };
    trilho.addEventListener('scroll', function () { window.requestAnimationFrame(marca); }, { passive: true });
    marca();
  }

  /* ---------- Ano no rodapé ---------- */
  var ano = document.getElementById('ano');
  if (ano) ano.textContent = new Date().getFullYear();

  /* ---------- Revelação discreta das seções ---------- */
  var itens = document.querySelectorAll('.revelar');
  if (!('IntersectionObserver' in window)) {
    itens.forEach(function (el) { el.classList.add('visivel'); });
    return;
  }
  var obs = new IntersectionObserver(function (entradas) {
    entradas.forEach(function (e) {
      if (e.isIntersecting) {
        var el = e.target;
        el.classList.add('visivel'); obs.unobserve(el);
        setTimeout(function () { el.style.transitionDelay = ''; }, 1300);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });
  itens.forEach(function (el) {
    var irmaos = el.parentElement ? Array.prototype.indexOf.call(el.parentElement.children, el) : 0;
    el.style.transitionDelay = Math.min(irmaos, 5) * 70 + 'ms';
    obs.observe(el);
  });
})();
