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
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  targets.forEach(function (el, index) {
    el.classList.add('reveal');
    el.style.transitionDelay = Math.min((index % 4) * 90, 270) + 'ms';
  });
  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -18% 0px' });
  targets.forEach(function (el) { observer.observe(el); });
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
