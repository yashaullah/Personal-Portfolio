/* Loaded first in <head> on every page (no inline scripts, so a strict CSP can be used).
   1) theme bootstrap  2) shared safe-output helpers  3) image fallback handlers */
(function () {
  var t = null;
  try { t = localStorage.getItem('theme'); } catch (e) {}
  if (t !== 'dark' && t !== 'light') {
    t = window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }
  document.documentElement.setAttribute('data-theme', t);
})();

/* Escape text before putting it into innerHTML (also safe inside "quoted" attributes). */
function escHtml(s) {
  return String(s == null ? '' : s).replace(/[&<>"']/g, function (m) {
    return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m];
  });
}
/* Only allow http(s) URLs (blocks javascript:, data:, etc.). Returns '' if not allowed. */
function safeUrl(u) {
  try {
    var x = new URL(String(u || ''), location.href);
    return x.protocol === 'https:' || x.protocol === 'http:' ? x.href : '';
  } catch (e) { return ''; }
}

/* Image helpers that replace inline onerror/onload attributes.
   <img data-rm> is removed if it fails to load; <img data-has> marks its parent when loaded. */
document.addEventListener('error', function (e) {
  var el = e.target;
  if (el && el.tagName === 'IMG' && el.hasAttribute('data-rm')) el.remove();
}, true);
document.addEventListener('load', function (e) {
  var el = e.target;
  if (el && el.tagName === 'IMG' && el.hasAttribute('data-has') && el.parentElement) el.parentElement.classList.add('has-image');
}, true);
