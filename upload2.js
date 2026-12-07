/* Mawqif English - silent upload of the learner's recording.
   The upload starts the moment the learner stops recording. One automatic
   retry on failure. On success there is no receipt: the learner goes straight
   to the plan. Nothing here mentions Drive, file names or links. */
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

  function widgetOf(btn) {
    var w = (btn && btn.closest) ? btn.closest('.vt-widget') : null;
    return w || document.querySelector('.vt-widget');
  }
  function slot(w) {
    if (!w) return null;
    var s = w.querySelector('.vt-up');
    if (!s) {
      s = document.createElement('div');
      s.className = 'vt-up';
      s.style.marginTop = '8px';
      w.appendChild(s);
    }
    return s;
  }
  function note(s, text, spinning) {
    if (!s) return;
    style();
    s.innerHTML = '<div class="small muted" style="margin-top:8px">' + text + '</div>'
      + (spinning ? '<div style="height:8px;background:#e9e9e9;border-radius:6px;overflow:hidden;margin-top:6px">'
        + '<div class="vt-bar run" style="height:100%;width:40%;background:#2e7d32"></div></div>' : '');
  }
  function clear(s) { if (s) s.innerHTML = ''; }

  function level() { return (typeof vt !== 'undefined' && vt.lv) ? vt.lv : ((typeof S !== 'undefined' && S.level) ? S.level : 'A1'); }

  function signal(state) {
    try {
      document.body.setAttribute('data-mawqif-upload', state);
      document.dispatchEvent(new CustomEvent('mawqif:upload', { detail: { state: state } }));
    } catch (e) {}
  }

  function fail(btn, s, msg) {
    busy = false;
    if (btn) { btn.disabled = false; btn.textContent = 'شوف البلان'; }
    if (s) s.innerHTML = '<div class="small" style="margin-top:8px;color:#b3261e">' + (msg || 'مش عارف أكمّل دلوقتي. جرّب تسجّل تاني.') + '</div>';
    signal('failed');
  }

  function succeed(btn, s) {
    busy = false;
    clear(s);
    if (btn) { btn.disabled = true; btn.textContent = 'تم الرفع ✓'; }
    try { LS.set('sentTask_' + level(), true); } catch (e) {}
    signal('ok');
    try { if (typeof go === 'function') go('path'); } catch (e) {}
  }

  function post(body, cb) {
    var x = new XMLHttpRequest();
    x.timeout = 240000;
    x.open('POST', EXEC, true);
    x.setRequestHeader('Content-Type', 'text/plain;charset=utf-8');
    x.onload = function () {
      var r = null;
      try { r = JSON.parse(x.responseText || '{}'); } catch (e) {}
      cb(x.status === 200 && r && r.ok ? null : 'server');
    };
    x.onerror = function () { cb('net'); };
    x.ontimeout = function () { cb('timeout'); };
    try { x.send(body); } catch (e) { cb('send'); }
  }

  function send(blob, name, btn, s, attempt) {
    attempt = attempt || 1;
    signal('sending');
    note(s, 'ثانية واحدة…', true);
    var fr = new FileReader();
    fr.onerror = function () { fail(btn, s); };
    fr.onload = function () {
      var u = String(fr.result || '');
      var b64 = u.slice(u.indexOf(',') + 1);
      var body = JSON.stringify({ key: KEY, name: name, mime: blob.type || 'audio/webm', level: level(), data: b64 });
      post(body, function (err) {
        if (!err) { succeed(btn, s); return; }
        if (attempt < 2) { setTimeout(function () { send(blob, name, btn, s, attempt + 1); }, 1500); return; }
        fail(btn, s);
      });
    };
    fr.readAsDataURL(blob);
  }

  function upload(btn) {
    if (busy) return;
    if (typeof vt === 'undefined' || !vt.url) return;
    busy = true;
    if (btn) { btn.disabled = true; btn.textContent = 'ثانية واحدة…'; }
    var s = slot(widgetOf(btn));
    fetch(vt.url).then(function (r) { return r.blob(); }).then(function (blob) {
      if (!blob || !blob.size) { fail(btn, s); return; }
      if (blob.size > MAX) { fail(btn, s, 'التسجيل طويل شوية. سجّل مدة أقصر.'); return; }
      var stamp = new Date().toISOString().slice(0, 16).replace(/[-:T]/g, '');
      send(blob, 'mawqif-' + level() + '-' + stamp + '.webm', btn, s, 1);
    }).catch(function () { fail(btn, s); });
  }

  function waitForBlob(prev, tries) {
    tries = tries || 0;
    if (typeof vt !== 'undefined' && vt.url && vt.url !== prev) { upload(null); return; }
    if (tries > 40) return;
    setTimeout(function () { waitForBlob(prev, tries + 1); }, 150);
  }

  document.addEventListener('click', function (e) {
    var t = e.target;
    if (!t || !t.closest) return;
    var rec = t.closest('[data-vt="rec"]');
    if (rec && typeof vt !== 'undefined' && vt.recording) {
      var prev = vt.url;
      setTimeout(function () { waitForBlob(prev, 0); }, 120);
      return;
    }
    var plan = t.closest('[data-vt="plan"]');
    if (plan) {
      e.preventDefault();
      e.stopPropagation();
      upload(plan);
    }
  }, true);

  window.vtSend = function (btn) { upload(btn); };
})();
