/* Mawqif English - recording upload to Drive.
   Loaded after the page's own script: replaces the "not configured" fallback
   with a real upload, a progress panel, a receipt from the receiver, and a
   visible failure that always leaves the recording downloadable. */
(function () {
  var EXEC = 'https://script.google.com/macros/s/AKfycbw1Gnl47evJ01C49oLDKQQjk_K0dP65OmQZXtUudeRB7I7tJVpbUNszdmCEP9LK9aia/exec';
  var KEY = 'OkoG0QXEZF_K5ytFyen7ZIQJ';
  var MAX = 20 * 1024 * 1024;
  var busy = false;
  var styled = false;

  function mb(n) { return n < 1048576 ? Math.round(n / 1024) + ' KB' : (n / 1048576).toFixed(1) + ' MB'; }

  function style() {
    if (styled) return;
    styled = true;
    var st = document.createElement('style');
    st.textContent = '@keyframes vtSlide{0%{margin-left:-40%}100%{margin-left:100%}}'
      + '.vt-bar.run{width:40%!important;animation:vtSlide 1.1s linear infinite}';
    document.head.appendChild(st);
  }

  function host(btn) {
    var w = (btn && btn.closest) ? btn.closest('.vt-widget') : null;
    return w || document.querySelector('.vt-widget');
  }
  function slot(w) {
    if (!w) return null;
    var s = w.querySelector('.vt-up');
    if (!s) {
      s = document.createElement('div');
      s.className = 'vt-up';
      s.style.marginTop = '12px';
      w.appendChild(s);
    }
    return s;
  }

  function panel(s) {
    style();
    s.innerHTML = '<div class="card" style="padding:12px">'
      + '<b class="small vt-txt">بنجهّز التسجيل…</b>'
      + '<div style="height:10px;background:#e9e9e9;border-radius:6px;overflow:hidden;margin-top:8px">'
      + '<div class="vt-bar" style="height:100%;width:0%;background:#2e7d32;transition:width .2s"></div></div>'
      + '<div class="small muted vt-note" style="margin-top:6px">سيب الصفحة مفتوحة لحد ما يخلص.</div></div>';
    var bar = s.querySelector('.vt-bar'), txt = s.querySelector('.vt-txt');
    return {
      set: function (label, pct) {
        if (txt) txt.textContent = label;
        if (!bar) return;
        if (pct === null) { bar.className = 'vt-bar run'; bar.style.width = '40%'; }
        else { bar.className = 'vt-bar'; bar.style.width = Math.max(0, Math.min(100, pct)) + '%'; }
      }
    };
  }

  function failed(s, msg, blob, name, btn) {
    busy = false;
    if (btn) { btn.disabled = false; btn.textContent = 'شوف البلان'; }
    var url = URL.createObjectURL(blob);
    s.innerHTML = '<div class="card" style="padding:12px;border:2px solid #e2a3a3">'
      + '<b>⚠️ الرفع مافيش</b>'
      + '<div class="small" style="margin-top:6px">' + msg + '</div>'
      + '<div class="small muted" style="margin-top:6px">تسجيلك عندك زي ما هو. نزّله الأول، وبعدها جرّب تاني.</div>'
      + '<div class="wrap" style="margin-top:10px">'
      + '<a class="btn soft sm" download="' + name + '" href="' + url + '">⬇️ نزّل التسجيل</a>'
      + '<button class="btn primary sm vt-retry">جرّب تاني</button></div></div>';
    var r = s.querySelector('.vt-retry');
    if (r) r.onclick = function () { send(blob, name, btn, s); };
  }

  function done(s, r, lv) {
    LS.set('sentTask_' + lv, true);
    s.innerHTML = '<div class="card" style="padding:12px;border:2px solid #8bc34a">'
      + '<b>✅ اتسجل في درايف</b>'
      + '<div class="small" style="margin-top:6px">الملف: <b>' + r.name + '</b> · ' + mb(r.size) + '</div>'
      + '<div class="small muted" style="margin-top:4px">مكانه: فولدر «تسجيلات مَوقِف» في حسابك على جوجل.</div>'
      + '<div class="wrap" style="margin-top:10px">'
      + '<a class="btn soft sm" target="_blank" rel="noopener" href="' + r.url + '">افتح الملف في درايف</a>'
      + '<button class="btn primary sm vt-next">كمّل</button></div></div>';
    var n = s.querySelector('.vt-next');
    if (n) n.onclick = function () {
      var st = nextStep();
      if (st) openUnit(st.lv.code, st.u.n); else go('path');
    };
  }

  function send(blob, name, btn, s) {
    s = s || slot(host(btn));
    if (!s) return;
    if (blob.size > MAX) {
      failed(s, 'التسجيل أطول من الحد (' + mb(MAX) + '). سجّل مدة أقصر.', blob, name, btn);
      return;
    }
    var ui = panel(s);
    ui.set('بنجهّز التسجيل…', 2);
    var fr = new FileReader();
    fr.onprogress = function (e) {
      if (e.lengthComputable) ui.set('بنجهّز التسجيل… ' + Math.round((e.loaded / e.total) * 100) + '%', (e.loaded / e.total) * 88);
    };
    fr.onerror = function () { failed(s, 'مش قادر أقرا التسجيل من المتصفح.', blob, name, btn); };
    fr.onload = function () {
      var url = String(fr.result || '');
      var b64 = url.slice(url.indexOf(',') + 1);
      ui.set('بيتبعت للدرايف…', null);
      var body = JSON.stringify({
        key: KEY, name: name, mime: blob.type || 'audio/webm',
        level: (vt && vt.lv) || S.level, data: b64
      });
      var x = new XMLHttpRequest();
x.timeout = 240000;       x.open('POST', EXEC, true);
      x.setRequestHeader('Content-Type', 'text/plain;charset=utf-8');
      x.onload = function () {
        var r = null;
        try { r = JSON.parse(x.responseText || '{}'); } catch (err) {}
        if (x.status === 200 && r && r.ok) done(s, r, (vt && vt.lv) || S.level);
        else failed(s, 'الخادم رفض الملف (' + ((r && r.error) ? r.error : 'HTTP ' + x.status) + ').', blob, name, btn);
      };
      x.onerror = function () { failed(s, 'مش قادر أوصل لخادم الرفع. اتأكد من النت وجرّب تاني.', blob, name, btn); };
      x.ontimeout = function () { failed(s, 'الرفع خد وقت طويل واتقطع.', blob, name, btn); };
      x.send(body);
    };
    fr.readAsDataURL(blob);
  }

  function start(btn) {
    if (busy) return;
    if (!vt || !vt.url) { toast('سجّل الأول، وبعدها شوف البلان.'); return; }
    var lv = vt.lv || S.level;
    var stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
    busy = true;
    if (btn) { btn.disabled = true; btn.textContent = 'بيترفع…'; }
    fetch(vt.url).then(function (r) { return r.blob(); }).then(function (blob) {
      send(blob, 'mawqif-' + lv + '-' + stamp + '.webm', btn, null);
    }).catch(function () {
      busy = false;
      if (btn) { btn.disabled = false; btn.textContent = 'شوف البلان'; }
      toast('مش قادر أوصل للتسجيل. جرّب تسجّل تاني.');
    });
  }

  document.addEventListener('click', function (e) {
    var b = (e.target && e.target.closest) ? e.target.closest('[data-vt="plan"]') : null;
    if (!b) return;
    e.preventDefault();
    e.stopPropagation();
    start(b);
  }, true);

  window.vtSend = function (btn) { start(btn); };
})();
