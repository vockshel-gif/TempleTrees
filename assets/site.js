/* Templetree International — concept prototype.
   Builds the shared header, menu and footer, and runs the small animations. */
(function () {
  'use strict';

  var PHONE = '94777757174';
  var WA_TEXT = encodeURIComponent('Hello, I would like to begin a conversation about my property.');
  var WA_URL = 'https://wa.me/' + PHONE + '?text=' + WA_TEXT;
  var page = document.body.getAttribute('data-page') || '';
  var overHero = document.body.hasAttribute('data-over-hero');
  var root = document.documentElement;
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- opening loader: the temple tree grows, leaf by leaf ----------
     Plays on the home page, and on whichever page a visitor opens first.
     The tree is a vector redraw of the Templetree mark. */
  var loaderActive = root.classList.contains('tt-loading');
  if (loaderActive) {
    // base x, base y, angle, length, width, growth order, gold
    var LEAVES = [
      [26.5, 63.9, -90, 22, 10.6, 0], [76.5, 63.9, 90, 22, 10.6, 0],
      [43.01, 73.68, -154.6, 21.2, 11, 1], [59.99, 73.68, 154.6, 21.2, 11, 1],
      [32.04, 71.25, -137.8, 20.8, 11.1, 2], [70.96, 71.25, 137.8, 20.8, 11.1, 2],
      [50.42, 64.62, -45, 19.7, 10.5, 3], [52.58, 64.62, 45, 19.7, 10.5, 3],
      [32.09, 59.33, -33.8, 21, 11.1, 4], [70.91, 59.33, 33.8, 21, 11.1, 4],
      [40.61, 43.38, -35.1, 20, 10.7, 5], [62.39, 43.38, 35.1, 20, 10.7, 5],
      [51.5, 26.9, 0, 22, 10.9, 6],
      [51.5, 53.9, 0, 23, 11.8, 7, 1]
    ];
    var TRUNK = 'M26 62.3L46.5 64.6Q51 65 51 68L51 194.5L37 194.5Q46.2 193 46.4 182L46.4 70.2Q46.1 68.2 44 68L26 65.4Z';
    var leaves = LEAVES.map(function (l) {
      var c = (l[4] / 1.5).toFixed(2), a = (-0.18 * l[3]).toFixed(2), b = (-0.82 * l[3]).toFixed(2);
      var sway = l[2] < 0 ? -16 : l[2] > 0 ? 16 : 0;
      return '<g transform="translate(' + l[0] + ' ' + l[1] + ') rotate(' + l[2] + ')"><path class="lf' + (l[6] ? ' gold' : '') +
        '" style="--i:' + l[5] + ';--s:' + sway + 'deg" d="M0 0C' + c + ' ' + a + ' ' + c + ' ' + b + ' 0 ' + (-l[3]) +
        'C-' + c + ' ' + b + ' -' + c + ' ' + a + ' 0 0Z"/></g>';
    }).join('');
    var loader = document.createElement('div');
    loader.className = 'loader';
    loader.setAttribute('aria-hidden', 'true');
    loader.innerHTML = '<svg viewBox="0 0 103 199">' +
      '<g class="trunk"><path d="' + TRUNK + '"/><path d="' + TRUNK + '" transform="matrix(-1 0 0 1 103 0)"/></g>' +
      leaves + '</svg><div class="loader-word">TEMPLETREE<small>INTERNATIONAL</small></div>';
    document.body.appendChild(loader);
    root.classList.add('tt-busy');
    root.classList.remove('tt-loading');
    try { sessionStorage.setItem('tt-seen', '1'); } catch (e) { /* private mode */ }

    var started = Date.now(), minTime = reduce ? 900 : 2700, finished = false;
    var finish = function () {
      if (finished) return;
      finished = true;
      loader.classList.add('out');
      root.classList.remove('tt-busy');
      setTimeout(function () { window.dispatchEvent(new Event('tt-loaded')); }, 250);
      setTimeout(function () { loader.parentNode && loader.parentNode.removeChild(loader); }, 1100);
    };
    var whenReady = function () { setTimeout(finish, Math.max(0, minTime - (Date.now() - started))); };
    if (document.readyState === 'complete') whenReady(); else window.addEventListener('load', whenReady);
    setTimeout(finish, 6000);                 // never hold the page longer than this
    loader.addEventListener('click', finish); // a tap skips it
  }

  var WA_ICON = '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2z"/>' +
    '<path fill="#25D366" d="M8.6 7.3c.2-.4.5-.4.8-.4h.6c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.5.7c-.1.2-.2.3 0 .6.5.9 1.2 1.6 2 2.1.3.2.5.2.6 0l.7-.8c.2-.2.4-.2.6-.1l1.8.9c.3.1.4.3.4.5 0 .5-.2 1.4-1 1.8-.7.4-1.6.5-3.2-.2-2-.9-3.5-2.8-4-3.6-.4-.7-.9-1.8-.5-3z"/></svg>';

  var NAV = [
    { href: 'index.html#who', label: 'Who we are', key: '' },
    { href: 'index.html#pillars', label: 'What we do', key: 'turnaround' },
    { href: 'sathwik.html', label: 'Sathwik', key: 'sathwik' },
    { href: 'portfolio.html', label: 'Portfolio', key: 'portfolio' },
    { href: 'team.html', label: 'Team', key: 'team' }
  ];

  function brand() {
    return '<a class="brand" href="index.html" aria-label="Templetree International, home">' +
      '<img class="on-dark-logo" src="assets/img/logo.png" alt="" width="26" height="50">' +
      '<img class="on-light" src="assets/img/logo-dark.png" alt="" width="26" height="50">' +
      '<span class="rule"></span><span class="word">TEMPLETREE<small>INTERNATIONAL</small></span></a>';
  }
  function lang() {
    return '<div class="lang" role="group" aria-label="Language">' +
      '<button type="button" aria-pressed="true">EN</button>' +
      '<button type="button" aria-pressed="false" data-lang="Thai">TH</button>' +
      '<button type="button" aria-pressed="false" data-lang="Vietnamese">VI</button></div>';
  }

  /* ---------- concept ribbon + header ---------- */
  var links = NAV.map(function (n) {
    return '<a href="' + n.href + '"' + (n.key && n.key === page ? ' aria-current="page"' : '') + '>' + n.label + '</a>';
  }).join('');

  var top = document.createElement('div');
  top.innerHTML =
    '<div class="concept"><b>CONCEPT</b> A website prototype prepared by Vikum Devinda for Templetree International. Not the live site.</div>' +
    '<header class="site-header' + (overHero ? ' over' : '') + '"><div class="wrap nav">' + brand() +
    '<nav class="links" aria-label="Main">' + links + '</nav>' +
    '<div class="nav-right">' + lang() + '<a class="btn" href="contact.html">Begin a conversation</a></div>' +
    '<button class="burger" type="button" aria-label="Open menu" aria-expanded="false"><i></i><i></i><i></i></button>' +
    '</div></header>' +
    '<div class="menu" id="menu" aria-hidden="true"><div class="nav">' + brand().replace('class="brand"', 'class="brand" style="color:var(--lime)"') +
    '<button class="burger close-x" type="button" aria-label="Close menu"><i></i><i></i><i></i></button></div><ul>' +
    NAV.concat([{ href: 'contact.html', label: 'Contact' }]).map(function (n, i) {
      return '<li><a href="' + n.href + '">' + n.label + '<small>0' + (i + 1) + '</small></a></li>';
    }).join('') +
    '</ul>' + lang() + '<a class="btn light block" href="contact.html">Begin a conversation</a></div>';
  // ribbon first, then header, then the (hidden) phone menu
  var ribbon = top.querySelector('.concept'), header = top.querySelector('.site-header'), menu = top.querySelector('.menu');
  document.body.insertBefore(menu, document.body.firstChild);
  document.body.insertBefore(header, document.body.firstChild);
  document.body.insertBefore(ribbon, document.body.firstChild);

  /* ---------- footer + WhatsApp ---------- */
  var foot = document.createElement('footer');
  foot.className = 'site-footer';
  foot.innerHTML = '<div class="wrap"><div class="top">' +
    '<div>' + brand().replace('<img class="on-light" src="assets/img/logo-dark.png" alt="" width="26" height="50">', '') +
    '<p style="margin-top:22px;max-width:300px">A wellness-based hospitality management and consultancy company, founded in Colombo and working across Sri Lanka, Thailand and Vietnam.</p></div>' +
    '<div><h4>What we do</h4><ul>' +
    '<li><a href="#" data-demo="the Management page">Management</a></li>' +
    '<li><a href="#" data-demo="the Projects page">Projects</a></li>' +
    '<li><a href="turnaround.html">Turnaround</a></li>' +
    '<li><a href="#" data-demo="the Consultancy page">Consultancy</a></li>' +
    '<li><a href="sathwik.html">Sathwik wellness</a></li></ul></div>' +
    '<div><h4>Templetree</h4><ul>' +
    '<li><a href="index.html#who">Who we are</a></li>' +
    '<li><a href="index.html#philosophy">Our philosophy</a></li>' +
    '<li><a href="index.html#approach">How we work</a></li>' +
    '<li><a href="portfolio.html">Portfolio</a></li>' +
    '<li><a href="team.html">The team</a></li></ul></div>' +
    '<div><h4>Contact</h4><ul>' +
    '<li><a href="mailto:ceo@templetreeint.com">ceo@templetreeint.com</a></li>' +
    '<li><a href="tel:+' + PHONE + '">+94 777 757 174</a></li>' +
    '<li><a href="' + WA_URL + '" target="_blank" rel="noopener">WhatsApp</a></li>' +
    '<li><a href="contact.html">Begin a conversation</a></li></ul></div>' +
    '</div><div class="base"><span>&copy; 2026 Templetree International</span>' +
    '<span>Sri Lanka &nbsp;&middot;&nbsp; Thailand &nbsp;&middot;&nbsp; Vietnam</span></div></div>';
  document.body.appendChild(foot);

  var wa = document.createElement('a');
  wa.className = 'wa-float';
  wa.href = WA_URL; wa.target = '_blank'; wa.rel = 'noopener';
  wa.setAttribute('aria-label', 'Message us on WhatsApp');
  wa.innerHTML = WA_ICON;
  document.body.appendChild(wa);
  document.querySelectorAll('[data-wa]').forEach(function (a) { a.href = WA_URL; a.target = '_blank'; a.rel = 'noopener'; });

  /* ---------- toast for parts not built in the prototype ---------- */
  var toast = document.createElement('div');
  toast.className = 'toast'; toast.setAttribute('role', 'status');
  document.body.appendChild(toast);
  var tt;
  function say(msg) {
    toast.innerHTML = '<span class="leaf gold"></span><span>' + msg + '</span>';
    toast.classList.add('show');
    clearTimeout(tt); tt = setTimeout(function () { toast.classList.remove('show'); }, 4200);
  }
  document.addEventListener('click', function (e) {
    var d = e.target.closest('[data-demo]');
    if (d) { e.preventDefault(); say('In the full website, this opens ' + d.getAttribute('data-demo') + '.'); return; }
    var l = e.target.closest('[data-lang]');
    if (l) { say('The ' + l.getAttribute('data-lang') + ' version of every page goes here, once the translations are ready.'); return; }

    /* a soft fade to the next page */
    var a = e.target.closest('a[href]');
    if (!a || reduce || e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    if (a.target === '_blank' || a.hasAttribute('download')) return;
    var url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/\.html$|\/$/.test(url.pathname)) return;
    if (url.pathname === location.pathname && url.hash) return; // same page, just scrolling
    e.preventDefault();
    root.classList.add('tt-leave');
    setTimeout(function () { location.href = url.href; }, 330);
    setTimeout(function () { root.classList.remove('tt-leave'); }, 2500);
  });
  window.addEventListener('pageshow', function (e) { if (e.persisted) root.classList.remove('tt-leave'); });

  /* ---------- header behaviour ---------- */
  if (overHero) {
    var onScroll = function () { header.classList.toggle('stuck', window.scrollY > 80); };
    window.addEventListener('scroll', onScroll, { passive: true }); onScroll();
  }
  var burger = header.querySelector('.burger');
  var closeX = menu.querySelector('.close-x');
  function setMenu(open) {
    if (open === menu.classList.contains('open')) return;
    if (open) {
      // line the menu's own row up with the header, so the three lines turn into the X right where they were
      menu.style.paddingTop = Math.max(0, header.getBoundingClientRect().top) + 'px';
    }
    menu.classList.toggle('open', open);
    menu.setAttribute('aria-hidden', String(!open));
    burger.setAttribute('aria-expanded', String(open));
    document.body.style.overflow = open ? 'hidden' : '';
    (open ? closeX : burger).focus({ preventScroll: true });
  }
  burger.addEventListener('click', function () { setMenu(true); });
  closeX.addEventListener('click', function () { setMenu(false); });
  menu.querySelectorAll('ul a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
  document.addEventListener('keydown', function (e) { if (e.key === 'Escape') setMenu(false); });

  /* ---------- reveal, curtain photographs, count-up ---------- */
  function fmt(v, dec) {
    return Number(v).toLocaleString('en-GB', { minimumFractionDigits: dec, maximumFractionDigits: dec });
  }
  function countUp(el) {
    var end = parseFloat(el.getAttribute('data-count')), dec = +(el.getAttribute('data-decimals') || 0);
    var pre = el.getAttribute('data-prefix') || '', suf = el.getAttribute('data-suffix') || '';
    if (reduce) { el.textContent = pre + fmt(end, dec) + suf; return; }
    var t0 = null, dur = 1800;
    function step(t) {
      if (!t0) t0 = t;
      var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
      el.textContent = pre + fmt(end * e, dec) + suf;
      if (p < 1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }
  document.querySelectorAll('[data-count]').forEach(function (el) {
    var dec = +(el.getAttribute('data-decimals') || 0);
    el.textContent = (el.getAttribute('data-prefix') || '') + fmt(0, dec) + (el.getAttribute('data-suffix') || '');
  });

  var onSeen = [];
  var io = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (!en.isIntersecting) return;
      var el = en.target;
      if (el.classList.contains('reveal') || el.classList.contains('unveil')) el.classList.add('in');
      if (el.hasAttribute('data-count')) countUp(el);
      onSeen.forEach(function (h) { if (h.el === el) h.fn(); });
      io.unobserve(el);
    });
  }, { threshold: 0.18, rootMargin: '0px 0px -40px 0px' }) : null;

  function startReveals() {
    document.querySelectorAll('.reveal, .unveil, [data-count]').forEach(function (el) {
      if (io) io.observe(el); else { el.classList.add('in'); if (el.hasAttribute('data-count')) countUp(el); }
    });
    onSeen.forEach(function (h) { if (io) io.observe(h.el); else h.fn(); });
  }
  function whenSeen(el, fn) { onSeen.push({ el: el, fn: fn }); }

  /* ---------- the real map ----------
     A real map of Asia (OpenStreetMap data, drawn with MapLibre), recoloured to the brand:
     light brown land, dark brown sea, faint borders, English names, nothing else.
     The drawn map stays underneath, so if the map cannot load (offline) the page still works. */
  var MAP_JS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.js';
  var MAP_CSS = 'https://unpkg.com/maplibre-gl@4.7.1/dist/maplibre-gl.css';
  var MAP_STYLE = 'https://tiles.openfreemap.org/styles/positron';
  var MAPC = { land: '#D3C2A2', sea: '#33241E', border: '#8C6F5A', label: '#4A3128', water: '#A08A72' };
  var OVERVIEW = [[77, 3.5], [112, 24]];
  var libQueue = null, stylePromise = null;

  function needMapLib(cb) {
    if (window.maplibregl) { cb(); return; }
    if (libQueue) { libQueue.push(cb); return; }
    libQueue = [cb];
    var l = document.createElement('link'); l.rel = 'stylesheet'; l.href = MAP_CSS; document.head.appendChild(l);
    var s = document.createElement('script'); s.src = MAP_JS; s.async = true;
    s.onload = function () { libQueue.forEach(function (f) { f(); }); };
    document.head.appendChild(s);
  }
  function themeStyle(st) {
    var name = ['coalesce', ['get', 'name:en'], ['get', 'name_en'], ['get', 'name:latin'], ['get', 'name']];
    st.layers = st.layers.filter(function (l) {
      var src = l['source-layer'] || '';
      if (l.type === 'background') { l.paint = { 'background-color': MAPC.land }; return true; }
      // only the sea: lakes, tanks and rivers are left out, so each island is one clean silhouette
      if (src === 'water' && l.type === 'fill') {
        l.filter = ['==', ['get', 'class'], 'ocean'];
        l.paint = { 'fill-color': MAPC.sea, 'fill-antialias': true };
        return true;
      }
      if (src === 'boundary' && l.type === 'line' && !/_3|_4|state|sub|province|region/i.test(l.id)) {
        l.paint = Object.assign({}, l.paint, { 'line-color': MAPC.border, 'line-opacity': ['case', ['==', ['get', 'maritime'], 1], 0, 0.85] });
        return true;
      }
      if (src === 'place' && l.type === 'symbol' && /country/i.test(l.id)) {
        l.layout = Object.assign({}, l.layout, { 'text-field': name, 'text-transform': 'uppercase', 'text-letter-spacing': 0.28 });
        l.paint = { 'text-color': MAPC.label, 'text-halo-color': 'rgba(211,194,162,.85)', 'text-halo-width': 1.2 };
        l.maxzoom = 5.2;
        return true;
      }
      if (src === 'water_name' && l.type === 'symbol') {
        l.filter = ['in', ['get', 'class'], ['literal', ['ocean', 'sea', 'bay', 'gulf', 'strait']]];
        l.layout = Object.assign({}, l.layout, { 'text-field': name });
        l.paint = { 'text-color': MAPC.water, 'text-halo-width': 0 };
        return true;
      }
      return false; // roads, towns, buildings, parks: left out for a calm map
    });
    return st;
  }
  function getStyle() {
    if (!stylePromise) {
      stylePromise = fetch(MAP_STYLE).then(function (r) { if (!r.ok) throw new Error('style'); return r.json(); }).then(themeStyle);
    }
    return stylePromise;
  }
  function createMap(holder, opts, ready) {
    needMapLib(function () {
      getStyle().then(function (style) {
        var map;
        try {
          var own = JSON.parse(JSON.stringify(style));
          if (opts.quiet) own.layers = own.layers.filter(function (l) { return l['source-layer'] !== 'place'; });
          map = new maplibregl.Map({
            container: holder, style: own,
            bounds: opts.bounds || OVERVIEW, fitBoundsOptions: { padding: 24 },
            interactive: !!opts.interactive, cooperativeGestures: !!opts.interactive,
            dragRotate: false, pitchWithRotate: false, touchPitch: false, renderWorldCopies: false,
            attributionControl: { compact: true }, minZoom: 2.5, maxZoom: 11
          });
        } catch (e) { return; } // no WebGL: the drawn map stays
        if (opts.interactive) {
          map.addControl(new maplibregl.NavigationControl({ showCompass: false }), 'top-right');
          if (map.touchZoomRotate) map.touchZoomRotate.disableRotation();
        }
        map.on('load', function () {
          var at = holder.querySelector('.maplibregl-ctrl-attrib');
          if (at) at.classList.remove('maplibregl-compact-show');
          holder.parentNode.classList.add('real');
          ready(map);
        });
      }).catch(function () { /* offline: the drawn map stays */ });
    });
  }
  function marker(tag, label, extra) {
    var e = document.createElement(tag);
    e.className = 'mk' + (extra || '');
    e.innerHTML = '<span class="dot"></span>' + (label ? '<span class="lbl">' + label + '</span>' : '');
    return e;
  }
  function pinTo(map, el, lngLat, left) {
    return new maplibregl.Marker({ element: el, anchor: left ? 'right' : 'left', offset: [left ? 9 : -9, 0] }).setLngLat(lngLat).addTo(map);
  }
  // start loading a little before the map scrolls into view
  function whenNear(el, fn) {
    if (!('IntersectionObserver' in window)) { fn(); return; }
    var o = new IntersectionObserver(function (es) {
      if (es.some(function (x) { return x.isIntersecting; })) { o.disconnect(); fn(); }
    }, { rootMargin: '600px 0px' });
    o.observe(el);
  }

  /* ---------- Home: the small map ---------- */
  var homeMap = document.querySelector('[data-home-map]');
  if (homeMap) {
    whenNear(homeMap, function () {
      // the small map names our three countries on its pins, so the map's own country names are left out
      createMap(homeMap.querySelector('.atlas-real'), { bounds: [[76.5, 3.5], [118, 22.5]], quiet: true }, function (map) {
        [['Sri Lanka', 'Sri Lanka &middot; 6', 'sri-lanka', [80.75, 7.55], 0],
         ['Thailand', 'Thailand &middot; 5', 'thailand', [100.3, 13.2], 1],
         ['Vietnam', 'Vietnam &middot; 3', 'vietnam', [107.2, 11.2], 0]].forEach(function (c) {
          var a = marker('a', c[1], ' on' + (c[4] ? ' left' : ''));
          a.href = 'portfolio.html#' + c[2]; a.setAttribute('aria-label', c[0] + ', ' + c[1].split(';')[1].trim() + ' projects');
          pinTo(map, a, c[3], c[4]);
        });
        [['Laos', [103.6, 18.9]], ['Cambodia', [104.9, 12.7]]].forEach(function (c) {
          var a = marker('a', '', ' hollow'); a.href = 'portfolio.html#next'; a.setAttribute('aria-label', c[0] + ', a desired destination');
          pinTo(map, a, c[1], false);
        });
      });
    });
  }

  /* ---------- Portfolio: the map holds still while the projects scroll past ----------
     Every country is written into the list, one after another. As the page scrolls, the project
     crossing the focus line is highlighted with its pin, and the map glides to each new country. */
  var atlas = document.querySelector('[data-atlas]');
  var dataEl = document.getElementById('atlas-data');
  if (atlas && dataEl) {
    var DATA = JSON.parse(dataEl.textContent);
    var ORDER = Object.keys(DATA);
    var IDS = { sl: 'sri-lanka', th: 'thailand', vn: 'vietnam', next: 'next' };
    var side = atlas.querySelector('.atlas-side');
    var stage = atlas.querySelector('.atlas-stage');
    var pins = atlas.querySelectorAll('.pin button');
    var tabs = atlas.querySelectorAll('.atlas-tabs button');
    var list = atlas.querySelector('.atlas-list');
    var current = null, realMap = null, places = {}, activeLi = null, zoomedIn = false;
    var esc = function (s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); };

    list.innerHTML = ORDER.map(function (key) {
      var c = DATA[key], h = '<section class="country" id="' + IDS[key] + '" data-country="' + key + '">';
      h += '<div class="atlas-head"><h3>' + esc(c.name) + '</h3><span class="count">' + esc(c.count) + '</span></div>';
      if (c.photos && c.photos.length) {
        h += '<div class="atlas-photos">' + c.photos.map(function (p) {
          return '<img src="assets/img/' + esc(p) + '" alt="From the ' + esc(c.name) + ' portfolio" loading="lazy">';
        }).join('') + '</div>';
      }
      if (c.intro) h += '<p class="lead" style="margin-top:24px">' + esc(c.intro) + '</p>';
      if (c.projects && c.projects.length) {
        h += '<ul class="projects">' + c.projects.map(function (p) {
          var at = p[3] ? ' data-place="' + esc(key + '|' + p[3]) + '" tabindex="0" role="button" aria-label="' + esc(p[0] + ', show ' + p[3] + ' on the map') + '"' : '';
          return '<li' + at + '><span class="leaf"></span><h4>' + esc(p[0]) + '</h4><p>' + esc(p[1]) +
            (p[3] ? ' <span class="where">' + esc(p[3]) + '</span>' : '') + '</p><p class="did">' + esc(p[2]) + '</p></li>';
        }).join('') + '</ul>';
      }
      if (c.cta) h += '<a class="arrow-link" href="contact.html" style="margin-top:32px">' + esc(c.cta) + ' <span aria-hidden="true">&rarr;</span></a>';
      return h + '</section>';
    }).join('');
    var sections = list.querySelectorAll('.country');

    var wide = function () { return window.innerWidth >= 1000; };
    // where the eye is: middle of the screen on a computer, just under the map on a phone
    var focusLine = function () { return wide() ? window.innerHeight * 0.45 : 76 + side.offsetHeight + 70; };
    var markPins = function () {
      var k = activeLi ? activeLi.getAttribute('data-place') : null;
      Object.keys(places).forEach(function (p) {
        places[p].el.classList.toggle('on', places[p].country === current);
        places[p].el.classList.toggle('hl', p === k);
      });
    };
    var fly = function (key, instant) {
      if (!realMap || !key) return;
      var pad = realMap.getContainer().offsetWidth < 500 ? 22 : 44;
      realMap.fitBounds(DATA[key].bounds, { padding: pad, duration: reduce || instant ? 0 : 1900, essential: true, maxZoom: 8.6 });
    };
    var setCountry = function (key) {
      if (key === current) return;
      current = key;
      var c = DATA[key];
      tabs.forEach(function (b) { b.setAttribute('aria-current', String(b.getAttribute('data-country') === key)); });
      pins.forEach(function (b) { b.setAttribute('aria-pressed', String(b.getAttribute('data-country') === key)); });
      sections.forEach(function (s) { s.classList.toggle('active', s.getAttribute('data-country') === key); });
      atlas.classList.toggle('show-next', key === 'next');
      stage.style.setProperty('--ox', c.x); stage.style.setProperty('--oy', c.y); stage.style.setProperty('--z', c.z);
      zoomedIn = false;
      fly(key);
      markPins();
      if (!wide()) { // keep the current country's button in sight in the sideways row
        var tb = side.querySelector('.atlas-tabs [data-country="' + key + '"]');
        if (tb) tb.parentNode.scrollTo({ left: tb.offsetLeft - 20, behavior: reduce ? 'auto' : 'smooth' });
      }
    };
    var setActive = function (li) {
      if (li === activeLi) return;
      if (activeLi) activeLi.classList.remove('hl');
      activeLi = li;
      if (li) li.classList.add('hl');
      if (zoomedIn) { zoomedIn = false; fly(current); } // after a close-up, step back out to the country
      markPins();
    };

    // as the page scrolls, whatever crosses the focus line leads
    var steps = [];
    sections.forEach(function (s) {
      var key = s.getAttribute('data-country');
      steps.push({ el: s.querySelector('.atlas-head'), key: key, li: null });
      s.querySelectorAll('.projects li').forEach(function (li) { steps.push({ el: li, key: key, li: li }); });
    });
    var ticking = false;
    var follow = function () {
      ticking = false;
      var y = focusLine(), r = atlas.getBoundingClientRect();
      if (r.top > y || r.bottom < 0) return; // not there yet
      var step = steps[0];
      for (var i = 0; i < steps.length; i++) {
        if (steps[i].el.getBoundingClientRect().top <= y) step = steps[i]; else break;
      }
      setCountry(step.key);
      setActive(step.li);
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(follow); } }, { passive: true });
    window.addEventListener('resize', follow);
    window.addEventListener('load', follow);

    var scrollToEl = function (el, y) {
      window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - y, behavior: reduce ? 'auto' : 'smooth' });
    };
    var toCountry = function (key) {
      var s = list.querySelector('[data-country="' + key + '"]');
      if (s) scrollToEl(s, wide() ? 130 : 76 + side.offsetHeight + 24);
    };
    var toPlace = function (k) {
      var li = list.querySelector('li[data-place="' + k.replace(/"/g, '\\"') + '"]');
      if (li) scrollToEl(li, focusLine() - 12);
    };
    tabs.forEach(function (b) { b.addEventListener('click', function () { toCountry(b.getAttribute('data-country')); }); });
    pins.forEach(function (b) { b.addEventListener('click', function () { toCountry(b.getAttribute('data-country')); }); });

    // a project in the list: glide in close to its town
    var goTo = function (li) {
      var k = li.getAttribute('data-place'), p = places[k];
      if (li.closest('.country').getAttribute('data-country') !== current) { toPlace(k); return; } // another country: bring it into focus first
      setActive(li);
      if (realMap && p) {
        realMap.flyTo({ center: p.lngLat, zoom: Math.max(realMap.getZoom() + 1.2, 8.2), duration: reduce ? 0 : 1500, essential: true });
        zoomedIn = true;
      }
    };
    list.addEventListener('click', function (e) { var li = e.target.closest('li[data-place]'); if (li) goTo(li); });
    list.addEventListener('keydown', function (e) {
      var li = e.target.closest('li[data-place]');
      if (li && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); goTo(li); }
    });

    whenNear(atlas, function () {
      createMap(atlas.querySelector('.atlas-real'), { interactive: true }, function (map) {
        realMap = map;
        ORDER.forEach(function (key) {
          (DATA[key].projects || []).forEach(function (p) {
            if (!p[3]) return;
            var k = key + '|' + p[3];
            if (places[k]) { places[k].count++; return; }
            var el = marker('button', esc(p[3]), p[6] === 'l' ? ' left' : '');
            el.type = 'button';
            el.addEventListener('click', function (e) { e.stopPropagation(); toPlace(k); }); // a pin brings its project into view
            places[k] = { el: el, country: key, lngLat: [p[4], p[5]], count: 1 };
            pinTo(map, el, [p[4], p[5]], p[6] === 'l');
          });
          (DATA[key].places || []).forEach(function (p) {
            var el = marker('button', '', ' hollow');
            el.type = 'button';
            el.addEventListener('click', function (e) { e.stopPropagation(); toCountry(key); });
            places[key + '|' + p[0]] = { el: el, country: key, lngLat: [p[1], p[2]], count: 0 };
            pinTo(map, el, [p[1], p[2]], false);
          });
        });
        Object.keys(places).forEach(function (k) {
          var p = places[k];
          p.el.setAttribute('aria-label', k.split('|')[1] + (p.count > 1 ? ', ' + p.count + ' projects' : p.count ? ', 1 project' : ', a desired destination'));
        });
        fly(current, true);
        markPins();
      });
    });
    follow();
  }

  /* ---------- Sathwik: the journey line fills as you read ---------- */
  var journey = document.querySelector('.journey');
  if (journey) {
    var stagesJ = journey.querySelectorAll('.stage');
    var ticking = false;
    var update = function () {
      ticking = false;
      var r = journey.getBoundingClientRect(), mark = window.innerHeight * 0.62;
      var p = Math.max(0, Math.min(1, (mark - r.top) / r.height));
      journey.style.setProperty('--p', p.toFixed(3));
      stagesJ.forEach(function (s) { s.classList.toggle('lit', s.getBoundingClientRect().top < mark); });
    };
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(update); } }, { passive: true });
    window.addEventListener('resize', update);
    update();
  }

  /* ---------- Sathwik: the one-minute breather ---------- */
  var breatherButtons = document.querySelectorAll('[data-breather]');
  if (breatherButtons.length || (page === 'sathwik' && location.hash === '#breathe')) setupBreather(breatherButtons);

  // wait for the loader to lift, so the page's own animations are seen
  if (loaderActive) window.addEventListener('tt-loaded', startReveals, { once: true }); else startReveals();

  /* Six slow breaths, in for 4 seconds and out for 6, with a ring that grows and
     shrinks and soft sound made in the browser. The sound only begins when the
     visitor presses a button. sathwik.html#breathe opens it ready to begin,
     so the breather can be shared as a link of its own. */
  function setupBreather(buttons) {
    var IN = 4, OUT = 6, BREATHS = 6, SETTLE = 4.5;
    var shell = document.createElement('div');
    shell.className = 'breather on-dark';
    shell.hidden = true;
    shell.setAttribute('role', 'dialog');
    shell.setAttribute('aria-modal', 'true');
    shell.setAttribute('aria-label', 'A one-minute breather');
    shell.innerHTML =
      '<div class="breather-back" aria-hidden="true"><img src="assets/img/forest-bath.jpg" alt=""></div>' +
      '<div class="breather-bar">' +
        '<button type="button" class="breather-sound" aria-pressed="true"><span class="dot" aria-hidden="true"></span><span class="lbl">Sound on</span></button>' +
        '<button type="button" class="breather-close">End <span aria-hidden="true">&times;</span></button>' +
      '</div>' +
      '<div class="breather-stage"><div class="breather-ring" aria-hidden="true"></div>' +
        '<div class="breather-words"><p class="breather-cue" aria-live="polite"></p><p class="breather-sub"></p></div></div>' +
      '<div class="breather-progress" aria-hidden="true"><i></i></div>' +
      '<div class="breather-panel" data-panel="ready" hidden>' +
        '<span class="leaf gold lg"></span>' +
        '<p class="breather-title">A moment to breathe.</p>' +
        '<p class="breather-text">Six slow breaths with soft sound, about one minute. Find a comfortable seat, and close your eyes if you wish.</p>' +
        '<div class="breather-actions"><button type="button" class="btn light" data-begin>Begin</button></div>' +
      '</div>' +
      '<div class="breather-panel" data-panel="done" hidden>' +
        '<span class="leaf gold lg"></span>' +
        '<p class="breather-title">That was one minute of Sathwik.</p>' +
        '<p class="breather-text">Now imagine your guests beginning each day like this, guided by our practitioners, inside your own property.</p>' +
        '<div class="breather-actions"><a class="btn light" href="contact.html?interest=sathwik">Bring Sathwik to your property</a>' +
          '<button type="button" class="btn line-light" data-begin>Breathe again</button></div>' +
        '<button type="button" class="breather-share">Share this breather</button>' +
      '</div>';
    document.body.appendChild(shell);

    var ringEl = shell.querySelector('.breather-ring'), cue = shell.querySelector('.breather-cue'), sub = shell.querySelector('.breather-sub');
    var bar = shell.querySelector('.breather-progress i'), soundBtn = shell.querySelector('.breather-sound');
    var closeBtn = shell.querySelector('.breather-close'), shareBtn = shell.querySelector('.breather-share');
    var timers = [], sound = null, soundOn = true, lastFocus = null;

    var later = function (secs, fn) { timers.push(setTimeout(fn, secs * 1000)); };
    var say = function (el, text) {
      if (el.textContent === text) return;
      el.classList.add('fade');
      timers.push(setTimeout(function () { el.textContent = text; el.classList.remove('fade'); }, 320));
    };
    var showPanel = function (name) {
      shell.classList.toggle('is-ready', name === 'ready');
      shell.classList.toggle('is-done', name === 'done');
      shell.querySelectorAll('.breather-panel').forEach(function (p) { p.hidden = p.getAttribute('data-panel') !== name; });
    };
    var breathe = function (inhale, secs) {
      ringEl.style.transitionDuration = secs + 's';
      shell.classList.toggle('inhale', inhale);
    };
    var halt = function () {
      timers.forEach(clearTimeout); timers = [];
      if (sound) { sound.close(); sound = null; }
    };

    var begin = function () {
      halt();
      showPanel(null);
      shell.classList.remove('inhale');
      ringEl.style.transitionDuration = '1.2s';
      bar.style.transition = 'none'; bar.style.transform = 'scaleX(0)';
      cue.classList.remove('fade'); sub.classList.remove('fade');
      cue.textContent = 'Settle in'; sub.textContent = 'Let your shoulders soften';
      // the whole minute of sound is laid out in one go, on the sound's own clock
      sound = makeBreathSound();
      if (sound) { sound.setOn(soundOn); sound.plan(SETTLE, BREATHS, IN, OUT); }
      var cycle = IN + OUT, total = BREATHS * cycle;
      later(SETTLE, function () { bar.style.transition = 'transform ' + total + 's linear'; bar.style.transform = 'scaleX(1)'; });
      for (var i = 0; i < BREATHS; i++) (function (n) {
        var t = SETTLE + n * cycle;
        later(t, function () {
          say(cue, 'Breathe in'); say(sub, 'Breath ' + (n + 1) + ' of ' + BREATHS);
          breathe(true, IN);
        });
        later(t + IN, function () { say(cue, 'Breathe out'); breathe(false, OUT); });
      })(i);
      later(SETTLE + total, function () { say(cue, 'Rest here'); say(sub, ''); });
      later(SETTLE + total + 4, function () {
        showPanel('done');
        shell.querySelector('[data-panel=done] .btn').focus({ preventScroll: true });
      });
    };

    var open = function (startNow) {
      lastFocus = document.activeElement;
      shell.hidden = false;
      root.classList.add('tt-breathing');
      requestAnimationFrame(function () { requestAnimationFrame(function () { shell.classList.add('show'); }); });
      if (startNow) { begin(); closeBtn.focus({ preventScroll: true }); }
      else { showPanel('ready'); shell.querySelector('[data-panel=ready] [data-begin]').focus({ preventScroll: true }); }
    };
    var close = function () {
      halt();
      shell.classList.remove('show', 'inhale');
      root.classList.remove('tt-breathing');
      setTimeout(function () { if (!shell.classList.contains('show')) shell.hidden = true; }, 800);
      if (location.hash === '#breathe' && history.replaceState) history.replaceState(null, '', location.pathname + location.search);
      if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
    };

    buttons.forEach(function (b) { b.addEventListener('click', function () { open(true); }); });
    shell.querySelectorAll('[data-begin]').forEach(function (b) {
      b.addEventListener('click', function () { begin(); closeBtn.focus({ preventScroll: true }); });
    });
    closeBtn.addEventListener('click', close);
    soundBtn.addEventListener('click', function () {
      soundOn = !soundOn;
      soundBtn.setAttribute('aria-pressed', String(soundOn));
      soundBtn.querySelector('.lbl').textContent = soundOn ? 'Sound on' : 'Sound off';
      if (sound) sound.setOn(soundOn);
    });
    shareBtn.addEventListener('click', function () {
      var url = location.href.split('#')[0] + '#breathe';
      if (navigator.share) { navigator.share({ title: 'A one-minute breather · Sathwik', url: url }).catch(function () {}); return; }
      if (navigator.clipboard) navigator.clipboard.writeText(url).then(function () {
        shareBtn.textContent = 'Link copied';
        setTimeout(function () { shareBtn.textContent = 'Share this breather'; }, 2400);
      }, function () {});
    });
    // Escape ends it; Tab stays inside while it is open
    shell.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') { close(); return; }
      if (e.key !== 'Tab') return;
      var f = [].filter.call(shell.querySelectorAll('button, a[href]'), function (el) { return el.getClientRects().length; });
      if (!f.length) return;
      if (e.shiftKey && document.activeElement === f[0]) { e.preventDefault(); f[f.length - 1].focus(); }
      else if (!e.shiftKey && document.activeElement === f[f.length - 1]) { e.preventDefault(); f[0].focus(); }
    });

    if (location.hash === '#breathe') {
      if (loaderActive) window.addEventListener('tt-loaded', function () { open(false); }, { once: true }); else open(false);
    }
  }

  /* The breather's sound, made in the browser, so there is no music file to
     license: a low drone in D that brightens with each breath in, a soft wind
     that rises and falls with it, a singing bowl at the start and the end,
     and a soft chime at each breath in.
     Every change is planned ahead in one unbroken line (plan), never
     interrupted midway: interrupting a change makes phones jump, which is
     heard as a tick. */
  function makeBreathSound() {
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    var ctx;
    // 'playback' asks phones for larger sound buffers, which avoids crackles
    try { ctx = new AC({ latencyHint: 'playback' }); } catch (e) { try { ctx = new AC(); } catch (e2) { return null; } }
    if (ctx.state === 'suspended' && ctx.resume) ctx.resume();
    var now = function () { return ctx.currentTime; };
    var sources = [], closed = false;

    var limiter = ctx.createDynamicsCompressor();
    limiter.connect(ctx.destination);
    var master = ctx.createGain(); master.gain.value = 0; master.connect(limiter);

    // a soft room, so every sound has a gentle tail
    var len = Math.floor(ctx.sampleRate * 2.4), ir = ctx.createBuffer(2, len, ctx.sampleRate);
    for (var c = 0; c < 2; c++) {
      var d = ir.getChannelData(c);
      for (var i = 0; i < len; i++) d[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / len, 3);
    }
    var room = ctx.createConvolver(); room.buffer = ir;
    var wet = ctx.createGain(); wet.gain.value = 0.3;
    room.connect(wet); wet.connect(master);
    var bus = ctx.createGain(); bus.connect(master); bus.connect(room);

    // the drone: D, the A above it and the D above that, in slightly detuned pairs so it slowly moves
    var tone = ctx.createBiquadFilter(); tone.type = 'lowpass'; tone.frequency.value = 480; tone.Q.value = 0.6;
    var drone = ctx.createGain(); drone.gain.value = 0;
    tone.connect(drone); drone.connect(bus);
    // the two highest notes are there for phone speakers, which cannot play the low ones
    [[73.42, 'sine', 0.35], [146.83, 'triangle', 0.32], [147.2, 'sine', 0.22], [220, 'triangle', 0.16], [219.6, 'sine', 0.1], [293.66, 'sine', 0.08],
     [440, 'sine', 0.05], [587.33, 'sine', 0.035]].forEach(function (v) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = v[1]; o.frequency.value = v[0]; g.gain.value = v[2];
      o.connect(g); g.connect(tone); o.start(); sources.push(o);
    });
    var lfo = ctx.createOscillator(), depth = ctx.createGain();
    lfo.frequency.value = 0.07; depth.gain.value = 60;
    lfo.connect(depth); depth.connect(tone.frequency); lfo.start(); sources.push(lfo);

    // the wind: soft brown noise; its ends are matched so the loop has no click
    var nlen = ctx.sampleRate * 6, nbuf = ctx.createBuffer(1, nlen, ctx.sampleRate), nd = nbuf.getChannelData(0), last = 0;
    for (var j = 0; j < nlen; j++) { last = (last + 0.02 * (Math.random() * 2 - 1)) / 1.02; nd[j] = last * 3.5; }
    var drift = nd[nlen - 1] - nd[0];
    for (var k = 0; k < nlen; k++) nd[k] -= drift * k / nlen;
    var noise = ctx.createBufferSource(); noise.buffer = nbuf; noise.loop = true;
    var air = ctx.createBiquadFilter(); air.type = 'bandpass'; air.frequency.value = 320; air.Q.value = 0.7;
    var wind = ctx.createGain(); wind.gain.value = 0;
    noise.connect(air); air.connect(wind); wind.connect(bus); noise.start(); sources.push(noise);

    // one note that swells in over `attack` seconds and dies away; starts and ends at silence
    var bell = function (at, freq, level, attack, decay) {
      var o = ctx.createOscillator(), g = ctx.createGain();
      o.type = 'sine'; o.frequency.value = freq;
      g.gain.setValueAtTime(0, at);
      g.gain.linearRampToValueAtTime(level, at + attack);
      g.gain.setTargetAtTime(0, at + attack, decay / 5);
      o.connect(g); g.connect(bus); o.start(at); o.stop(at + attack + decay * 1.8);
    };
    // a singing bowl in D: its overtones are not whole multiples, which is what makes it sound like a bowl
    var bowl = function (at) {
      [[1, 0.16, 9], [1.004, 0.1, 8], [2.71, 0.06, 6], [2.716, 0.04, 5.5], [5.15, 0.02, 3.5]].forEach(function (p) {
        bell(at, 293.66 * p[0], p[1], 0.03, p[2]);
      });
    };
    // a soft, round chime in D, without a hard edge
    var chime = function (at) { bell(at, 587.33, 0.05, 0.09, 3); bell(at, 880, 0.018, 0.12, 2.2); };

    return {
      // lays out the whole minute: settle in, then each breath in and out, then rest and fade away
      plan: function (settle, breaths, inS, outS) {
        var t = now() + 0.05, s = t + settle, cyc = inS + outS, end = s + breaths * cyc;
        var line = function (param, points) {
          param.setValueAtTime(points[0][1], t);
          points.forEach(function (p) { param.linearRampToValueAtTime(p[1], p[0]); });
        };
        var dg = [[t, 0], [t + 4, 0.22], [s, 0.22]], tf = [[t, 480], [s, 480]];
        var wg = [[t, 0], [t + 4, 0.025], [s, 0.025]], af = [[t, 320], [s, 320]];
        for (var n = 0; n < breaths; n++) {
          var a = s + n * cyc, b = a + inS, c = b + outS;
          dg.push([b, 0.34], [c, 0.22]); tf.push([b, 1250], [c, 480]);
          wg.push([b, 0.1], [c, 0.025]); af.push([b, 900], [c, 320]);
          chime(a);
        }
        dg.push([end + 4, 0.22], [end + 11, 0]); wg.push([end + 4, 0.025], [end + 9, 0]);
        line(drone.gain, dg); line(tone.frequency, tf); line(wind.gain, wg); line(air.frequency, af);
        bowl(t); bowl(end);
      },
      setOn: function (on) {
        var t = now();
        master.gain.cancelScheduledValues(t); master.gain.setTargetAtTime(on ? 0.85 : 0, t, 0.25);
      },
      close: function () {
        if (closed) return;
        closed = true;
        var t = now();
        master.gain.cancelScheduledValues(t); master.gain.setTargetAtTime(0, t, 0.12);
        setTimeout(function () {
          sources.forEach(function (s) { try { s.stop(); } catch (e) {} });
          if (ctx.close) ctx.close();
        }, 700);
      }
    };
  }

  /* ---------- Contact form (nothing is sent in the prototype) ---------- */
  var form = document.getElementById('enquiry');
  if (form) {
    // contact.html?interest=sathwik (from the breather) ticks that choice
    var interest = (location.search.match(/[?&]interest=([a-z]+)/) || [])[1];
    var pick = interest && form.querySelector('input[name=help][value="' + interest + '"]');
    if (pick) pick.checked = true;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!form.checkValidity()) { form.reportValidity(); return; }
      var name = (form.elements.name.value || '').trim().split(' ')[0];
      var done = document.getElementById('enquiry-done');
      done.querySelector('.who').textContent = name ? ', ' + name : '';
      form.hidden = true; done.hidden = false;
      done.scrollIntoView({ behavior: reduce ? 'auto' : 'smooth', block: 'center' });
    });
    var again = document.getElementById('enquiry-again');
    if (again) again.addEventListener('click', function () {
      form.reset(); form.hidden = false; document.getElementById('enquiry-done').hidden = true;
    });
  }
})();
