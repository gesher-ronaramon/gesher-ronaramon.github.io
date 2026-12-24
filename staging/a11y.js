/* Accessibility for the whole site: one set of settings, one window, one behaviour.
   Shared by index.html, presentations/index.html and timer/index.html. A page only tells the kit what it knows better (A11yKit.host).
   Plain ES5 on purpose: old iPads load this file as is. */
(function () {
  'use strict';
  var root = document.documentElement, P = !window.STAGING && /^\/staging(\/|$)/.test(location.pathname) ? 'stg:' : '', KEY = P + 'mk_a11y';
  var DEF = { captions: false, bigTargets: false, scan: false, scanMs: 2500, scanSpeak: true, size: 100, contrast: false, font: false, motion: false, links: false, cursor: false, qw: true, qwSound: true, qwFab: true, endRead: true, sounds: true, voice: true };
  var LEGAL = 'https://gesher-ronaramon.github.io/' + (window.STAGING || P ? 'staging/' : '') + 'legal/';
  var S = {}, k, subs = [];
  /* a page inside a page (a game on a slide, the editor's preview) is scanned by the page around it */
  var INNER = false; try { INNER = window.parent !== window && !!window.parent.document; } catch (e) {}
  function read() { var o = {}; try { o = JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch (e) {} for (k in DEF) S[k] = DEF[k]; for (k in o) S[k] = o[k]; }
  function save() { try { localStorage.setItem(KEY, JSON.stringify(S)); } catch (e) {} }
  function set(o) { for (var n in o) S[n] = o[n]; save(); apply(); }
  function calm() { return !!S.motion || !!(window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches); }

  function apply() {
    var z = +S.size || 100;
    function c(n, on) { if (on) root.classList.add(n); else root.classList.remove(n); }
    root.style.setProperty('--az', String(z / 100)); root.setAttribute('data-az', z);
    c('a11y-big', S.bigTargets); c('a11y-contrast', S.contrast); c('a11y-font', S.font); c('a11y-nomotion', S.motion); c('a11y-links', S.links); c('a11y-cursor', S.cursor);
    c('no-qw', !(S.qw && S.qwFab !== false));
    scanApply();
    if (!S.captions && cap) cap.classList.remove('on');
    subs.forEach(function (f) { try { f(S); } catch (e) {} });
  }

  /* ---------- what the settings do. The same rules on every page ---------- */
  var ARROW = "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='40' height='40'%3E%3Cpath d='M5 3l26 14-11 3-5 11z' fill='%23000' stroke='%23fff' stroke-width='3'/%3E%3C/svg%3E\") 5 3,auto";
  var CSS = [
    'html:not([data-az-own])[data-az="115"] body{zoom:1.15}html:not([data-az-own])[data-az="130"] body{zoom:1.3}html:not([data-az-own])[data-az="150"] body{zoom:1.5}',

    /* contrast: black on white, black frames, and darker colours under white words */
    'html.a11y-contrast{--line:#111;--mut:#222;--mute:#222}html.a11y-contrast body{color:#000;background:#fff}',
    'html.a11y-contrast button,html.a11y-contrast .btn,html.a11y-contrast input{border-color:#111!important}html.a11y-contrast p,html.a11y-contrast small{color:#111!important}',
    'html.a11y-contrast :is(.btn,button,.inp,input,textarea,.gc2,.pcard,.aac-tile,.chip,.b,.act,.dcard,.tpl){border-color:#111!important}',
    'html.a11y-contrast :is(p,small,.hint,.sub,h1,h2,h3,label,summary):not(.dark *):not(.slide *):not(#play *):not(.gc2 .gv *){color:#000!important}',
    'html.a11y-contrast :is(.site-nav,.snav) a:not(.on){color:#111!important}html.a11y-contrast :is(.site-nav,.snav) a.on{color:#003f5c!important;box-shadow:inset 0 0 0 2px #003f5c}',
    'html.a11y-contrast :is(.btn.g,.pri,#go,.b.g,.dplay){background:#1f6b00!important;color:#fff!important;border-color:#000!important}',
    'html.a11y-contrast .hpill button:not(.open){color:#000!important}',
    'html.a11y-contrast .page-banner:not(#_):not(#_),html.a11y-contrast .portal-welcome:not(#_):not(#_),html.a11y-contrast .homeh:not(#_):not(#_),html.a11y-contrast .home:not(#_):not(#_),html.a11y-contrast .page-banner>.wrap:not(#_):not(#_){background:#fff!important}html.a11y-contrast .page-banner:not(#_):not(#_),html.a11y-contrast .portal-welcome:not(#_):not(#_),html.a11y-contrast .homeh:not(#_):not(#_){border-bottom:2px solid #111!important}html.a11y-contrast .page-banner:not(#_):not(#_)::before,html.a11y-contrast .page-banner:not(#_):not(#_)::after,html.a11y-contrast .portal-welcome:not(#_):not(#_)::before,html.a11y-contrast .portal-welcome:not(#_):not(#_)::after,html.a11y-contrast .homeh:not(#_):not(#_)::before,html.a11y-contrast .homeh:not(#_):not(#_)::after{display:none!important}',

    'html.a11y-font body,html.a11y-font button,html.a11y-font input,html.a11y-font h1,html.a11y-font h2,html.a11y-font h3{font-family:Arial,"Segoe UI",sans-serif!important}',
    'html.a11y-font body,html.a11y-font body :not(svg):not(svg *):not(.slide):not(.slide *){font-family:Arial,"Segoe UI","Helvetica Neue",sans-serif!important}html.a11y-font body{letter-spacing:.02em;word-spacing:.08em}html.a11y-font :is(p,small,li){line-height:1.65}',

    'html.a11y-nomotion *,html.a11y-nomotion *::before,html.a11y-nomotion *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important}',

    /* what can be pressed: a line under links, a strong frame on what is chosen by keyboard or mouse, a big arrow */
    'html.a11y-links a:not(.sm-tile):not(.slogo):not(.logo):not(.site-nav a):not(.snav a){text-decoration:underline!important;text-underline-offset:3px}',
    'html.a11y-links :focus-visible{outline:4px solid #0b5f87!important;outline-offset:3px!important}',
    '@media(hover:hover){html.a11y-links :is(button,a[href],[role=button],summary,[data-phrase]):not(:disabled):hover{outline:4px solid #ff9600!important;outline-offset:2px!important}}',
    'html.a11y-cursor,html.a11y-cursor *{cursor:' + ARROW + '!important}',

    /* big buttons: everything outside the game itself is at least 60 high, with a larger name and icon. In a game the cards grow (applyLook) */
    'html.a11y-big button,html.a11y-big .btn,html.a11y-big .chip,html.a11y-big .inp,html.a11y-big input:not([type=range]):not([type=checkbox]):not([type=radio]){min-height:60px!important}html.a11y-big #stage button,html.a11y-big .slide button,html.a11y-big .ax-l{min-height:0!important}html.a11y-big #stage .opt{min-height:108px!important;font-size:1.2em}@media(max-width:700px),(max-height:560px){html.a11y-big #stage .opt{min-height:80px!important}}',
    'html.a11y-big button{min-width:60px}html.a11y-big #stage button,html.a11y-big .slide button{min-width:0}html.a11y-big .btn.ic,html.a11y-big .pb,html.a11y-big .mx,html.a11y-big .corner button{width:60px!important;height:60px!important}',
    'html.a11y-big .btn,html.a11y-big .pri{font-size:18px!important;padding-left:22px;padding-right:22px}',
    'html.a11y-big .hpill,html.a11y-big #play .hpill{height:60px!important}html.a11y-big .hpill button{min-height:0!important;min-width:60px!important}html.a11y-big .hpill svg{width:32px;height:32px}',
    '@media(max-width:700px){html.a11y-big #play .ph{gap:2px;padding-left:4px;padding-right:4px}html.a11y-big #play .ph .pb{width:54px!important;height:56px!important;min-height:56px!important;min-width:0;flex:none;padding:0}html.a11y-big #play .hpill button{min-width:48px!important;padding:0}}',
    'html.a11y-big .sm-nav a{min-height:56px;min-width:60px;box-sizing:border-box}html.a11y-big .sm-nav .site-nav-icon,html.a11y-big .sm-nav .site-nav-icon svg{width:32px!important;height:32px!important}html.a11y-big .sm-nav .site-nav-label{font-size:17px!important}',
    '@media(max-width:700px){html.a11y-big[data-az="130"] .logo,html.a11y-big[data-az="150"] .logo,html.a11y-big[data-az="130"] .slogo,html.a11y-big[data-az="150"] .slogo,html.a11y-big[data-az="130"] .aac-bar-title,html.a11y-big[data-az="150"] .aac-bar-title{font-size:0!important}html.a11y-big[data-az="130"] #play .ph .pb,html.a11y-big[data-az="150"] #play .ph .pb{width:42px!important;height:46px!important;min-height:46px!important}html.a11y-big[data-az="130"] #play .hpill,html.a11y-big[data-az="150"] #play .hpill{height:46px!important}html.a11y-big[data-az="130"] #play .hpill button,html.a11y-big[data-az="150"] #play .hpill button{min-width:40px!important}}',
    'html.a11y-big .acct{min-height:60px!important}',

    '#caption{position:fixed;left:0;right:0;top:78px;margin:0 auto;width:max-content;max-width:min(calc(92vw / var(--az,1)),720px);box-sizing:border-box;z-index:9000;background:#111;color:#fff;font:700 clamp(18px,calc(2.4vw / var(--az,1)),26px)/1.4 Rubik,Arial,sans-serif;padding:10px 20px;border-radius:16px;text-align:center;direction:rtl;opacity:0;transform:translateY(-8px);transition:opacity .2s,transform .2s;pointer-events:none}#caption.on{opacity:1;transform:none}',

    /* one-button scanning */
    '#scanbar{position:fixed;left:0;right:0;bottom:0;z-index:9700;display:flex;gap:10px;box-sizing:border-box;height:88px;padding:10px 14px;background:#fff;border-top:3px solid #ff9600;direction:rtl}',
    '#scanbar button{min-height:64px;border-radius:16px;cursor:pointer;font-family:Rubik,Arial,sans-serif}',
    '.scan-go{flex:1;border:0;background:#ff9600;color:#22313b;font-weight:800;font-size:24px;box-shadow:0 5px 0 #c97100}.scan-off{padding:0 20px;border:2px solid #dbe8f1;background:#fff;color:#22313b;font-weight:700;font-size:16px}',
    '.scan-cur{outline:6px solid #ff9600!important;outline-offset:3px!important;box-shadow:0 0 0 12px rgba(255,150,0,.28)!important}.scan-cur.scan-in{outline-offset:-6px!important;box-shadow:none!important}',
    /* the bar takes its own strip: nothing of the page, the game or the slide stays under it */
    'html.ax-scan .site-feedback,html.ax-scan .fb-tip,html.ax-scan #toast,html.ax-scan .toast,html.ax-scan .offpill{margin-bottom:88px}html.ax-scan #play{bottom:88px!important;height:auto!important}html.ax-scan .present{bottom:calc(88px*var(--az,1))!important;height:auto!important}html.ax-scan:not([data-az-own]) body::after{content:"";display:block;height:88px}@media(max-width:1000px){html.ax-scan #site-nav{bottom:88px!important}}',

    /* ---------- the window ---------- */
    '.ax-back{position:fixed;top:0;right:0;bottom:0;left:0;z-index:9600;background:rgba(18,40,54,.16);animation:ax-fade .2s ease;touch-action:none}',
    '.ax{position:absolute;box-sizing:border-box;width:460px;overflow:auto;overscroll-behavior:contain;touch-action:pan-y;direction:rtl;text-align:right;background:#fff;color:#22313b;border:2px solid #dbe8f1;border-bottom-width:6px;border-radius:28px;padding:0 18px 14px;font:500 16px/1.4 Rubik,"Segoe UI",Arial,sans-serif;transform-origin:var(--ax-x,50%) 0;animation:ax-pop .28s cubic-bezier(.2,1.2,.4,1)}',
    '.ax *{box-sizing:border-box}.ax button{font-family:inherit;color:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent;touch-action:manipulation}',
    '.ax-h{position:sticky;top:0;z-index:2;display:flex;align-items:center;justify-content:space-between;background:#fff;margin:0 -18px;padding:14px 18px 8px}',
    '.ax-h h2{margin:0;font-size:22px;font-weight:800;line-height:1.2}.ax-h h2:focus{outline:none}',
    '.ax-x{flex:none;width:44px;height:44px;display:grid;place-items:center;border:0;border-radius:50%;background:#eef4f8;padding:0}.ax-x svg{width:20px;height:20px}',
    '.ax-t{margin:14px 0 8px;font-size:16px;font-weight:800;line-height:1.3;color:#22313b}',
    '.ax-sz{display:grid;grid-template-columns:repeat(4,1fr);gap:8px}',
    '.ax-sz button,.ax-sp button{border:2px solid #dbe8f1;border-bottom-width:4px;border-radius:16px;background:#fff}',
    '.ax-sz button{height:68px;padding:0;display:flex;align-items:center;justify-content:center;font-weight:800;line-height:1}',
    '.ax button.on{border-color:#1cb0f6;background:#e4f5ff;color:#0f5f88}',
    '.ax-g{display:grid;grid-template-columns:1fr 1fr;gap:10px}',
    '.ax-o{position:relative;display:flex;flex-direction:column;align-items:stretch;justify-content:flex-start;min-width:0;padding:10px 12px 11px;border:2px solid #dbe8f1;border-bottom-width:5px;border-radius:22px;background:#fff;text-align:right;transition:border-color .15s,background .15s}',
    '.ax-o .ax-r{gap:8px;display:flex;align-items:center;justify-content:space-between;margin-bottom:7px}',
    '.ax-o b{display:block;font-size:16px;font-weight:800;line-height:1.25}.ax-o small{display:block;margin-top:2px;font-size:13px;font-weight:500;line-height:1.3;color:#526674}',
    '.ax-a{width:72px;height:48px;flex:0 1 72px;min-width:0;border-radius:12px;background:#eef4f8;overflow:hidden}.ax-a svg{display:block;width:100%;height:48px}.ax-o.on .ax-a{background:#fff}',
    '.ax-w{position:relative;flex:none;width:46px;height:28px;border-radius:99px;background:#c3d0d9;transition:background .2s}.ax-w i{position:absolute;top:3px;right:3px;width:22px;height:22px;border-radius:50%;background:#fff;transition:right .2s}',
    '.on>.ax-r .ax-w,.on>.ax-w{background:#1686b5}.on>.ax-r .ax-w i,.on>.ax-w i{right:21px}',
    '.ax-m{margin-top:10px;padding:12px;border-radius:22px;background:#eef7fc}.ax-m[hidden],.ax [hidden]{display:none!important}',
    '.ax-sp{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}.ax-sp button{height:48px;padding:0;font-size:15px;font-weight:700}',
    '.ax-l{display:flex;align-items:center;justify-content:space-between;gap:12px;width:100%;min-height:48px;margin-top:6px;padding:0 2px;border:0;background:none;text-align:right;font-size:16px;font-weight:700}.ax .ax-l.on{background:none;color:inherit}',
    '.ax-wd{padding:10px 12px;border:2px solid #dbe8f1;border-bottom-width:5px;border-radius:22px}.ax-wd .ax-l{margin:0;gap:14px}.ax-wd .ax-l>span:nth-child(2){flex:1}.ax-wd small{display:block;font-size:13px;font-weight:500;color:#526674}',
    '.ax-e{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:44px;margin-top:10px;border:2px solid #dbe8f1;border-bottom-width:4px;border-radius:13px;background:#fff;font-size:15px;font-weight:700}.ax-e svg{width:20px;height:20px}',
    '.ax-f{display:flex;justify-content:space-between;margin-top:10px}.ax-f button{min-height:44px;padding:0 2px;border:0;background:none;color:#146c96;font-size:15px;font-weight:700}.ax-f button:only-child,.ax-f [hidden]+button{margin:0 auto}',
    '.ax-st p{margin:8px 0;font-size:16px;line-height:1.6}.ax-st a{display:inline-flex;align-items:center;min-height:44px;color:#146c96;font-weight:700}',
    '.ax button:focus{outline:none}.ax button:focus-visible{outline:3px solid #1686b5;outline-offset:2px}',
    '@media(hover:hover){.ax-o:hover,.ax-sz button:hover,.ax-sp button:hover,.ax-e:hover{border-color:#8fc9e6}.ax-x:hover{background:#ffe3e3;color:#c22a2a}}',
    'html.a11y-contrast .ax,html.a11y-contrast .ax-o,html.a11y-contrast .ax-wd{border-color:#111}html.a11y-contrast .ax .ax-w{background:#666}html.a11y-contrast .ax .on>.ax-r .ax-w,html.a11y-contrast .ax .on>.ax-w{background:#003f5c}html.a11y-contrast .ax button.on:not(.ax-l){background:#fff;box-shadow:inset 0 0 0 2px #003f5c;border-color:#003f5c!important}html.a11y-contrast .ax-f button{color:#000}',
    /* a phone: from the bottom of the screen, like the other windows there */
    '.ax-back.sheet-up .ax{left:0!important;right:0;top:auto!important;bottom:0;width:auto!important;border-width:0;border-radius:28px 28px 0 0;padding-bottom:calc(14px + env(safe-area-inset-bottom));animation:ax-up .25s ease-out}',
    '.ax-back.closing{animation:ax-fade .15s ease reverse forwards;pointer-events:none}',
    'html.ax-on :is(.site-feedback,.fb-tip,#qwsheet){visibility:hidden}',
    '@keyframes ax-fade{from{opacity:0}}@keyframes ax-pop{from{opacity:0;transform:scale(.8)}}@keyframes ax-up{from{transform:translateY(60px);opacity:0}}',
    '@media(prefers-reduced-motion:reduce){.ax-back,.ax{animation:none!important}}'
  ];

  /* keys are listened to on the window, before the page's own keys: Escape closes only this window and not the game behind it */
  /* ---------- captions ---------- */
  var cap = null, capT = 0;
  function caption(t) {
    if (!S.captions || !t || !document.body) return;
    if (!cap || !cap.isConnected) { cap = document.createElement('div'); cap.id = 'caption'; document.body.appendChild(cap); }
    cap.textContent = t; void cap.offsetWidth; cap.classList.add('on'); clearTimeout(capT);
    capT = setTimeout(function () { cap.classList.remove('on'); }, Math.max(2800, t.length * 90));
  }

  /* ---------- scanning with one button ---------- */
  var timer = 0, at = -1, cur = null, bar = null;
  var PICK = 'button:not([disabled]),a[href],summary,[role=button],[data-phrase],[tabindex="0"]';
  function seen(el) { var r = el.getBoundingClientRect(); return r.width > 8 && r.height > 8 && getComputedStyle(el).visibility !== 'hidden' && !el.closest('#scanbar,[hidden],[inert]') && el.getAttribute('aria-disabled') !== 'true'; }
  function top() {
    var l = document.querySelectorAll('.ax-back:not(.closing) .ax,.sm-back:not(.closing) .sm-panel'), h = A.host.root && A.host.root();
    return l.length ? l[l.length - 1] : h || document.body;
  }
  /* the page itself first, its top bar after it */
  function items() {
    var r = top(), own = !r.closest('.ax-back,.sm-back'), l = [].slice.call(r.querySelectorAll(own && A.host.pick || PICK)).filter(seen);
    if (own && A.host.sort) l = A.host.sort(l, r);
    else if (own) l = l.filter(function (e) { return !e.closest('header'); }).concat(l.filter(function (e) { return e.closest('header'); }));
    if (own) [].forEach.call(r.querySelectorAll('iframe[src*="embed=1"]'), function (f) { try { if (seen(f)) l = f.contentWindow.A11yKit.items().concat(l); } catch (e) {} });
    return l;
  }
  function label(el) { return (el.getAttribute('aria-label') || el.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60); }
  function talk(t) {
    if (A.host.speak) return A.host.speak(t);
    try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(t); u.lang = 'he-IL'; speechSynthesis.speak(u); } catch (e) {}
  }
  function mark(el) {
    if (cur) { cur.classList.remove('scan-cur'); cur.classList.remove('scan-in'); }
    cur = el; if (!el) return;
    el.classList.add('scan-cur'); el.scrollIntoView({ block: 'nearest', inline: 'nearest' });
    /* in a strip that cuts what sticks out, the frame goes inside the button */
    var a = el.parentElement, n = 0, b = el.getBoundingClientRect(), v = el.ownerDocument.defaultView;
    for (; a && n < 4; a = a.parentElement, n++) if (v.getComputedStyle(a).overflowY !== 'visible') { var c = a.getBoundingClientRect(); if (b.top - c.top < 9 || c.bottom - b.bottom < 9) { el.classList.add('scan-in'); break; } }
    /* not under the choosing bar */
    if (bar && el.ownerDocument === document) { var d = el.getBoundingClientRect().bottom + 14 - bar.getBoundingClientRect().top; if (d > 0) { var p = el.parentElement; while (p && !(p.scrollHeight > p.clientHeight + 2 && /auto|scroll/.test(getComputedStyle(p).overflowY))) p = p.parentElement; (p || document.scrollingElement).scrollTop += d; } }
    if (S.scanSpeak) { var t = label(el); if (t) talk(t); }
  }
  function tick() {
    if (document.hidden || document.readyState !== 'complete') return;
    var l = items(); if (!l.length) return mark(null);
    var i = l.indexOf(cur); at = i >= 0 ? (i + 1) % l.length : (at + 1) % l.length; mark(l[at]);
  }
  function choose() {
    var el = cur; if (!el || !el.isConnected) return tick();
    /* inside the settings window the frame stays where it was, so the next step is near */
    var stay = !!el.closest('.ax'); mark(null); if (!stay) at = -1;
    el.click(); run(); setTimeout(tick, stay ? 700 : 350);
  }
  function run() { clearInterval(timer); timer = setInterval(tick, +S.scanMs || 2500); }
  function scanApply() {
    if (INNER) return;
    var had = root.classList.contains('ax-scan'); scanDo();
    if (had !== root.classList.contains('ax-scan')) { var ev; try { ev = new Event('resize'); } catch (e) { return; } window.dispatchEvent(ev); }
  }
  function scanDo() {
    if (!S.scan) { clearInterval(timer); timer = 0; mark(null); at = -1; root.classList.remove('ax-scan'); if (bar) { bar.remove(); bar = null; } return; }
    if (!document.body) return;
    root.classList.add('ax-scan');
    if (!bar || !bar.isConnected) {
      bar = document.createElement('div'); bar.id = 'scanbar';
      bar.innerHTML = '<button type="button" class="scan-go">בחירה</button><button type="button" class="scan-off" aria-label="עצירת הסריקה">עצירה</button>';
      bar.addEventListener('click', function (e) {
        e.stopPropagation();
        if (e.target.closest('.scan-off')) { set({ scan: false }); draw(); } else choose();
      });
      document.body.appendChild(bar);
    }
    if (!timer) run();
  }
  window.addEventListener('keydown', function (e) {
    if (!S.scan || e.key !== ' ' && e.key !== 'Enter' || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName) || e.target.isContentEditable) return;
    e.preventDefault(); e.stopImmediatePropagation(); if (e.repeat) return;
    if (INNER) { try { window.parent.A11yKit.choose(); } catch (x) {} } else choose();
  }, true);

  /* ---------- the window: a picture of what each setting does, its name, and a switch ---------- */
  function svg(d) { return '<svg viewBox="0 0 72 48" aria-hidden="true">' + d + '</svg>'; }
  function ico(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }
  var TX = ' text-anchor="middle" direction="rtl"';
  var ART = {
    contrast: svg('<text x="54" y="32" font-size="24" font-weight="700" fill="#b4c3cd"' + TX + '>א</text><path d="M0 0h36v48H0Z" fill="#fff"/><path d="M36 0v48" stroke="#000" stroke-width="3"/><text x="18" y="33" font-size="26" font-weight="900" fill="#000"' + TX + '>א</text>'),
    font: svg('<text x="36" y="33" font-size="26" letter-spacing="3" style="font-family:Arial,sans-serif!important" font-weight="700" fill="#22313b"' + TX + '>אבג</text>'),
    motion: svg('<path d="m36 8 4.6 9.6 10.4 1.4-7.6 7.3 1.9 10.4L36 31.700l-9.300 5 1.900-10.400-7.600-7.300 10.400-1.400Z" fill="#ffc83d" stroke="#e5a91a" stroke-width="2" stroke-linejoin="round"/><g><circle cx="55" cy="35" r="10" fill="#22313b"/><path d="M52 31v8M58 31v8" stroke="#fff" stroke-width="3" stroke-linecap="round"/></g>'),
    links: svg('<rect x="9" y="11" width="40" height="22" rx="7" fill="#fff" stroke="#ff9600" stroke-width="4"/><path d="M18 22h22" stroke="#22313b" stroke-width="4" stroke-linecap="round"/><path d="m41 20 21 9-9 3-4 9Z" fill="#000" stroke="#fff" stroke-width="2.500" stroke-linejoin="round"/>'),
    sounds: svg('<path d="M27 33V13l22-5v20" fill="none" stroke="#1686b5" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="M27 19l22-5" stroke="#1686b5" stroke-width="4"/><ellipse cx="21.500" cy="34" rx="6.500" ry="5.200" fill="#1cb0f6"/><ellipse cx="43.500" cy="29" rx="6.500" ry="5.200" fill="#1cb0f6"/><path d="M59 12v8M55 16h8" stroke="#ffc83d" stroke-width="3" stroke-linecap="round"/>'),
    voice: svg('<circle cx="22" cy="21" r="13" fill="#ffd9b8" stroke="#e0a878" stroke-width="2"/><circle cx="18" cy="18" r="1.900" fill="#22313b"/><circle cx="27" cy="18" r="1.900" fill="#22313b"/><ellipse cx="23" cy="26.500" rx="4.200" ry="3.400" fill="#b3372f"/><path d="M43 14a12 12 0 0 1 0 15M50 9a20 20 0 0 1 0 25" fill="none" stroke="#1686b5" stroke-width="3.400" stroke-linecap="round"/><path d="M8 44a14 10 0 0 1 28 0Z" fill="#58cc02"/>'),
    captions: svg('<rect x="8" y="5" width="56" height="38" rx="8" fill="#9fd8f5"/><circle cx="36" cy="17" r="7" fill="#fff"/><path d="M33.500 18.500q2.500 2.500 5 0" fill="none" stroke="#22313b" stroke-width="1.800" stroke-linecap="round"/><rect x="13" y="29" width="46" height="10" rx="4" fill="#111"/><path d="M18 34h10M32 34h7M43 34h11" stroke="#fff" stroke-width="2.600" stroke-linecap="round"/>'),
    endRead: svg('<g fill="#fff" stroke="#9fb8c6" stroke-width="2"><rect x="6" y="28" width="17" height="13" rx="4"/><rect x="27.500" y="28" width="17" height="13" rx="4"/><rect x="49" y="28" width="17" height="13" rx="4"/></g><path d="M27 11v7h5l7 5.500v-18L32 11Z" fill="#1686b5"/><path d="M43.500 10.500a5.500 5.500 0 0 1 0 8M47.500 7a10.500 10.500 0 0 1 0 15" fill="none" stroke="#1686b5" stroke-width="2.600" stroke-linecap="round"/>'),
    big: svg('<rect x="52" y="18" width="14" height="12" rx="4" fill="#b9dd9d"/><path d="M48 24h-5m2.500-3-3 3 3 3" fill="none" stroke="#7b919e" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/><rect x="6" y="9" width="32" height="28" rx="8" fill="#58cc02"/><path d="M10 38.500h24" stroke="#46a302" stroke-width="4" stroke-linecap="round"/>'),
    scan: svg('<g fill="#fff" stroke="#b7c9d4" stroke-width="2"><rect x="6" y="6" width="15" height="15" rx="4"/><rect x="51" y="6" width="15" height="15" rx="4"/></g><rect x="28" y="5" width="17" height="17" rx="5" fill="#fff" stroke="#ff9600" stroke-width="4"/><path d="M20 42h32" stroke="#22313b" stroke-width="5" stroke-linecap="round"/><path d="M25 38a11 8 0 0 1 22 0Z" fill="#ff9600"/>'),
    words: svg('<path d="M14 7h44a6 6 0 0 1 6 6v16a6 6 0 0 1-6 6H36l-11 8v-8H14a6 6 0 0 1-6-6V13a6 6 0 0 1 6-6Z" fill="#fff" stroke="#1686b5" stroke-width="2.600" stroke-linejoin="round"/><path d="m18 21 5 5 9-10" fill="none" stroke="#58a700" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/><path d="m43 16 10 10M53 16 43 26" stroke="#e5454c" stroke-width="4" stroke-linecap="round"/>')
  };
  var back = null, btn = null, was = null, page = '';
  function sw() { return '<span class="ax-w" aria-hidden="true"><i></i></span>'; }
  function opt(key, art, name, sub) { return '<button type="button" class="ax-o" role="switch" data-ax="' + key + '"><span class="ax-r"><span class="ax-a">' + ART[art || key] + '</span>' + sw() + '</span><b>' + name + '</b><small>' + sub + '</small></button>'; }
  function head(t, b) { return '<div class="ax-h"><h2 id="ax-title" tabindex="-1">' + t + '</h2><button type="button" class="ax-x" data-axb="' + (b ? 'back" aria-label="חזרה">' + ico('<path d="M9 5l7 7-7 7"/>') : 'close" aria-label="סגירה">' + ico('<path d="M6 6l12 12M18 6 6 18"/>')) + '</button></div>'; }
  function main() {
    return head('נגישות') +
      '<div class="ax-sz" role="group" aria-label="גודל הכתב">' + [[100, 'רגיל', 18], [115, 'גדול', 23], [130, 'גדול מאוד', 28], [150, 'ענק', 34]].map(function (z) { return '<button type="button" data-axz="' + z[0] + '" aria-label="כתב ' + z[1] + '" title="' + z[1] + '" style="font-size:' + z[2] + 'px">א</button>'; }).join('') + '</div>' +
      '<h3 class="ax-t">לראות</h3><div class="ax-g">' + opt('contrast', '', 'ניגודיות גבוהה', 'שחור על לבן') + opt('font', '', 'אותיות ברורות', 'גופן פשוט ומרווח') + opt('links', '', 'סימון בולט', 'רואים על מה לוחצים') + opt('motion', '', 'בלי תנועה', 'המסך נשאר רגוע') + '</div>' +
      '<h3 class="ax-t">לשמוע</h3><div class="ax-g">' + opt('sounds', '', 'צלילים', 'מוזיקה ואפקטים') + opt('voice', '', 'הקראה', 'מילים והוראות בקול') + opt('captions', '', 'כתוביות', 'מה שנשמע גם נכתב') + opt('endRead', '', 'הקראה בסיום', 'במשחק הרכבת משפט') + '</div>' +
      '<h3 class="ax-t">ללחוץ</h3><div class="ax-g">' + opt('bigTargets', 'big', 'כפתורים גדולים', 'קל יותר לפגוע') + opt('scan', '', 'בחירה בכפתור אחד', 'ההדגשה עוברת לבד') + '</div>' +
      '<div class="ax-m" data-axm><div class="ax-sp" role="group" aria-label="מהירות ההדגשה">' + [[4000, 'לאט'], [2500, 'בינוני'], [1500, 'מהר']].map(function (m) { return '<button type="button" data-axs="' + m[0] + '">' + m[1] + '</button>'; }).join('') + '</div><button type="button" class="ax-l" role="switch" data-ax="scanSpeak"><span>להשמיע כל כפתור</span>' + sw() + '</button></div>' +
      (A.host.words ? '<h3 class="ax-t">לדבר</h3><div class="ax-wd"><button type="button" class="ax-l" role="switch" data-ax="qwFab"><span class="ax-a">' + ART.words + '</span><span>מילים קבועות<small>כפתור בראש המסך</small></span>' + sw() + '</button><button type="button" class="ax-e" data-axb="words">' + ico('<path d="M4 20h4L19 9l-4-4L4 16Z"/><path d="m13.500 6.500 4 4"/>') + 'עריכת המילים</button></div>' : '') +
      '<div class="ax-f"><button type="button" data-axb="reset">חזרה למצב הרגיל</button><button type="button" data-axb="about">הצהרת נגישות</button></div>';
  }
  function about() {
    return head('הצהרת נגישות', 1) + '<div class="ax-st"><p>אנחנו רוצים שכל תלמיד ומורה יוכלו להשתמש באתר.</p><p>האתר נבנה לפי הנחיות הנגישות המקובלות (WCAG 2.1 ברמה AA) ככל האפשר. אפשר להגדיל את הכתב, להגביר ניגודיות, לבחור גופן קריא, לעצור תנועה, לכבות צלילים והקראה, להציג כתוביות למה שמוקרא, להגדיל כפתורים, לבחור בכפתור אחד ולהשתמש במקלדת.</p><p>ייתכן שעדיין יש חלקים שאינם נגישים במלואם. נתקלתם בבעיה? כתבו לנו ונתקן.</p><p><a href="' + LEGAL + '#access" target="_blank" rel="noopener">ההצהרה המלאה</a></p><p><a href="' + LEGAL + '#contact-access" target="_blank" rel="noopener">כתיבה על בעיית נגישות</a></p></div>';
  }
  function isOn(n) { return n === 'links' ? !!(S.links || S.cursor) : n === 'qwFab' ? !!(S.qw && S.qwFab !== false) : n === 'endRead' ? !!(S.endRead && S.voice) : !!S[n]; }
  function changed() { return ['captions', 'bigTargets', 'scan', 'size', 'contrast', 'font', 'motion', 'links', 'cursor', 'endRead', 'sounds', 'voice'].some(function (n) { return S[n] !== DEF[n]; }); }
  /* only what changed is redrawn: the window does not jump, and the keyboard stays on the switch */
  function draw() {
    if (!back || page) return;
    function all(q, f) { [].forEach.call(back.querySelectorAll(q), f); }
    function on(b, y) { if (y) b.classList.add('on'); else b.classList.remove('on'); }
    all('[data-ax]', function (b) { var y = isOn(b.getAttribute('data-ax')); on(b, y); b.setAttribute('aria-checked', y); });
    all('[data-axz]', function (b) { var y = +b.getAttribute('data-axz') === (+S.size || 100); on(b, y); b.setAttribute('aria-pressed', y); });
    all('[data-axs]', function (b) { var y = +b.getAttribute('data-axs') === +S.scanMs; on(b, y); b.setAttribute('aria-pressed', y); });
    back.querySelector('[data-axm]').hidden = !S.scan;
    var w = back.querySelector('[data-axb=words]'), r = back.querySelector('[data-axb=reset]');
    if (w) w.hidden = !isOn('qwFab');
    r.hidden = !changed() && !was; r.textContent = was ? 'ביטול האיפוס' : 'חזרה למצב הרגיל';
    place();
  }
  function show(p) { page = p; var x = back.querySelector('.ax'); x.innerHTML = p ? about() : main(); x.scrollTop = 0; draw(); place(); x.querySelector('h2').focus({ preventScroll: true }); }
  function place() {
    if (!back) return;
    var x = back.querySelector('.ax'), W = back.offsetWidth, H = back.offsetHeight, z = back.getBoundingClientRect().width / W || 1, foot = S.scan ? 88 : 0;
    var up = W < 560; if (up) back.classList.add('sheet-up'); else back.classList.remove('sheet-up');
    if (up) { x.style.bottom = foot + 'px'; x.style.maxHeight = Math.round((H - foot) * .82) + 'px'; return; }
    var r = btn && btn.isConnected && btn.offsetWidth ? btn.getBoundingClientRect() : { left: 0, width: 0, bottom: 40 }, w = Math.min(460, W - 24), mid = (r.left + r.width / 2) / z;
    var left = Math.max(12, Math.min(W - w - 12, mid - w / 2)), t = Math.max(12, Math.min(r.bottom / z + 10, H - foot - 400));
    x.style.bottom = 'auto'; x.style.width = w + 'px'; x.style.left = left + 'px'; x.style.top = t + 'px'; x.style.maxHeight = (H - t - foot - 12) + 'px';
    x.style.setProperty('--ax-x', (mid - left) + 'px');
  }
  function open(from) {
    if (back) return close();
    btn = from && from.nodeType ? from : document.querySelector('[data-a11y]'); was = null; page = '';
    back = document.createElement('div'); back.className = 'ax-back';
    back.innerHTML = '<div class="ax" role="dialog" aria-modal="true" aria-labelledby="ax-title"></div>';
    document.body.appendChild(back); root.classList.add('ax-on'); if (btn) btn.classList.add('open');
    back.addEventListener('click', click); show('');
  }
  function close(silent) {
    if (!back) return; var b = back; back = null;
    root.classList.remove('ax-on'); if (btn) { btn.classList.remove('open'); if (silent !== true && btn.isConnected) btn.focus({ preventScroll: true }); }
    b.classList.add('closing'); setTimeout(function () { b.remove(); }, calm() ? 0 : 150);
  }
  function click(e) {
    e.stopPropagation();
    if (e.target === back) return close();
    var b = e.target.closest('button'), o = {}, n; if (!b) return;
    if ((n = b.getAttribute('data-ax'))) {
      o[n] = !isOn(n); was = null;
      if (n === 'links') o.cursor = o.links; if (n === 'qwFab') o.qw = o.qwFab;
      /* reading at the end is part of reading: switching it on brings the voice back */
      if (n === 'endRead' && o.endRead) o.voice = true;
      set(o); return draw();
    }
    if ((n = b.getAttribute('data-axz'))) { was = null; set({ size: +n }); draw(); return b.scrollIntoView({ block: 'nearest' }); }
    if ((n = b.getAttribute('data-axs'))) { set({ scanMs: +n }); if (timer) run(); return draw(); }
    n = b.getAttribute('data-axb');
    if (n === 'close') close();
    else if (n === 'about') show('about');
    else if (n === 'back') show('');
    else if (n === 'words') { var f = btn; close(true); A.host.words(f); }
    else if (n === 'reset') {
      var keep = { qw: S.qw, qwFab: S.qwFab, qwSound: S.qwSound }, old = JSON.parse(JSON.stringify(S));
      if (was) { o = was; was = null; } else { for (k in DEF) o[k] = DEF[k]; for (k in keep) o[k] = keep[k]; was = old; }
      set(o); draw();
    }
  }
  window.addEventListener('keydown', function (e) {
    if (!back) return;
    if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); return page ? show('') : close(); }
    if (e.key === 'Tab') {
      var l = [].slice.call(back.querySelectorAll('button,a[href]')).filter(function (b) { return b.offsetWidth; }), i = l.indexOf(document.activeElement);
      e.preventDefault(); l[i < 0 ? (e.shiftKey ? l.length - 1 : 0) : (i + (e.shiftKey ? -1 : 1) + l.length) % l.length].focus();
    }
    e.stopPropagation();
  }, true);
  document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('[data-a11y]'); if (b) { if (A.host.before) A.host.before(); open(b); } });
  window.addEventListener('resize', place);
  window.addEventListener('popstate', function () { close(true); });
  window.addEventListener('storage', function (e) { if (e.key === KEY || e.key === 'stg:mk_a11y') { read(); apply(); draw(); } });

  var A = window.A11yKit = { S: S, DEF: DEF, host: {}, set: set, save: save, apply: apply, calm: calm, caption: caption, open: open, close: close, items: items, choose: choose, on: function (f) { subs.push(f); } };
  var st = document.createElement('style'); st.id = 'ax-css'; st.textContent = CSS.join('\n'); document.head.appendChild(st);
  read(); apply();
  if (!document.body) document.addEventListener('DOMContentLoaded', scanApply);
})();
