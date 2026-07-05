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
