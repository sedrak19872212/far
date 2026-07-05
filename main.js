// product gallery thumbnails
document.querySelectorAll('.thumbs img').forEach(function (t) {
  t.addEventListener('click', function () {
    var main = document.getElementById('mainImg');
    if (!main) return;
    main.src = t.dataset.big;
    document.querySelectorAll('.thumbs img').forEach(function (x) { x.classList.remove('active'); });
    t.classList.add('active');
  });
});

// add language/currency pill + mobile burger to every header
document.querySelectorAll('header.site .header-in').forEach(function (h) {
  var cart = h.querySelector('.cart-btn');
  var pill = document.createElement('span');
  pill.className = 'lang-pill';
  pill.textContent = 'EN · USD ▾';
  h.insertBefore(pill, cart);

  var burger = document.createElement('button');
  burger.className = 'burger';
  burger.setAttribute('aria-label', 'Menu');
  burger.textContent = '☰';
  var nav = h.querySelector('nav.main');
  burger.addEventListener('click', function () { nav.classList.toggle('open'); });
  h.insertBefore(burger, cart);
});

// scroll-reveal (progressive enhancement)
(function () {
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  var targets = document.querySelectorAll('section.block, .feature, .studio, .cta-band, .newsletter, .pdp-desc, .contact-grid, .commission-wrap, .crate-strip, .process-band');
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    });
  }, { threshold: .1 });
  targets.forEach(function (el) { el.classList.add('reveal'); io.observe(el); });
})();

// slide-up buy bar when the main Add to Cart scrolls out of view
(function () {
  var buyRow = document.querySelector('.buy-row');
  var title = document.querySelector('.pdp-info h1');
  var price = document.querySelector('.pdp-info .price');
  if (!buyRow || !title || !('IntersectionObserver' in window)) return;
  var bar = document.createElement('div');
  bar.className = 'cart-bar';
  bar.innerHTML = '<div class="cb-in"><span class="cb-name"></span><span class="cb-price"></span><a class="btn btn-gold" href="#">Add to Cart</a></div>';
  bar.querySelector('.cb-name').textContent = title.textContent;
  bar.querySelector('.cb-price').textContent = price ? price.textContent : '';
  document.body.appendChild(bar);
  var io = new IntersectionObserver(function (entries) {
    var out = !entries[0].isIntersecting && entries[0].boundingClientRect.top < 0;
    bar.classList.toggle('show', out);
    document.body.classList.toggle('has-cartbar', out);
  }, { rootMargin: '-70px 0px 0px 0px' });
  io.observe(buyRow);
})();
