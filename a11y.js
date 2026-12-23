/* תפריט נגישות – עידו כהן. ללא שירות חיצוני, ההגדרות נשמרות בדפדפן בלבד. */
(function () {
  var KEY = 'a11y-prefs';
  var prefs = {};
  try { prefs = JSON.parse(localStorage.getItem(KEY)) || {}; } catch (e) {}
  var zooms = [1, 1.15, 1.3, 1.5];

  var css = document.createElement('style');
  css.textContent =
    '.a11y-btn{position:fixed;bottom:20px;left:20px;z-index:9999;width:56px;height:56px;border-radius:50%;border:2px solid #F7F1E8;background:#1F3A2E;color:#F7F1E8;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 6px 20px rgba(0,0,0,.25)}' +
    '.a11y-btn svg{width:30px;height:30px}' +
    '.a11y-panel{position:fixed;bottom:86px;left:20px;z-index:9999;width:280px;max-width:calc(100vw - 40px);background:#FFFFFF;color:#1F3A2E;border:1px solid #1F3A2E;border-radius:8px;padding:16px;box-shadow:0 12px 40px rgba(0,0,0,.25);font-family:Heebo,Arial,sans-serif;font-size:16px;direction:rtl}' +
    '.a11y-panel[hidden]{display:none}' +
    '.a11y-panel h2{margin:0 0 10px;font-size:18px;font-weight:700}' +
    '.a11y-panel button{display:block;width:100%;text-align:right;margin:0 0 6px;padding:10px 12px;border:1px solid #C9C2AE;border-radius:6px;background:#F7F1E8;color:#1F3A2E;font:inherit;cursor:pointer}' +
    '.a11y-panel button[aria-pressed="true"]{background:#1F3A2E;color:#FFFFFF;border-color:#1F3A2E}' +
    '.a11y-panel a{display:block;margin-top:8px;color:#1F3A2E;font-weight:500}' +
    'html.a11y-contrast body, html.a11y-contrast body *:not(img):not(svg):not(path){background:#000 !important;color:#FFF !important;border-color:#FFF !important}' +
    'html.a11y-contrast a, html.a11y-contrast a *{color:#FFE600 !important}' +
    'html.a11y-links a{text-decoration:underline !important;outline:2px dashed currentColor !important;outline-offset:2px}' +
    'html.a11y-font body, html.a11y-font body *{font-family:Arial,Helvetica,sans-serif !important;letter-spacing:normal !important}' +
    'html.a11y-still *, html.a11y-still *::before, html.a11y-still *::after{animation:none !important;transition:none !important;scroll-behavior:auto !important}' +
    ':focus-visible{outline:3px solid #C9A45C !important;outline-offset:3px}';
  document.head.appendChild(css);

  var btn = document.createElement('button');
  btn.className = 'a11y-btn';
  btn.type = 'button';
  btn.setAttribute('aria-label', 'תפריט נגישות');
  btn.setAttribute('aria-expanded', 'false');
  btn.setAttribute('aria-controls', 'a11y-panel');
  btn.innerHTML = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><circle cx="12" cy="4" r="2"/><path d="M20 8.5c0 .5-.4 1-1 1h-4.5v3.3l2.4 7.1c.2.5-.1 1.1-.6 1.3-.5.2-1.1-.1-1.3-.6L12.8 15h-1.6L9 20.6c-.2.5-.8.8-1.3.6-.5-.2-.8-.8-.6-1.3l2.4-7.1V9.5H5c-.6 0-1-.5-1-1s.4-1 1-1h14c.6 0 1 .5 1 1z"/></svg>';

  var panel = document.createElement('div');
  panel.className = 'a11y-panel';
  panel.id = 'a11y-panel';
  panel.hidden = true;
  panel.setAttribute('role', 'dialog');
  panel.setAttribute('aria-label', 'הגדרות נגישות');
  panel.innerHTML =
    '<h2>נגישות</h2>' +
    '<button type="button" data-act="bigger">הגדלת טקסט</button>' +
    '<button type="button" data-act="smaller">הקטנת טקסט</button>' +
    '<button type="button" data-toggle="contrast" aria-pressed="false">ניגודיות גבוהה</button>' +
    '<button type="button" data-toggle="links" aria-pressed="false">הדגשת קישורים</button>' +
    '<button type="button" data-toggle="font" aria-pressed="false">גופן קריא</button>' +
    '<button type="button" data-toggle="still" aria-pressed="false">עצירת אנימציות</button>' +
    '<button type="button" data-act="reset">איפוס הגדרות</button>' +
    '<a href="accessibility.html">הצהרת נגישות</a>';

  function apply() {
    var root = document.documentElement;
    ['contrast', 'links', 'font', 'still'].forEach(function (k) {
      root.classList.toggle('a11y-' + k, !!prefs[k]);
      var b = panel.querySelector('[data-toggle="' + k + '"]');
      if (b) b.setAttribute('aria-pressed', prefs[k] ? 'true' : 'false');
    });
    document.body.style.zoom = zooms[prefs.zoom || 0];
    try { localStorage.setItem(KEY, JSON.stringify(prefs)); } catch (e) {}
  }

  panel.addEventListener('click', function (e) {
    var b = e.target.closest('button');
    if (!b) return;
    var t = b.getAttribute('data-toggle');
    var a = b.getAttribute('data-act');
    if (t) prefs[t] = !prefs[t];
    if (a === 'bigger') prefs.zoom = Math.min(zooms.length - 1, (prefs.zoom || 0) + 1);
    if (a === 'smaller') prefs.zoom = Math.max(0, (prefs.zoom || 0) - 1);
    if (a === 'reset') prefs = {};
    apply();
  });

  function toggle(open) {
    panel.hidden = !open;
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    if (open) panel.querySelector('button').focus();
  }
  btn.addEventListener('click', function () { toggle(panel.hidden); });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && !panel.hidden) { toggle(false); btn.focus(); }
  });

  document.body.appendChild(panel);
  document.body.appendChild(btn);
  apply();
})();
