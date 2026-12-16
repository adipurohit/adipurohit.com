// Motion + easter eggs. Everything here is optional polish; the site works without it.
(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var root = document.documentElement;

  /* ---------------- toast ---------------- */
  var toastEl, toastTimer;
  function toast(msg, ms) {
    if (!toastEl) {
      toastEl = document.createElement('div');
      toastEl.className = 'toast';
      toastEl.setAttribute('role', 'status');
      document.body.appendChild(toastEl);
    }
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { toastEl.classList.remove('show'); }, ms || 3200);
  }

  /* ---------------- scroll reveal ---------------- */
  if (!reduce && 'IntersectionObserver' in window) {
    var sel = '.hero-grid > *, .hero .quote, .section > h2, .proj, .exp li, .focus div, .plain li, .contact p, .contact .big-link,' +
              '.journal .hero > *, .step, .card, .specs, .journal .section > .photo, .dek, .journal .big';
    var els = document.querySelectorAll(sel);
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.06 });
    els.forEach(function (el, i) {
      // stagger siblings a little
      var idx = Array.prototype.indexOf.call(el.parentNode.children, el);
      el.style.setProperty('--d', Math.min(idx, 6) * 60 + 'ms');
      el.classList.add('reveal');
      io.observe(el);
    });
  }

  /* ---------------- console hello ---------------- */
  try {
    console.log('%c  ┌─┴─┴─┴─┐\n ─┤ ADI   ├─\n ─┤ v2.0  ├─\n  └─┬─┬─┬─┘', 'color:#c2531c;font-family:monospace;font-size:13px');
    console.log('%cOh hey, you opened the console. Respect.\nThere are 4 secrets on this site. Press ? for a hint.\nWant to build something? contact.adi.purohit@gmail.com', 'color:#23978c;font-family:monospace');
  } catch (e) {}

  /* ---------------- egg 1: chip boot sequence (click the logo 5 times) ---------------- */
  var mark = document.querySelector('.mark svg');
  if (mark) {
    var clicks = 0, clickTimer, link = mark.parentNode;
    link.addEventListener('click', function (e) {
      e.preventDefault();
      clicks++;
      clearTimeout(clickTimer);
      if (clicks >= 5) { clicks = 0; boot(); return; }
      if (clicks >= 2) { mark.classList.remove('zap'); void mark.offsetWidth; mark.classList.add('zap'); }
      clickTimer = setTimeout(function () {
        // a single click still works like a normal home link
        if (clicks === 1) {
          if (location.pathname === '/') window.scrollTo({ top: 0, behavior: reduce ? 'auto' : 'smooth' });
          else location.href = link.getAttribute('href');
        }
        clicks = 0;
      }, 380);
    });
  }
  function boot() {
    if (document.querySelector('.serial')) return;
    var steps = ['LIMITS', 'TEMP1', 'TEMP2', 'MODEM', 'SIM', 'SIGNAL', 'NETWORK', 'GPS', 'DATA', 'SERVER', 'UPLOAD'];
    var box = document.createElement('div');
    box.className = 'serial';
    box.innerHTML = '<div class="serial-bar"><span>serial monitor · 115200 baud</span><button type="button" aria-label="Close">×</button></div><pre></pre>';
    document.body.appendChild(box);
    var pre = box.querySelector('pre');
    box.querySelector('button').onclick = function () { box.remove(); };
    var lines = ['>> booting adi v2.0 ...', '>> running self-test'];
    steps.forEach(function (s) {
      var pad = (s + ' ..............').slice(0, 14);
      lines.push('   ' + pad + ' PASS');
    });
    lines.push('', '>> all checks passed.', '>> hello. thanks for clicking things.', '>> uploading to recruiter ... [press × to cancel]');
    var i = 0;
    (function next() {
      if (!document.body.contains(box)) return;
      pre.textContent += lines[i] + '\n';
      pre.scrollTop = pre.scrollHeight;
      i++;
      if (i < lines.length) setTimeout(next, reduce ? 0 : (lines[i - 1].indexOf('PASS') > -1 ? 140 : 380));
    })();
  }

  /* ---------------- egg 2: Konami code wakes up Cosmo ---------------- */
  var code = ['ArrowUp', 'ArrowUp', 'ArrowDown', 'ArrowDown', 'ArrowLeft', 'ArrowRight', 'ArrowLeft', 'ArrowRight', 'b', 'a'];
  var pos = 0;
  document.addEventListener('keydown', function (e) {
    var k = e.key.length === 1 ? e.key.toLowerCase() : e.key;
    pos = (k === code[pos]) ? pos + 1 : (k === code[0] ? 1 : 0);
    if (pos === code.length) { pos = 0; cosmo(); }
  });
  function cosmo() {
    if (document.querySelector('.cosmo')) return;
    var c = document.createElement('div');
    c.className = 'cosmo';
    c.setAttribute('aria-hidden', 'true');
    c.innerHTML = '<svg viewBox="0 0 64 64"><rect x="6" y="14" width="52" height="38" rx="10" class="c-body"/><rect x="26" y="4" width="12" height="12" rx="3" class="c-body"/><circle cx="32" cy="33" r="14" class="c-lens"/><circle cx="32" cy="33" r="6" class="c-pupil"/><circle cx="35" cy="30" r="2" fill="#fff"/></svg>';
    document.body.appendChild(c);
    var pupil = c.querySelector('.c-pupil');
    function look(ev) {
      var r = c.getBoundingClientRect();
      var dx = ev.clientX - (r.left + r.width / 2), dy = ev.clientY - (r.top + r.height / 2);
      var d = Math.hypot(dx, dy) || 1, m = Math.min(6, d / 30);
      pupil.setAttribute('cx', 32 + dx / d * m); pupil.setAttribute('cy', 33 + dy / d * m);
    }
    document.addEventListener('mousemove', look);
    toast('Cosmo is awake. He swivels to read AprilTags. Now he reads you.', 4200);
    setTimeout(function () { c.classList.add('bye'); document.removeEventListener('mousemove', look); setTimeout(function () { c.remove(); }, 600); }, 20000);
  }

  /* ---------------- egg 3: left-handed mode ---------------- */
  var lefty = document.querySelector('.quote, .note');
  if (lefty && /left-handed/i.test(lefty.textContent)) {
    lefty.classList.add('lefty');
    lefty.title = 'try clicking me';
    lefty.addEventListener('click', function () {
      if (reduce) { toast('now you see it my way.'); return; }
      document.body.classList.add('mirror');
      toast('now you see it my way.');
      setTimeout(function () { document.body.classList.remove('mirror'); }, 1600);
    });
  }

  /* ---------------- egg 4: type "solder" ---------------- */
  var typed = '';
  document.addEventListener('keydown', function (e) {
    if (e.target.closest && e.target.closest('input, textarea')) return;
    if (e.key.length !== 1) return;
    typed = (typed + e.key.toLowerCase()).slice(-6);
    if (typed === 'solder') solder();
  });
  function solder() {
    toast('*tssss* flux smoke achieved. every board on this site went through this.', 3600);
    if (reduce) return;
    for (var i = 0; i < 26; i++) {
      var s = document.createElement('span');
      s.className = 'spark';
      s.style.left = (40 + Math.random() * 20) + 'vw';
      s.style.top = (40 + Math.random() * 20) + 'vh';
      s.style.setProperty('--x', (Math.random() * 2 - 1) * 260 + 'px');
      s.style.setProperty('--y', (Math.random() * 2 - 1) * 220 + 'px');
      s.style.animationDelay = Math.random() * 120 + 'ms';
      document.body.appendChild(s);
      setTimeout(function (el) { return function () { el.remove(); }; }(s), 1300);
    }
  }

  /* ---------------- ? = hint panel, t = theme, g h / g p = go ---------------- */
  var gPressed = false, gTimer;
  document.addEventListener('keydown', function (e) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.target.closest && e.target.closest('input, textarea, dialog')) return;
    if (e.key === '?') { hints(); return; }
    if (e.key === 't') { var b = document.querySelector('.theme-toggle'); if (b) b.click(); return; }
    if (e.key === 'g') { gPressed = true; clearTimeout(gTimer); gTimer = setTimeout(function () { gPressed = false; }, 800); return; }
    if (gPressed && e.key === 'h') { location.href = '/'; }
    if (gPressed && e.key === 'p') { location.href = '/portfolio/'; }
  });
  function hints() {
    var open = document.querySelector('.hints');
    if (open) { open.remove(); return; }
    var h = document.createElement('div');
    h.className = 'hints';
    h.innerHTML = '<div class="serial-bar"><span>~/secrets.txt</span><button type="button" aria-label="Close">×</button></div>' +
      '<pre>shortcuts\n---------\n  t      toggle light / dark\n  g h    go home\n  g p    go to portfolio\n  ?      this file\n\nsecrets (4)\n-----------\n  - my logo really does not like being poked\n  - an old cheat code wakes a robot\n  - one sentence here is left-handed\n  - type what every board on this site went through</pre>';
    document.body.appendChild(h);
    h.querySelector('button').onclick = function () { h.remove(); };
  }
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') { ['.hints', '.serial'].forEach(function (s) { var el = document.querySelector(s); if (el) el.remove(); }); }
  });
})();
