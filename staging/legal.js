/* Privacy and terms for the whole site: the one-time agreement after signing in, "report" on shared things, and messages to the site.
   Shared by index.html, presentations/index.html and legal/index.html. The texts themselves are in legal/index.html.
   When a text there changes in substance, raise V: every teacher is then asked once more.
   Plain ES5 on purpose: old iPads load this file as is. */
(function () {
  'use strict';
  var V = '2026-12-24';
  var TEST = /^\/staging(\/|$)/.test(location.pathname), P = !window.STAGING && TEST ? 'stg:' : '';
  var me = document.currentScript && document.currentScript.src || '', ROOT = me ? me.replace(/legal\.js.*$/, '') : '/';
  var MAIL = { service_id: 'service_6okjoih', template_id: 'template_barzqac', user_id: 'KNbe0MnyJapu7akXI' };

  function get(k) { try { return localStorage.getItem(P + k); } catch (e) { return null; } }
  function put(k, v) { try { localStorage.setItem(P + k, v); } catch (e) {} }
  function esc(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function url(tab) { return ROOT + 'legal/' + (tab ? '#' + tab : ''); }
  function link(tab, text) { return '<a class="gl-a" href="' + url(tab) + '" target="_blank" rel="noopener">' + text + '</a>'; }

  var CSS = [
    '.gl-back{position:fixed;top:0;right:0;bottom:0;left:0;z-index:400;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(18,40,54,.5);animation:gl-f .2s ease;direction:rtl}',
    '.gl{position:relative;box-sizing:border-box;width:100%;max-width:520px;max-height:100%;overflow:auto;background:#fff;color:#22313b;border:2px solid #e1e7eb;border-radius:22px;box-shadow:0 4px 0 #e1e7eb;padding:26px;font:16px/1.5 Rubik,"Segoe UI",Arial,sans-serif;text-align:start;animation:gl-p .22s ease}',
    '.gl h2{margin:0 0 6px;font-size:22px;line-height:1.3;font-weight:800;outline:none;padding-inline-end:46px}.gl.lock h2{padding:0}.gl p{margin:0 0 14px;color:#4f616c}',
    '.gl ul{list-style:none;margin:0 0 14px;padding:0}.gl li{position:relative;padding:9px 0;padding-inline-start:36px;border-bottom:1px solid #e9eff3}.gl li:last-child{border:0}.gl li svg{position:absolute;right:0;top:9px;width:24px;height:24px;color:#1686b5}',
    '.gl-links{display:flex;flex-wrap:wrap;gap:0 20px;margin:0 0 10px}.gl-a{display:inline-flex;align-items:center;min-height:44px;color:#146c96;font-weight:700;text-decoration:underline;text-underline-offset:3px}',
    '.gl-sw{display:flex;align-items:center;gap:12px;width:100%;box-sizing:border-box;min-height:56px;margin:0 0 18px;padding:12px 14px;border:2px solid #e1e7eb;border-radius:16px;background:#fff;color:inherit;font:inherit;font-weight:700;text-align:start;cursor:pointer}',
    '.gl-sw i{position:relative;flex:none;width:48px;height:28px;border-radius:99px;background:#8fa3af;transition:background .15s}.gl-sw i:after{content:"";position:absolute;top:3px;right:3px;width:22px;height:22px;border-radius:50%;background:#fff;box-shadow:0 1px 3px rgba(0,0,0,.25);transition:right .15s}.gl-sw[aria-checked=true] i{background:#58cc02}.gl-sw[aria-checked=true] i:after{right:23px}',
    '.gl-row{display:flex;flex-wrap:wrap;gap:12px}.gl-b{flex:1 1 150px;min-height:46px;padding:10px 20px;border:2px solid #e1e7eb;border-radius:16px;background:#fff;box-shadow:0 4px 0 #e1e7eb;color:#22313b;font:inherit;font-weight:800;cursor:pointer}.gl-b.go{border-color:#58cc02;background:#58cc02;box-shadow:0 4px 0 #46a302;color:#fff}.gl-b:active{transform:translateY(4px);box-shadow:none}.gl-b:disabled{opacity:.45;cursor:default;transform:none}',
    '.gl-x{position:absolute;top:14px;left:14px;width:44px;height:44px;border:0;border-radius:50%;background:#f2f6f9;color:#4f616c;font:inherit;font-size:18px;cursor:pointer}',
    '.gl-ch{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.gl-ch button{min-height:44px;padding:6px 14px;border:2px solid #e1e7eb;border-radius:99px;background:#fff;color:#22313b;font:inherit;font-weight:700;cursor:pointer}.gl-ch button[aria-checked=true]{border-color:#1cb0f6;background:#e7f4fc;color:#14618c}',
    '.gl label{display:block;margin:0 0 6px;font-weight:700}.gl textarea,.gl input{box-sizing:border-box;width:100%;min-height:46px;margin:0 0 14px;padding:10px 12px;border:2px solid #e1e7eb;border-radius:12px;background:#fff;color:inherit;font:inherit}.gl .gl-st{min-height:24px;margin:0 0 8px;font-weight:700;color:#a8322b}',
    '.gl :focus-visible{outline:3px solid #1686b5;outline-offset:2px}',
    '@keyframes gl-f{from{opacity:0}}@keyframes gl-p{from{opacity:0;transform:scale(.94)}}.gl-back.out{opacity:0;transition:opacity .15s}html.a11y-nomotion .gl-back,html.a11y-nomotion .gl{animation:none}@media(prefers-reduced-motion:reduce){.gl-back,.gl{animation:none}}',
    '@media(max-width:560px){.gl-back{align-items:flex-end;padding:0}.gl{border-radius:22px 22px 0 0;padding:22px 18px 26px}}',
    'html.a11y-contrast .gl p{color:#000}html.a11y-contrast .gl-b.go{background:#1f6b00;border-color:#000}'
  ].join('\n');

  var open = null;
  function dialog(html, o) {
    o = o || {};
    if (open) open.close(true);
    if (!document.getElementById('gl-css')) { var st = document.createElement('style'); st.id = 'gl-css'; st.textContent = CSS; document.head.appendChild(st); }
    var from = document.activeElement, b = document.createElement('div'), hid = [];
    b.className = 'gl-back';
    b.innerHTML = '<div class="gl' + (o.lock ? ' lock' : '') + '" role="dialog" aria-modal="true" aria-labelledby="gl-t">' + (o.lock ? '' : '<button type="button" class="gl-x" data-x aria-label="סגירה">✕</button>') + html + '</div>';
    [].forEach.call(document.body.children, function (n) { if (!n.inert && n.tagName !== 'SCRIPT' && n.tagName !== 'STYLE') { n.inert = true; hid.push(n); } });
    document.body.appendChild(b);
    function key(e) {
      if (e.key === 'Escape') { e.preventDefault(); e.stopImmediatePropagation(); if (!o.lock) api.close(); return; }
      if (e.key !== 'Tab') return;
      var l = [].filter.call(b.querySelectorAll('button:not([disabled]),a[href],input,textarea'), function (n) { return n.offsetWidth; }), i = l.indexOf(document.activeElement);
      if (!l.length) return;
      e.preventDefault(); e.stopImmediatePropagation();
      l[i < 0 ? (e.shiftKey ? l.length - 1 : 0) : (i + (e.shiftKey ? -1 : 1) + l.length) % l.length].focus();
    }
    var api = open = { el: b, close: function (now) {
      if (open !== api) return; open = null; document.removeEventListener('keydown', key, true);
      hid.forEach(function (n) { n.inert = false; });
      if (now) b.remove(); else { b.classList.add('out'); setTimeout(function () { b.remove(); }, 160); }
      if (from && from.isConnected && from.focus) from.focus({ preventScroll: true });
    } };
    document.addEventListener('keydown', key, true);
    b.addEventListener('click', function (e) { if (!o.lock && (e.target === b || e.target.closest('[data-x]'))) api.close(); });
    var t = b.querySelector('h2'); if (t) { t.id = 'gl-t'; t.tabIndex = -1; t.focus({ preventScroll: true }); }
    return api;
  }
  function flip(b) { var y = b.getAttribute('aria-checked') !== 'true'; b.setAttribute('aria-checked', y); return y; }
  function sw(text) { return '<button type="button" class="gl-sw" role="switch" aria-checked="false"><i aria-hidden="true"></i><span>' + text + '</span></button>'; }
  function ico(d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + d + '</svg>'; }

  /* ---------- the agreement ---------- */
  function ok(uid) { return get('mk_terms:' + uid) === V; }
  function gate(name, yes, no) {
    var d = dialog('<h2>לפני שממשיכים</h2><p>ארבעה דברים שחשוב לדעת. מאשרים אותם פעם אחת.</p><ul>' +
      '<li>' + ico('<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>') + 'החשבון הוא למבוגרים שעובדים עם ילדים, מגיל 18.</li>' +
      '<li>' + ico('<path d="M12 3 5 6v6c0 4 3 7 7 9 4-2 7-5 7-9V6Z"/><path d="m9 12 2 2 4-4"/>') + 'לתלמיד נותנים כינוי. שם מלא, תמונה והערות נשמרים רק עם אישור כתוב מההורים.</li>' +
      '<li>' + ico('<path d="M12 16V5M8 9l4-4 4 4M5 19h14"/>') + 'מעלים ומשתפים רק מה שמותר לנו להשתמש בו.</li>' +
      '<li>' + ico('<path d="M7 18a4 4 0 0 1-.6-8A6 6 0 0 1 18 9.500a4.300 4.300 0 0 1-1 8.500Z"/>') + 'המידע נשמר בשרתים של Google, שיכולים להיות מחוץ לישראל.</li></ul>' +
      '<div class="gl-links">' + link('privacy', 'מדיניות הפרטיות') + link('terms', 'תנאי השימוש') + '</div>' +
      sw('קראתי, הבנתי ואני מסכים או מסכימה') +
      '<div class="gl-row"><button type="button" class="gl-b go" data-yes disabled>להמשיך</button><button type="button" class="gl-b" data-no>התנתקות</button></div>', { lock: true });
    var go = d.el.querySelector('[data-yes]');
    d.el.querySelector('.gl-sw').addEventListener('click', function () { go.disabled = !flip(this); });
    go.addEventListener('click', function () { d.close(); yes(); });
    d.el.querySelector('[data-no]').addEventListener('click', function () { d.close(); no(); });
  }
  /* resolves true when this account agreed to the present version (now or before), false when it chose to sign out.
     Nothing about the teacher should be written before it resolves true */
  function check(F, u, signOut) {
    if (!u || ok(u.uid)) return Promise.resolve(true);
    var path = 'members/' + u.uid, D = F.db.doc(path);
    function save() { put('mk_terms:' + u.uid, V); var t = { terms: { v: V, at: Date.now() } }; if (!TEST && D.merge) setTimeout(function () { D.merge(t).catch(function () {}); }, 4000); }
    function read() { return D.get ? Promise.race([D.get(), new Promise(function (r) { setTimeout(r, 5000); })]).then(function (s) { var m = s && s.exists && s.data(); return !!(m && m.terms && m.terms.v === V); }, function () { return false; }) : Promise.resolve(false); }
    return read().then(function (was) {
      if (was) { put('mk_terms:' + u.uid, V); return true; }
      return new Promise(function (res) { gate('', function () { save(); res(true); }, function () { res(false); if (signOut) signOut(); }); });
    });
  }

  /* ---------- messages to the site: no account needed ---------- */
  function send(p) {
    if (TEST) return Promise.resolve('test');
    return fetch('https://api.emailjs.com/api/v1.0/email/send', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ service_id: MAIL.service_id, template_id: MAIL.template_id, user_id: MAIL.user_id,
      template_params: { link: location.origin + '/#admin', subject: p.subject, message: p.message, from_name: p.name || '', from_email: p.email || '', reply_to: p.email || '' } }) }).then(function (r) { if (!r.ok) throw Error('mail'); return 'sent'; });
  }
  var WHY = [['child', 'רואים ילד או פרט אישי'], ['copy', 'זכויות יוצרים'], ['bad', 'תוכן פוגע'], ['other', 'סיבה אחרת']];
  /* o: { id, title, kind, author, user } */
  function report(o) {
    var why = '', d = dialog('<h2>דיווח על תוכן</h2><p>הדיווח על "' + esc(o.title || 'שיתוף') + '" מגיע ישר למנהלי האתר. מי ששיתף לא רואה מי דיווח.</p>' +
      '<div class="gl-ch" role="radiogroup" aria-label="מה הבעיה?">' + WHY.map(function (w) { return '<button type="button" role="radio" aria-checked="false" data-w="' + w[0] + '">' + w[1] + '</button>'; }).join('') + '</div>' +
      '<label for="gl-m">פרטים, לא חובה</label><textarea id="gl-m" rows="3" maxlength="1500"></textarea>' +
      (o.user ? '' : '<label for="gl-e">כתובת מייל לתשובה, לא חובה</label><input id="gl-e" type="email" dir="ltr" maxlength="120" autocomplete="email">') +
      '<p class="gl-st" role="status"></p><div class="gl-row"><button type="button" class="gl-b go" data-yes disabled>שליחת הדיווח</button><button type="button" class="gl-b" data-x>ביטול</button></div>');
    var go = d.el.querySelector('[data-yes]'), st = d.el.querySelector('.gl-st');
    [].forEach.call(d.el.querySelectorAll('[data-w]'), function (b) { b.addEventListener('click', function () { why = b.getAttribute('data-w'); [].forEach.call(d.el.querySelectorAll('[data-w]'), function (x) { x.setAttribute('aria-checked', x === b); }); go.disabled = false; }); });
    go.addEventListener('click', function () {
      go.disabled = true; st.textContent = 'שולחים…';
      var e = d.el.querySelector('#gl-e'), u = o.user || {}, w = WHY.filter(function (x) { return x[0] === why; })[0][1];
      send({ subject: '🚩 דיווח על תוכן בקהילה: ' + w, message: 'סיבה: ' + w + '\nתוכן: ' + (o.title || '') + ' (' + (o.kind || '') + ')\nמזהה: ' + o.id + '\nשיתף: ' + (o.author || '') + '\n\n' + d.el.querySelector('#gl-m').value.trim(), name: u.displayName || '', email: u.email || (e ? e.value.trim() : '') })
        .then(function (r) { d.close(); if (o.toast) o.toast(r === 'test' ? 'בגרסת הבדיקה הדיווח לא נשלח באמת' : 'הדיווח נשלח. תודה ששמרתם על הקהילה'); },
          function () { go.disabled = false; st.textContent = 'הדיווח לא נשלח. בודקים את החיבור ומנסים שוב.'; });
    });
  }

  window.SiteLegal = { V: V, TEST: TEST, url: url, link: link, ok: ok, check: check, gate: gate, report: report, send: send, dialog: dialog };
})();
