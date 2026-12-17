// Hero crossfade
(function () {
  const images = document.querySelectorAll('.hero__image-item, .hero__frame-image');
  if (images.length === 0) return;
  let current = 0;
  const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReduced) return;
  setInterval(function () {
    images[current].classList.remove('hero__image-item--active', 'hero__frame-image--active');
    current = (current + 1) % images.length;
    images[current].classList.add('hero__image-item--active', 'hero__frame-image--active');
  }, 4000);
})();

// Header scroll
(function () {
  const header = document.getElementById('header');
  if (!header) return;
  const onScroll = function () { header.classList.toggle('header--scrolled', window.scrollY > 20); };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Mobile menu
(function () {
  const btn = document.getElementById('hamburger');
  const nav = document.getElementById('nav');
  if (!btn || !nav) return;
  btn.addEventListener('click', function () {
    const open = nav.classList.toggle('header__nav--open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
})();

// Scroll progress
(function () {
  const bar = document.getElementById('scrollProgressBar');
  if (!bar) return;
  const onScroll = function () {
    const scrollTop = window.scrollY;
    const docHeight = document.documentElement.scrollHeight - window.innerHeight;
    const percent = docHeight > 0 ? (scrollTop / docHeight) * 100 : 0;
    bar.style.width = percent + '%';
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();
})();

// Back to top
(function () {
  const btn = document.getElementById('backToTop');
  if (!btn) return;
  const onScroll = function () { btn.classList.toggle('visible', window.scrollY > 400); };
  window.addEventListener('scroll', onScroll, { passive: true });
  btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
})();

// Portfolio lightbox
(function () {
  const lightbox = document.createElement('div');
  lightbox.className = 'portfolio__lightbox';
  lightbox.innerHTML = '<button class="portfolio__lightbox-close" aria-label="Fechar">✕</button><img src="" alt="" /><p class="portfolio__lightbox-caption"></p>';
  document.body.appendChild(lightbox);
  const lbImg = lightbox.querySelector('img');
  const lbCaption = lightbox.querySelector('p');
  const closeBtn = lightbox.querySelector('button');
  function close() { lightbox.classList.remove('active'); }
  closeBtn.addEventListener('click', close);
  lightbox.addEventListener('click', function (e) { if (e.target === lightbox) close(); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') close(); });

  document.querySelectorAll('.portfolio__card img').forEach(function (img) {
    const card = img.closest('.portfolio__card');
    if (!card) return;
    card.style.cursor = 'pointer';
    card.addEventListener('click', function () {
      lbImg.src = img.src;
      lbImg.alt = img.alt;
      const nameEl = card.querySelector('.portfolio__name');
      lbCaption.textContent = nameEl ? nameEl.textContent : '';
      lightbox.classList.add('active');
    });
  });
})();

// Form validation
(function () {
  const form = document.getElementById('orcamento');
  if (!form) return;
  const submitBtn = document.getElementById('submitBtn');
  const showError = function (name, msg) {
    const el = form.querySelector('[data-error="' + name + '"]');
    if (el) el.textContent = msg;
  };
  const clearErrors = function () {
    form.querySelectorAll('.contact__field-error').forEach(function (el) { el.textContent = ''; });
  };
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    clearErrors();
    const name = form.querySelector('#name').value.trim();
    const phone = form.querySelector('#phone').value.trim();
    const email = form.querySelector('#email').value.trim();
    const message = form.querySelector('#message').value.trim();
    let ok = true;
    if (!name) { showError('name', 'Informe seu nome.'); ok = false; }
    if (!phone) { showError('phone', 'Informe seu telefone.'); ok = false; }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) { showError('email', 'Informe um e-mail válido.'); ok = false; }
    if (!message) { showError('message', 'Descreva sua necessidade.'); ok = false; }
    if (!ok) return;
    const companyEl = form.querySelector('#company');
    const company = companyEl ? companyEl.value.trim() : '';
    const text = 'Olá! Meu nome é ' + name + (company ? ', da empresa ' + company : '') + '. Telefone: ' + phone + '. E-mail: ' + email + '. ' + message;
    window.open('https://wa.me/5547996058971?text=' + encodeURIComponent(text), '_blank');
    form.reset();
  });
})();

// Year
(function () {
  const el = document.getElementById('year');
  if (el) el.textContent = new Date().getFullYear();
})();
// Revelação suave das seções e cards ao rolar
(function () {
  const targets = document.querySelectorAll('main > section:not(.hero):not(.diff-strip), .diff-strip__card, .services__card, .differentials__card, .portfolio__card');
  if (!targets.length) return;
  // Sem animação ou sem suporte: mostra tudo (nunca deixa conteúdo preso invisível)
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
    targets.forEach(function (el) { el.classList.add('is-visible'); });
    return;
  }
  let userScrolled = window.scrollY > 0;
  window.addEventListener('scroll', function () { userScrolled = true; }, { passive: true, once: true });
  targets.forEach(function (el, index) {
    el.classList.add('reveal');
    el.style.transitionDelay = Math.min((index % 4) * 90, 270) + 'ms';
  });
  function reveal(el, extraDelay) {
    const show = function () {
      el.classList.add('is-visible');
      // Limpa o atraso da entrada para não atrasar o hover depois
      setTimeout(function () { el.style.transitionDelay = ''; }, 1300);
    };
    if (extraDelay) setTimeout(show, extraDelay); else show();
  }
  // Seções e demais cards: gatilho leve para nenhuma seção alta ficar invisível
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        reveal(entry.target, 0);
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.02, rootMargin: '0px 0px -5% 0px' });
  // Faixa de diferenciais (logo após o hero): gatilho mais exigente, para os
  // cards só entrarem quando o usuário rolar até eles — não junto com o hero
  // no carregamento. Em monitor bem alto, onde a faixa já nasce na primeira
  // tela, entra com um pequeno atraso, depois do hero assentar.
  const stripObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        reveal(entry.target, userScrolled ? 0 : 500);
        stripObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.35, rootMargin: '0px 0px -18% 0px' });
  targets.forEach(function (el) {
    if (el.classList.contains('diff-strip__card')) stripObserver.observe(el);
    else observer.observe(el);
  });
})();

// Fundo desfocado atrás das fotos de serviços
(function () {
  document.querySelectorAll('.services__image').forEach(function (box) {
    const img = box.querySelector('img');
    if (!img || box.querySelector('.services__image-bg')) return;
    const bg = img.cloneNode();
    bg.className = 'services__image-bg';
    bg.alt = '';
    bg.removeAttribute('loading');
    box.prepend(bg);
  });
})();

// Carrossel de depoimentos (aprimora a rolagem nativa com setas, pontinhos e autoplay)
(function () {
  var carousel = document.querySelector('.testimonials__carousel');
  if (!carousel) return;
  var track = carousel.querySelector('.testimonials__track');
  var controls = carousel.querySelector('.testimonials__controls');
  var prevBtn = carousel.querySelector('.testimonials__arrow--prev');
  var nextBtn = carousel.querySelector('.testimonials__arrow--next');
  var dotsBox = carousel.querySelector('.testimonials__dots');
  var cards = track ? track.querySelectorAll('.testimonials__card') : [];
  if (!track || !controls || !prevBtn || !nextBtn || !dotsBox || cards.length === 0) return;

  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var page = 0;
  var timer = null;
  var resumeTimer = null;
  var paused = false;

  function perView() {
    if (window.innerWidth <= 640) return 1;
    if (window.innerWidth <= 1024) return 2;
    return 3;
  }
  function pageCount() { return Math.ceil(cards.length / perView()); }
  function pageWidth() {
    var gap = parseFloat(window.getComputedStyle(track).columnGap) || 24;
    return perView() * (cards[0].offsetWidth + gap);
  }
  function maxScroll() { return track.scrollWidth - track.clientWidth; }

  function buildDots() {
    dotsBox.innerHTML = '';
    for (var i = 0; i < pageCount(); i++) {
      (function (index) {
        var dot = document.createElement('button');
        dot.type = 'button';
        dot.className = 'testimonials__dot';
        dot.setAttribute('aria-label', 'Ir para a página ' + (index + 1) + ' de depoimentos');
        dot.addEventListener('click', function () { goTo(index); restartAutoplay(); });
        dotsBox.appendChild(dot);
      })(i);
    }
    syncDots();
  }
  function syncDots() {
    var dots = dotsBox.children;
    for (var i = 0; i < dots.length; i++) {
      var active = i === page;
      dots[i].classList.toggle('testimonials__dot--active', active);
      if (active) dots[i].setAttribute('aria-current', 'true');
      else dots[i].removeAttribute('aria-current');
    }
  }
  function goTo(index) {
    var total = pageCount();
    page = ((index % total) + total) % total;
    var left = Math.min(page * pageWidth(), maxScroll());
    track.scrollTo({ left: left, behavior: reduced ? 'auto' : 'smooth' });
    syncDots();
  }
  function next() { goTo(page + 1); }
  function prev() { goTo(page - 1); }

  prevBtn.addEventListener('click', function () { prev(); restartAutoplay(); });
  nextBtn.addEventListener('click', function () { next(); restartAutoplay(); });

  var scrollTick = false;
  track.addEventListener('scroll', function () {
    if (scrollTick) return;
    scrollTick = true;
    window.requestAnimationFrame(function () {
      scrollTick = false;
      var w = pageWidth();
      if (w > 0) {
        var current = Math.round(track.scrollLeft / w);
        current = Math.max(0, Math.min(current, pageCount() - 1));
        if (current !== page) { page = current; syncDots(); }
      }
    });
  }, { passive: true });

  function startAutoplay() {
    if (reduced || paused || timer) return;
    timer = window.setInterval(next, 5000);
  }
  function stopAutoplay() {
    if (timer) { window.clearInterval(timer); timer = null; }
  }
  function restartAutoplay() { stopAutoplay(); startAutoplay(); }
  function pause() { paused = true; stopAutoplay(); }
  function resume() { paused = false; startAutoplay(); }
  function resumeLater() {
    window.clearTimeout(resumeTimer);
    resumeTimer = window.setTimeout(resume, 6000);
  }

  carousel.addEventListener('mouseenter', pause);
  carousel.addEventListener('mouseleave', resume);
  carousel.addEventListener('focusin', pause);
  carousel.addEventListener('focusout', function (e) {
    if (!carousel.contains(e.relatedTarget)) resume();
  });
  carousel.addEventListener('touchstart', pause, { passive: true });
  carousel.addEventListener('touchend', resumeLater, { passive: true });
  carousel.addEventListener('pointerdown', pause);
  carousel.addEventListener('pointerup', resumeLater);
  document.addEventListener('visibilitychange', function () {
    if (document.hidden) stopAutoplay(); else startAutoplay();
  });

  var resizeTimer = null;
  window.addEventListener('resize', function () {
    window.clearTimeout(resizeTimer);
    resizeTimer = window.setTimeout(function () {
      if (page > pageCount() - 1) page = pageCount() - 1;
      buildDots();
    }, 200);
  });

  controls.hidden = false;
  buildDots();
  startAutoplay();
})();
