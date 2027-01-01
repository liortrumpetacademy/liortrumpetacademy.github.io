/* Lior Trumpet Academy: language system.
   Every language has its own page: /  /ja/  /ko/  /zh-cn/  /zh-tw/
   Texts come from i18n-<lang>.js, purchase links from products.js. */
(function () {
  /* cover fix: Book 2 image has a new file name */
  document.querySelectorAll('img').forEach(function (im) {
    var s = im.getAttribute('src') || '';
    if (/(^|\/)advanced%20\(1\)\.jpg$/.test(s)) im.setAttribute('src', s.replace('advanced%20(1).jpg', 'book2-advanced.jpg'));
  });
  var LANGS = [
    { code: 'en',      name: 'English',  path: '' },
    { code: 'ja',      name: '日本語',    path: 'ja/' },
    { code: 'ko',      name: '한국어',    path: 'ko/' },
    { code: 'zh-Hans', name: '简体中文',  path: 'zh-cn/' },
    { code: 'zh-Hant', name: '繁體中文',  path: 'zh-tw/' },
    { code: 'id',      name: 'Bahasa Indonesia', path: 'id/' },
    { code: 'hi',      name: 'हिन्दी',    path: 'hi/' },
    { code: 'fil',     name: 'Filipino', path: 'fil/' },
    { code: 'ms',      name: 'Bahasa Melayu', path: 'ms/' },
    { code: 'ta',      name: 'தமிழ்',     path: 'ta/' }
  ];
  var S = window.LTA_STRINGS || { en: {} }, P = window.LTA_PRODUCTS || {};
  var BASE = window.LTA_BASE || '';
  var KEY = 'lta-lang', listeners = [];
  var cur = document.documentElement.getAttribute('data-lta-lang') || 'en';
  var dict = S[cur] || {};

  function t(k, vars) {
    var s = dict[k] ? dict[k] : ((S.en && S.en[k]) || '');
    if (vars) for (var v in vars) s = s.split('{' + v + '}').join(vars[v]);
    return s;
  }
  function rel(u) { return !u || /^(https?:|\/|data:)/.test(u) ? u : BASE + u; }
  function edition(key) {
    var p = P[key]; if (!p) return null;
    var e = (p.editions || {})[cur] || {};
    var loc = cur !== 'en' && !!e.url;
    return { localized: loc, url: loc ? e.url : null, title: loc ? (e.title || null) : null,
             price: (loc && e.price) || p.price, cover: loc && e.cover ? rel(e.cover) : null,
             previews: loc && e.previews ? e.previews.map(rel) : null };
  }
  function store(l) { try { localStorage.setItem(KEY, l); } catch (e) {} }

  /* keep the page text in sync with the translation file */
  if (cur !== 'en') document.querySelectorAll('[data-i18n]').forEach(function (el) {
    var v = dict[el.getAttribute('data-i18n')];
    if (v && el.innerHTML !== v) el.innerHTML = v;
  });

  /* purchase links: localized edition if it exists, otherwise the original English link */
  var missing = false;
  document.querySelectorAll('a[data-product]').forEach(function (a) {
    var e = edition(a.getAttribute('data-product'));
    if (e && e.url) a.setAttribute('href', e.url);
    if (cur !== 'en' && e && !e.localized) missing = true;
    if (a.hasAttribute('data-note') && cur !== 'en' && e && !e.localized) {
      var box = a.closest('.actions, .row') || a;
      var note = document.createElement('p'); note.className = 'ed-note'; note.textContent = t('j_soon');
      box.parentNode.insertBefore(note, box.nextSibling);
    }
  });
  document.querySelectorAll('img[data-product-img]').forEach(function (im) {
    var e = edition(im.getAttribute('data-product-img'));
    if (e && e.cover) im.setAttribute('src', e.cover);
  });
  var bn = document.getElementById('lang-banner');
  if (bn && cur !== 'en' && missing) { bn.textContent = t('j_banner'); bn.hidden = false; }

  /* language selector */
  var wrap = document.createElement('nav'); wrap.className = 'lang';
  wrap.setAttribute('aria-label', 'Language / 言語 / 언어 / 语言 / 語言 / Bahasa / भाषा / Wika / மொழி');
  var curName = LANGS.filter(function (x) { return x.code === cur; })[0].name;
  wrap.innerHTML = '<button id="lang-btn" type="button" aria-haspopup="true" aria-expanded="false" aria-controls="lang-menu">' +
    '<svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" stroke-width="1.8"/>' +
    '<path d="M2.5 12h19M12 2.5c2.8 3 2.8 16 0 19M12 2.5c-2.8 3-2.8 16 0 19" fill="none" stroke="currentColor" stroke-width="1.8"/></svg>' +
    '<span>' + curName + '</span><span class="sr"> (language)</span><svg viewBox="0 0 12 8" width="10" height="7" aria-hidden="true"><path d="M1 1l5 5 5-5" fill="none" stroke="currentColor" stroke-width="2"/></svg></button>' +
    '<ul id="lang-menu" hidden>' + LANGS.map(function (x) {
      return '<li><a href="' + BASE + x.path + '" lang="' + x.code + '" hreflang="' + x.code + '" data-lang="' + x.code + '"' +
        (x.code === cur ? ' aria-current="page"' : '') + '>' + x.name + '</a></li>';
    }).join('') + '</ul>';
  document.body.appendChild(wrap);
  var lbtn = wrap.querySelector('#lang-btn'), menu = wrap.querySelector('#lang-menu');
  function openMenu(o) {
    menu.hidden = !o; lbtn.setAttribute('aria-expanded', o ? 'true' : 'false');
    if (o) { var c = menu.querySelector('[aria-current]') || menu.querySelector('a'); c.focus(); }
  }
  lbtn.addEventListener('click', function (e) { e.stopPropagation(); openMenu(menu.hidden); });
  menu.addEventListener('click', function (e) {
    var a = e.target.closest('a[data-lang]'); if (!a) return;
    store(a.getAttribute('data-lang'));
    if (location.hash) a.setAttribute('href', a.getAttribute('href').split('#')[0] + location.hash);
  });
  menu.addEventListener('keydown', function (e) {
    var items = Array.prototype.slice.call(menu.querySelectorAll('a')), i = items.indexOf(document.activeElement);
    if (e.key === 'ArrowDown') { e.preventDefault(); items[(i + 1) % items.length].focus(); }
    if (e.key === 'ArrowUp') { e.preventDefault(); items[(i - 1 + items.length) % items.length].focus(); }
  });
  document.addEventListener('click', function () { openMenu(false); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape' && !menu.hidden) { openMenu(false); lbtn.focus(); } });

  window.LTA = { t: t, edition: edition, base: BASE, lang: function () { return cur; },
                 onChange: function (f) { listeners.push(f); } };
})();
