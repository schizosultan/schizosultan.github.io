/* app.js — Aadyant Gautam site (works on all pages; each feature runs only if its markup exists) */
(function () {
  'use strict';

  /* ======= CONFIG — EDIT THESE ======= */
  var WA_NUMBER = '918109365202';
  var UPI_ID = 'aadyantjaatram@fam';
  var UPI_NAME = 'Aadyant Gautam';

  var root = document.documentElement;
  var $ = function (s, c) { return (c || document).querySelector(s); };
  var $$ = function (s, c) { return Array.prototype.slice.call((c || document).querySelectorAll(s)); };
  var money = function (n) { return '\u20B9' + Number(n).toLocaleString('en-IN'); };
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ======= TOAST ======= */
  var toastEl = $('#toast'), toastT;
  function toast(msg) {
    if (!toastEl) return;
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toastT);
    toastT = setTimeout(function () { toastEl.classList.remove('show'); }, 2200);
  }

  /* ======= THEME ======= */
  (function () {
    var btn = $('#themebtn'), icon = $('#theme-icon');
    if (!btn || !icon) return;
    var sun = icon.innerHTML;
    var moon = '<path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8z"/>';
    var mq = window.matchMedia('(prefers-color-scheme: dark)');
    var saved = null;
    try { saved = localStorage.getItem('theme'); } catch (e) {}
    if (saved === 'light' || saved === 'dark') root.setAttribute('data-theme', saved);
    function current() { return root.getAttribute('data-theme') || (mq.matches ? 'dark' : 'light'); }
    function paint() { icon.innerHTML = current() === 'dark' ? sun : moon; }
    paint();
    btn.addEventListener('click', function () {
      var next = current() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
      try { localStorage.setItem('theme', next); } catch (e) {}
      paint();
    });
    if (mq.addEventListener) mq.addEventListener('change', paint);
  })();

  /* ======= MOBILE MENU ======= */
  (function () {
    var btn = $('#menubtn'), drawer = $('#mdrawer');
    if (!btn || !drawer) return;
    function set(open) {
      drawer.classList.toggle('open', open);
      btn.setAttribute('aria-expanded', String(open));
      btn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
    btn.addEventListener('click', function () { set(!drawer.classList.contains('open')); });
    drawer.addEventListener('click', function (e) { if (e.target.closest('a')) set(false); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') set(false); });
    window.addEventListener('resize', function () { if (window.innerWidth > 760) set(false); });
  })();

  /* ======= SCROLL PROGRESS ======= */
  (function () {
    var bar = $('#prog');
    if (!bar) return;
    var tick = false;
    function update() {
      var h = root.scrollHeight - root.clientHeight;
      bar.style.width = (h > 0 ? (root.scrollTop / h) * 100 : 0) + '%';
      tick = false;
    }
    window.addEventListener('scroll', function () {
      if (!tick) { tick = true; requestAnimationFrame(update); }
    }, { passive: true });
    update();
  })();

  /* ======= REVEAL ON SCROLL ======= */
  (function () {
    var targets = $$('.card,.chart,.calc,.cat-wrap,.paybox,details,form,.lead,.facts,section .cta');
    targets.forEach(function (el) { if (!el.closest('.hero') || el.classList.contains('facts')) el.classList.add('rv'); });
    var all = $$('.rv,h2');
    if (!('IntersectionObserver' in window) || reduce) {
      all.forEach(function (el) { el.classList.add('in'); });
      return;
    }
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    all.forEach(function (el) { io.observe(el); });
  })();

  /* ======= HOVER GLOW + ORB PARALLAX ======= */
  document.addEventListener('mousemove', function (e) {
    root.style.setProperty('--px', (e.clientX / window.innerWidth - 0.5).toFixed(3));
    root.style.setProperty('--py', (e.clientY / window.innerHeight - 0.5).toFixed(3));
    var c = e.target.closest && e.target.closest('.card');
    if (c) {
      var r = c.getBoundingClientRect();
      c.style.setProperty('--mx', (e.clientX - r.left) + 'px');
      c.style.setProperty('--my', (e.clientY - r.top) + 'px');
    }
  }, { passive: true });

  /* ======= ROTATING HERO TEXT ======= */
  (function () {
    var el = $('#rot');
    if (!el || reduce) return;
    var words = ['reels & shorts', 'photo edits', 'essays & reports', 'presentations', 'frontend websites', 'colour grading', 'posters & logos'];
    var i = 0;
    setInterval(function () {
      el.classList.add('out');
      setTimeout(function () {
        i = (i + 1) % words.length;
        el.textContent = words[i];
        el.classList.remove('out');
      }, 280);
    }, 2400);
  })();

  /* ======= COUNT-UP NUMBERS ======= */
  (function () {
    var nums = $$('[data-n]');
    if (!nums.length || reduce || !('IntersectionObserver' in window)) return;
    nums.forEach(function (n) { n.textContent = '0'; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        io.unobserve(en.target);
        var el = en.target, to = +el.dataset.n, t0 = performance.now(), dur = 900;
        (function step(t) {
          var p = Math.min((t - t0) / dur, 1);
          el.textContent = Math.round(to * (1 - Math.pow(1 - p, 3)));
          if (p < 1) requestAnimationFrame(step);
        })(t0);
      });
    }, { threshold: 0.4 });
    nums.forEach(function (n) { io.observe(n); });
  })();

  /* ======= WORK FILTER ======= */
  (function () {
    var seg = $('.seg'), list = $('#worklist');
    if (!seg || !list) return;
    seg.addEventListener('click', function (e) {
      var b = e.target.closest('button[data-f]');
      if (!b) return;
      $$('button', seg).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
      var f = b.dataset.f;
      $$('.card', list).forEach(function (c) { c.hidden = !(f === 'all' || c.dataset.t === f); });
    });
  })();

  /* ======= QUOTE CALCULATOR ======= */
  var calcAdvance = 0;
  (function () {
    var calc = $('.calc');
    if (!calc) return;

    var BASE = { reel: 700, photo: 500, web: 4000 };
    var EXTRAS = [
      { id: 'grade',  n: 'Colour grading',        u: 'per 10 min', p: 1000 },
      { id: 'subs',   n: 'Subtitles',             u: 'up to 5 min', p: 200 },
      { id: 'thumb',  n: 'Thumbnail design',      u: 'each', p: 100 },
      { id: 'touch',  n: 'Basic photo touch-up',  u: 'each', p: 100 },
      { id: 'post',   n: 'Social post / poster',  u: 'each', p: 150 },
      { id: 'flyer',  n: 'Flyer / invitation',    u: 'each', p: 250 },
      { id: 'bcard',  n: 'Business card',         u: 'each', p: 250 },
      { id: 'menu',   n: 'Menu / price list',     u: 'each', p: 400 },
      { id: 'logo',   n: 'Simple logo',           u: 'each', p: 600 },
      { id: 'resume', n: 'Resume / CV',           u: 'each', p: 250 },
      { id: 'cover',  n: 'Cover letter',          u: 'each', p: 150 },
      { id: 'excel',  n: 'Excel / Sheets file',   u: 'basic, formulas', p: 300 },
      { id: 'bdoc',   n: 'Business document',     u: 'up to 5 pages', p: 400 },
      { id: 'proof',  n: 'Proofreading',          u: 'per 1,000 words', p: 150 },
      { id: 'essay',  n: 'Essay writing',         u: 'up to 500 words', p: 200 }
    ];
    var COMBO_PRICE = 5000, COMBO_SAVE = 400, MAX = 99;

    var tierBtn = $('.ppt-tier[aria-pressed="true"]');
    var state = { reel: 0, photo: 0, ppt: 0, tier: tierBtn ? +tierBtn.dataset.tier : 500, web: false, x: {} };
    EXTRAS.forEach(function (x) { state.x[x.id] = 0; });

    var COLORS = { web: 'var(--blue)', reel: 'var(--accent)', ppt: 'var(--cyan)', photo: 'var(--ink)', extra: 'var(--purple)' };

    /* build the "other services" panel */
    var host = $('#complete-rate-calculator');
    if (host) {
      var html = '<div class="extra-services"><div class="xtitle"><b>More services</b><span>Add anything from the rate card</span></div><div class="xlist">';
      EXTRAS.forEach(function (x) {
        html += '<div class="xrow"><div class="xname"><b>' + x.n + '</b><small>' + money(x.p) + ' \u00B7 ' + x.u + '</small></div>' +
          '<div class="xctrl"><button type="button" data-x="' + x.id + '" data-d="-1" aria-label="Fewer ' + x.n + '">\u2212</button>' +
          '<output id="n-x-' + x.id + '">0</output>' +
          '<button type="button" data-x="' + x.id + '" data-d="1" aria-label="More ' + x.n + '">+</button></div></div>';
      });
      host.innerHTML = html + '</div></div>';
    }

    var clamp = function (v) { return Math.max(0, Math.min(MAX, v)); };

    calc.addEventListener('click', function (e) {
      var b = e.target.closest('button');
      if (!b || !calc.contains(b)) return;
      if (b.classList.contains('ppt-tier')) {
        state.tier = +b.dataset.tier;
        if (state.ppt === 0) state.ppt = 1;
      } else if (b.dataset.k) {
        state[b.dataset.k] = clamp(state[b.dataset.k] + (+b.dataset.d));
      } else if (b.dataset.x) {
        state.x[b.dataset.x] = clamp(state.x[b.dataset.x] + (+b.dataset.d));
      } else return;
      render();
    });
    var webBox = $('#web');
    if (webBox) webBox.addEventListener('change', function () { state.web = webBox.checked; render(); });

    function compute() {
      var items = [], gross = 0;
      function add(g, label, amt) { items.push({ g: g, label: label, amt: amt }); gross += amt; }
      if (state.web) add('web', 'Frontend website', BASE.web);
      if (state.reel) add('reel', state.reel + ' \u00D7 Reel' + (state.reel > 1 ? 's' : ''), state.reel * BASE.reel);
      if (state.ppt) add('ppt', state.ppt + ' \u00D7 Presentation (' + ({ 500: '1\u20136', 700: '7\u201312', 900: '13+' }[state.tier]) + ' pgs)', state.ppt * state.tier);
      if (state.photo) add('photo', state.photo + ' \u00D7 Photo edit' + (state.photo > 1 ? 's' : ''), state.photo * BASE.photo);
      EXTRAS.forEach(function (x) {
        var q = state.x[x.id];
        if (q) add('extra', q + ' \u00D7 ' + x.n, q * x.p);
      });
      var save = (state.web && state.reel >= 2) ? COMBO_SAVE : 0;
      return { items: items, gross: gross, save: save, total: gross - save };
    }

    function render() {
      var r = compute();
      ['reel', 'photo', 'ppt'].forEach(function (k) { var o = $('#n-' + k); if (o) o.textContent = state[k]; });
      EXTRAS.forEach(function (x) { var o = $('#n-x-' + x.id); if (o) o.textContent = state.x[x.id]; });
      $$('.ppt-tier').forEach(function (t) { t.setAttribute('aria-pressed', String(+t.dataset.tier === state.tier)); });

      var rows = $('#rows');
      if (rows) {
        rows.innerHTML = '';
        r.items.forEach(function (it) {
          var dt = document.createElement('dt'), dd = document.createElement('dd');
          dt.textContent = it.label; dd.textContent = money(it.amt);
          rows.appendChild(dt); rows.appendChild(dd);
        });
        if (r.save) {
          var a = document.createElement('dt'), b = document.createElement('dd');
          a.textContent = 'Combo discount'; b.textContent = '\u2212' + money(r.save);
          rows.appendChild(a); rows.appendChild(b);
        }
      }

      var tot = $('#total'); if (tot) tot.textContent = money(r.total);
      var sv = $('#save'); if (sv) sv.textContent = r.save ? 'Combo applied \u2014 you save ' + money(r.save) + '!' : '';

      /* breakdown bar + legend */
      var sums = { web: 0, reel: 0, ppt: 0, photo: 0, extra: 0 };
      r.items.forEach(function (it) { sums[it.g] += it.amt; });
      Object.keys(sums).forEach(function (g) {
        var el = $('#st-' + g);
        if (el) el.style.width = r.gross ? (sums[g] / r.gross * 100) + '%' : '0';
      });
      var names = { web: 'Website', reel: 'Reels', ppt: 'PPT', photo: 'Photos', extra: 'Other' };
      var lg = $('#legend');
      if (lg) {
        lg.innerHTML = '';
        Object.keys(sums).forEach(function (g) {
          if (!sums[g]) return;
          var s = document.createElement('span'), d = document.createElement('b');
          d.style.background = COLORS[g];
          s.appendChild(d); s.appendChild(document.createTextNode(names[g] + ' ' + money(sums[g])));
          lg.appendChild(s);
        });
      }

      /* advance */
      calcAdvance = r.total ? (r.total < 200 ? r.total : Math.ceil(r.total / 2)) : 0;
      var adv = $('#adv');
      if (adv) {
        adv.textContent = !r.total ? 'Select items above to calculate your quote.'
          : r.total < 200 ? 'Orders under \u20B9200 are paid in full: ' + money(r.total) + ' upfront.'
          : '50% advance to lock your slot: ' + money(calcAdvance) + ' now, ' + money(r.total - calcAdvance) + ' on delivery.';
      }

      /* WhatsApp message */
      var send = $('#send');
      if (send) {
        var msg = 'Hi Aadyant, I\'d like a quote:\n';
        r.items.forEach(function (it) { msg += '- ' + it.label + ' (' + money(it.amt) + ')\n'; });
        if (r.save) msg += '- Combo discount (-' + money(r.save) + ')\n';
        msg += 'Estimated total: ' + money(r.total) + '\nAdvance: ' + money(calcAdvance);
        send.setAttribute('href', r.total ? 'https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(msg) : '#calculator');
        send.dataset.empty = r.total ? '' : '1';
      }
    }

    var send = $('#send');
    if (send) send.addEventListener('click', function (e) {
      if (send.dataset.empty) { e.preventDefault(); toast('Add at least one service first'); }
    });
    render();
  })();

  /* ======= UPI PAYMENT ======= */
  (function () {
    var amt = $('#payamt'), qr = $('#qr');
    if (!amt || !qr) return;
    var link = $('#upilink'), note = $('#paynote'), qrObj = null, loading = false, tmr;

    function loadQR(cb) {
      if (window.QRCode) return cb();
      if (loading) return;
      loading = true;
      var s = document.createElement('script');
      s.src = 'https://cdnjs.cloudflare.com/ajax/libs/qrcodejs/1.0.0/qrcode.min.js';
      s.onload = function () { loading = false; cb(); };
      s.onerror = function () { loading = false; toast('QR could not load \u2014 use the UPI button'); };
      document.head.appendChild(s);
    }
    function upiUrl(a) {
      return 'upi://pay?pa=' + encodeURIComponent(UPI_ID) + '&pn=' + encodeURIComponent(UPI_NAME) +
        '&am=' + a + '&cu=INR&tn=' + encodeURIComponent('Advance for work');
    }
    function update() {
      var a = Math.floor(+amt.value);
      if (!(a > 0)) { qr.hidden = true; if (link) link.setAttribute('href', '#pay'); if (note) note.textContent = 'Enter an amount to generate your UPI QR.'; return; }
      var url = upiUrl(a);
      if (link) link.setAttribute('href', url);
      if (note) note.textContent = 'Paying ' + money(a) + ' to ' + UPI_ID + '. Send the payment screenshot on WhatsApp.';
      qr.hidden = false;
      loadQR(function () {
        qr.innerHTML = '';
        qrObj = new QRCode(qr, { text: url, width: 176, height: 176, correctLevel: QRCode.CorrectLevel.M });
      });
    }
    amt.addEventListener('input', function () { clearTimeout(tmr); tmr = setTimeout(update, 250); });
    $$('.chips button').forEach(function (b) {
      b.addEventListener('click', function () { amt.value = b.dataset.amt; update(); });
    });
    var useQuote = $('#usequote');
    if (useQuote) useQuote.addEventListener('click', function () {
      if (!calcAdvance) return toast('Build a quote in the calculator first');
      amt.value = calcAdvance; update();
    });
    var copy = $('#copyupi');
    if (copy) copy.addEventListener('click', function () {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        navigator.clipboard.writeText(UPI_ID).then(function () { toast('UPI ID copied'); }, function () { toast(UPI_ID); });
      } else toast(UPI_ID);
    });
    $$('a[href="#pay"]').forEach(function (a) {
      if (a === link) return;
      a.addEventListener('click', function () { if (calcAdvance) { amt.value = calcAdvance; update(); } });
    });
    update();
  })();

  /* ======= CONTACT FORM -> WHATSAPP (form#brief) ======= */
  (function () {
    var f = $('#brief');
    if (!f) return;
    f.addEventListener('submit', function (e) {
      e.preventDefault();
      if (!f.checkValidity()) { f.reportValidity(); return; }
      var lines = ['Hi Aadyant, here is my project brief:'];
      $$('input,select,textarea', f).forEach(function (el) {
        if (!el.name || !el.value.trim()) return;
        var lab = el.closest('label');
        var name = lab ? lab.childNodes[0].textContent.trim() : el.name;
        lines.push(name + ': ' + el.value.trim());
      });
      window.open('https://wa.me/' + WA_NUMBER + '?text=' + encodeURIComponent(lines.join('\n')), '_blank', 'noopener');
    });
  })();
})();
