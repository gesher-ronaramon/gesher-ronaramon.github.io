/* The site's top menu: בית / תפריט / עדכונים. Shared by index.html, presentations/index.html and timer/index.html.
   To add an area to the site, add one line to AREAS. Everything else follows.
   Plain ES5 on purpose: old iPads load this file as is. */
(function () {
  'use strict';
  /* key, name, one short line, icon, colour, its darker edge, address from the site's root */
  var AREAS = [
    { key: 'games', name: 'משחקים', about: 'יוצרים ומשחקים בכיתה', icon: 'gamepad', c: '#1cb0f6', d: '#1289c3', href: '#games' },
    { key: 'boards', name: 'לוחות תקשורת', about: 'מילים ותמונות כדי לדבר', icon: 'chat', c: '#58cc02', d: '#46a302', href: '#boards' },
    { key: 'slides', name: 'מצגות', about: 'בונים ומציגים לכיתה', icon: 'screen', c: '#ff9600', d: '#d17a00', href: 'presentations/' },
    { key: 'timer', name: 'טיימר', about: 'רואים כמה זמן נשאר', icon: 'clock', c: '#f2636a', d: '#c23a41', href: 'timer/' },
    { key: 'community', name: 'קהילת המורים', about: 'רעיונות ממורות אחרות', icon: 'people', c: '#a560e8', d: '#8443c4', href: '#community' },
    { key: 'admin', name: 'ניהול', about: 'בקשות ודיווחים', icon: 'flag', c: '#6b8392', d: '#526674', href: '#admin', only: true } /* only: shown when the page allows it */
  ];
  /* the small line under the areas: pages of legal/index.html */
  var LEGAL = [['privacy', 'פרטיות'], ['terms', 'תנאי שימוש'], ['access', 'נגישות'], ['credits', 'קרדיטים']];
  var ICONS = {
    home: '<path F d="M4 10.5 12 4l8 6.5V19a2 2 0 0 1-2 2h-3.5v-6h-5v6H6a2 2 0 0 1-2-2Z"/>',
    menu: '<g class="sm-l1"><path d="M4 12h16"/></g><path class="sm-l2" d="M4 12h16"/><g class="sm-l3"><path d="M4 12h16"/></g>',
    bell: '<path F d="M6 17V11a6 6 0 0 1 12 0v6l1.5 2h-15Z"/><path F d="M9.5 20.5a2.5 2.5 0 0 0 5 0Z"/>',
    gamepad: '<path F d="M7.5 6h9a5.5 5.5 0 0 1 5.4 6.5l-.8 4.3a2.5 2.5 0 0 1-4.3 1.2l-2.3-2.5h-5L7.2 18a2.5 2.5 0 0 1-4.3-1.2l-.8-4.3A5.5 5.5 0 0 1 7.5 6Z"/><path d="M8 9.5v4M6 11.5h4"/><circle cx="15.5" cy="10.3" r="1.1" fill="currentColor" stroke="none"/><circle cx="17.7" cy="12.7" r="1.1" fill="currentColor" stroke="none"/>',
    chat: '<path F d="M6 4h12a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-7l-5 3.5V18a3 3 0 0 1-3-3V7a3 3 0 0 1 3-3Z"/><path d="M8 9h8M8 13h5"/>',
    screen: '<path F d="M3.5 5.5h17a1 1 0 0 1 1 1v10a1 1 0 0 1-1 1h-17a1 1 0 0 1-1-1v-10a1 1 0 0 1 1-1Z"/><path d="M9 21h6M12 17.5V21"/><path d="M10.3 9.2v4.6l4-2.3Z" fill="currentColor"/>',
    clock: '<circle F cx="12" cy="13.5" r="7.5"/><path d="M12 9.5v4l2.5 2" stroke="#fff"/><path d="m3 6 3-2.5M21 6l-3-2.5M7 20l-1.5 1.5M17 20l1.5 1.5"/>',
    people: '<circle F cx="9" cy="8" r="3.5"/><path F d="M3 20v-.5a6 6 0 0 1 12 0v.5Z"/><circle F cx="17" cy="9" r="2.5"/><path F d="M17 14a4.5 4.5 0 0 1 4.5 4.5V20H17.5v-.5c0-2-.6-3.8-1.8-5.2A4.4 4.4 0 0 1 17 14Z"/>',
    flag: '<path d="M5 3v18"/><path F d="M5 4h12l-2.5 4.5L17 13H5Z"/>'
  };
  function icon(k, filled) {
    return '<svg' + (filled ? ' class="site-icon-filled"' : '') + ' viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      ICONS[k].replace(/ F /g, filled ? ' fill="currentColor" ' : ' ') + '</svg>';
  }

  var CSS = [
    /* marked text, on every page that loads this file: a soft marker pen instead of the browser's blue */
    '::selection{background:#ffe08a;color:#22313b;text-shadow:none}',
    /* titles, buttons and cards cannot be marked. Only what people type or copy: fields, links, names and mails in the admin page */
    'html body,html body .ami,html body .scard b,html body .student-workspace-heading h3{-webkit-user-select:none;user-select:none}',
    'html body input,html body textarea,html body [contenteditable],html body [contenteditable] *,html body code,html body pre,html body .selectable,html body .selectable *,html body #adm small{-webkit-user-select:text;user-select:text}',
    /* names next to the icons in a top bar; the bottom bar (phones, tablets) is icons only, names stay for screen readers */
    'html body .site-nav.sm-nav .site-nav-label{position:static!important;display:inline!important;width:auto!important;height:auto!important;min-height:0!important;margin:0!important;overflow:visible!important;clip:auto!important;white-space:nowrap!important}',
    '@media(min-width:1001px){html body #site-nav.sm-nav .site-nav-label{font-size:14px}html body .site-nav.sm-nav{gap:8px}}',
    '@media(max-width:1000px){html body #site-nav.sm-nav .site-nav-label{position:absolute!important;width:1px!important;height:1px!important;margin:-1px!important;overflow:hidden!important;clip:rect(0,0,0,0)!important}html body #site-nav.sm-nav a{justify-content:center!important}html body #site-nav.sm-nav svg{width:28px!important;height:28px!important}}',
    '@media(max-width:520px){html body .shead .snav.sm-nav a{gap:5px;padding:8px;font-size:13px;min-width:0}html body .shead .snav.sm-nav{gap:2px}}',
    '.sm-nav [data-site=menu]{cursor:pointer;-webkit-user-select:none;user-select:none}',
    /* two even steps: the lines meet in the middle, then open into an X (and back the same way) */
    '.sm-nav .sm-l1{transform:translateY(-5px)}.sm-nav .sm-l3{transform:translateY(5px)}',
    '.sm-nav .sm-l1,.sm-nav .sm-l3{transition:transform .13s ease-out .13s}.sm-nav .sm-l2{transition:opacity .01s linear .13s}',
    '.sm-nav .sm-l1 path,.sm-nav .sm-l3 path{transform-origin:12px 12px;transition:transform .15s ease-in}',
    '.sm-nav .sm-open .sm-l1,.sm-nav .sm-open .sm-l3{transform:translateY(0);transition:transform .12s ease-in}',
    '.sm-nav .sm-open .sm-l2{opacity:0;transition-delay:.12s}',
    '.sm-nav .sm-open .sm-l1 path{transform:rotate(45deg)}.sm-nav .sm-open .sm-l3 path{transform:rotate(-45deg)}',
    '.sm-nav .sm-open .sm-l1 path,.sm-nav .sm-open .sm-l3 path{transition:transform .2s cubic-bezier(.2,.8,.3,1) .11s}',
    /* only the lines move: no pop or lift of the whole icon at the same time */
    'html body .sm-nav [data-site=menu] .site-nav-icon,html body .sm-nav [data-site=menu] .site-nav-icon svg{animation:none!important;transform:none!important}',
    '.sm-nav [data-site=menu].sm-open:not(.on){color:#146c96}',
    'html body .site-nav.sm-nav .nbadge{inset-inline-end:auto}html body .shead .sm-nav .nbadge{display:none}',
    /* the header stays bright above the dimmed page, so the same button also closes */
    'html.sm-on header.top,html.sm-on .shead{z-index:131!important}',
    'html.sm-on :is(.site-feedback,.fb-tip,#qwfab,#qwsheet){visibility:hidden}',
    '.sm-back{position:fixed;top:0;right:0;bottom:0;left:0;z-index:130;background:rgba(18,40,54,.38);animation:sm-fade .2s ease;touch-action:none}',
    '.sm-panel{position:absolute;box-sizing:border-box;width:580px;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;direction:rtl;background:#fff;border:2px solid #e1e9ee;border-bottom-width:6px;border-radius:28px;padding:16px;box-shadow:0 22px 50px rgba(18,50,70,.24);transform-origin:var(--sm-x,50%) var(--sm-y,0);animation:sm-pop .36s cubic-bezier(.2,1.35,.4,1)}',
    '.sm-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;margin:0;padding:0 0 4px}',
    '.sm-tile{position:relative;display:flex;align-items:center;gap:14px;min-width:0;box-sizing:border-box;padding:14px;border:2px solid #e1e9ee;border-radius:22px;box-shadow:0 4px 0 #e1e9ee;background:#fff;color:#22313b;text-decoration:none;text-align:start;-webkit-tap-highlight-color:transparent;transition:transform .16s,box-shadow .16s,border-color .16s,background .16s;animation:sm-tile .38s cubic-bezier(.2,1.4,.4,1) backwards}',
    '.sm-ic{flex:none;display:grid;place-items:center;width:56px;height:56px;border-radius:18px;background:var(--c);box-shadow:0 4px 0 var(--d);color:#fff;transition:transform .25s cubic-bezier(.3,1.6,.5,1)}',
    '.sm-ic svg{width:30px;height:30px}',
    '.sm-tx{min-width:0;flex:1}.sm-tx b{display:block;font-size:18px;font-weight:800;line-height:1.25}.sm-tx small{display:block;margin-top:3px;font-size:14px;line-height:1.35;color:#5f727e}',
    '.sm-tile:focus{outline:none}.sm-tile:focus-visible{outline:3px solid #1686b5;outline-offset:3px}',
    '@media(hover:hover){.sm-tile:hover{transform:translateY(-3px);border-color:var(--c);box-shadow:0 7px 0 #e1e9ee}.sm-tile:hover .sm-ic{transform:rotate(-7deg) scale(1.07)}}',
    '.sm-tile:active{transform:translateY(3px);box-shadow:0 1px 0 #e1e9ee}',
    '.sm-tile.on{border-color:var(--c);box-shadow:0 4px 0 var(--c);background:#f7fbfd}',
    '.sm-n{flex:none;min-width:24px;height:24px;box-sizing:border-box;padding:0 7px;border-radius:12px;background:#e5454c;color:#fff;font-size:13px;font-weight:800;line-height:24px;text-align:center}',
    'html.a11y-contrast .sm-tile,html.a11y-contrast .sm-panel{border-color:#111}html.a11y-contrast .sm-tx small{color:#222}',
    '.sm-legal{display:flex;justify-content:center;flex-wrap:wrap;gap:0 18px;margin-top:10px}.sm-legal a{display:inline-flex;align-items:center;min-height:44px;color:#5b6b75;font-size:14px;text-decoration:none}.sm-legal a:hover{text-decoration:underline}.sm-legal a:focus-visible{outline:3px solid #1686b5;outline-offset:2px;border-radius:8px}',
    '.sm-back.closing{animation:sm-fade .15s ease reverse forwards}.sm-back.closing .sm-panel{animation:sm-out .15s ease forwards}.sm-back.closing .sm-tile{animation:none}',
    '@media(max-width:600px){.sm-panel{padding:12px;border-radius:26px}.sm-grid{gap:10px}.sm-tile{flex-direction:column;justify-content:flex-start;gap:12px;padding:16px 8px 12px;text-align:center}.sm-tx{flex:none;width:100%}.sm-tx b{font-size:17px}.sm-tx small{font-size:13px}.sm-n{position:absolute;top:8px;inset-inline-start:8px}}',
    /* an odd last area takes the whole row, so no tile stands alone */
    '.sm-tile:last-child:nth-child(odd){grid-column:1/-1}@media(max-width:600px){.sm-tile:last-child:nth-child(odd){flex-direction:row;justify-content:center;padding:14px;text-align:start}.sm-tile:last-child:nth-child(odd) .sm-tx{width:auto}}',
    '@keyframes sm-fade{from{opacity:0}}',
    '@keyframes sm-pop{from{opacity:0;transform:scale(.72)}}',
    '@keyframes sm-out{to{opacity:0;transform:scale(.88)}}',
    '@keyframes sm-tile{from{opacity:0;transform:translateY(14px) scale(.9)}}',
    'html.a11y-nomotion :is(.sm-back,.sm-panel,.sm-tile){animation:none!important}html.a11y-nomotion .sm-nav [data-site=menu] :is(g,path){transition:none!important}',
    '@media(prefers-reduced-motion:reduce){.sm-back,.sm-panel,.sm-tile{animation:none!important}.sm-tile,.sm-ic,.sm-nav [data-site=menu] g,.sm-nav [data-site=menu] path{transition:none!important}}'
  ].join('\n');

  var back = null, btn = null, opts = null;

  function item(key, name, ic, href, extra) {
    return '<a href="' + href + '" data-site="' + key + '"' + (extra || '') + '><span class="site-nav-icon" aria-hidden="true">' + icon(ic) + icon(ic, true) + '</span><span class="site-nav-label">' + name + '</span>' +
      (key === 'menu' ? '<i class="nbadge" id="admbadge" hidden></i>' : '') + '</a>';
  }
  function plain(e) { return !(e.ctrlKey || e.metaKey || e.shiftKey || e.button); }

  /* o.root: path to the site's root. o.current(): key of the open area.
     o.state(key): {hidden, about, count}. o.go(key): true when the page itself did the navigation. */
  function mount(nav, o) {
    if (!document.getElementById('sm-css')) { var st = document.createElement('style'); st.id = 'sm-css'; st.textContent = CSS; document.head.appendChild(st); }
    close(true);
    nav.classList.add('sm-nav');
    nav.innerHTML = item('home', 'בית', 'home', o.root + '#site-home') +
      item('menu', 'תפריט', 'menu', o.root + '#site-home', ' role="button" aria-haspopup="dialog" aria-expanded="false"') +
      item('updates', 'עדכונים', 'bell', o.root + '#updates');
    var b = nav.querySelector('[data-site=menu]');
    if (inArea(o.current())) b.classList.add('on');
    b.addEventListener('click', function (e) { e.preventDefault(); e.stopPropagation(); if (back) close(); else open(b, o); });
    b.addEventListener('keydown', function (e) { if (e.key === ' ' || e.key === 'Spacebar') { e.preventDefault(); b.click(); } });
    nav.addEventListener('click', function () { close(true); });
  }
  function inArea(key) { return AREAS.some(function (a) { return a.key === key; }); }

  /* pages that do not check the account themselves (presentations, timer) show ניהול when the last sign-in on this device was an admin's.
     It is only a link: the admin page checks the account again, and so does the server */
  function wasAdmin() { try { return localStorage.getItem((!window.STAGING && /^\/staging(\/|$)/.test(location.pathname) ? 'stg:' : '') + 'mk_adm') === '1'; } catch (e) { return false; } }

  function open(b, o) {
    btn = b; opts = o;
    var cur = o.current();
    back = document.createElement('div'); back.className = 'sm-back';
    back.innerHTML = '<div class="sm-panel" role="dialog" aria-modal="true" aria-label="תפריט: כל האזורים באתר"><div class="sm-grid">' + AREAS.map(function (a) {
      var s = o.state && o.state(a.key) || {};
      if (s.hidden || a.only && !(o.state ? s.show : wasAdmin())) return '';
      return '<a class="sm-tile' + (a.key === cur ? ' on" aria-current="page' : '') + '" data-area="' + a.key + '" href="' + o.root + a.href + '" style="--c:' + a.c + ';--d:' + a.d + '"><span class="sm-ic" aria-hidden="true">' + icon(a.icon) + '</span><span class="sm-tx"><b>' + a.name + '</b><small>' + (s.about || a.about) + '</small></span>' +
        (s.count ? '<span class="sm-n">' + s.count + '</span>' : '') + '</a>';
    }).join('') + '</div><nav class="sm-legal" aria-label="מידע על האתר">' + LEGAL.map(function (l) { return '<a href="' + o.root + 'legal/#' + l[0] + '">' + l[1] + '</a>'; }).join('') + '</nav></div>';
    document.body.appendChild(back);
    document.documentElement.classList.add('sm-on');
    b.classList.add('sm-open'); b.setAttribute('aria-expanded', 'true');
    tiles().forEach(function (t, i) { t.style.animationDelay = (0.05 + i * 0.045) + 's'; });
    place();
    back.addEventListener('click', onClick);
    back.addEventListener('wheel', function (e) { if (e.target === back) e.preventDefault(); }, { passive: false });
    (back.querySelector('.sm-tile.on') || tiles()[0]).focus({ preventScroll: true });
  }
  function tiles() { return Array.prototype.slice.call(back.querySelectorAll('.sm-tile')); }

  /* opens next to the button: under a top bar, above a bottom bar */
  function place() {
    var p = back.querySelector('.sm-panel'), z = back.getBoundingClientRect().width / back.offsetWidth || 1;
    var W = back.offsetWidth, H = back.offsetHeight, r = btn.getBoundingClientRect(), bar = (btn.closest('.sm-nav')).getBoundingClientRect();
    var head = btn.closest('header').getBoundingClientRect(), up = r.top > window.innerHeight / 2;
    var w = Math.min(580, W - 24), mid = (r.left + r.width / 2) / z, left = Math.max(12, Math.min(W - w - 12, mid - w / 2));
    var edge = up ? H - bar.top / z + 10 : head.bottom / z + 10;
    p.style.width = w + 'px'; p.style.left = left + 'px';
    p.style.top = up ? 'auto' : edge + 'px'; p.style.bottom = up ? edge + 'px' : 'auto';
    p.style.maxHeight = (H - edge - (up ? Math.max(0, head.bottom / z) : 0) - 12) + 'px';
    p.style.setProperty('--sm-x', (mid - left) + 'px'); p.style.setProperty('--sm-y', up ? '100%' : '0');
  }

  function onClick(e) {
    if (e.target === back) return close();
    var t = e.target.closest('.sm-tile'); if (!t || !plain(e)) return;
    var key = t.getAttribute('data-area'), o = opts;
    if (key === o.current() && !o.go) { e.preventDefault(); return close(); }
    if (o.go) { e.preventDefault(); close(); o.go(key); }
  }
  function close(now) {
    if (!back) return;
    var b = back, inside = b.contains(document.activeElement); back = null;
    document.documentElement.classList.remove('sm-on');
    btn.classList.remove('sm-open'); btn.setAttribute('aria-expanded', 'false');
    if (inside) btn.focus({ preventScroll: true });
    if (now === true) return b.remove();
    b.classList.add('closing'); b.style.pointerEvents = 'none';
    setTimeout(function () { b.remove(); }, 150);
  }

  document.addEventListener('keydown', function (e) {
    if (!back) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopPropagation(); return close(); }
    var list = tiles(), i = list.indexOf(document.activeElement), step = { ArrowLeft: 1, ArrowRight: -1, ArrowDown: 2, ArrowUp: -2 }[e.key], n;
    if (e.key === 'Tab') { /* the tiles and the button itself, in a loop */
      e.preventDefault(); list = list.concat([].slice.call(back.querySelectorAll('.sm-legal a')), btn); i = list.indexOf(document.activeElement);
      return list[(i + (e.shiftKey ? -1 : 1) + list.length) % list.length].focus();
    }
    if (step) { e.preventDefault(); n = i < 0 ? 0 : i + step; if (list[n]) list[n].focus(); }
  }, true);
  window.addEventListener('resize', function () { if (back) place(); });
  window.addEventListener('popstate', function () { close(true); });

  window.SiteMenu = { AREAS: AREAS, mount: mount, close: close, inArea: inArea };
})();
