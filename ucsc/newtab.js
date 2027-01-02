/* UCSC portfolio: any link that leaves the /ucsc pages opens in a new tab, since there is no way back. */
document.addEventListener('DOMContentLoaded', function () {
  document.querySelectorAll('a[href]').forEach(function (a) {
    var raw = a.getAttribute('href');
    if (!raw || raw.charAt(0) === '#' || /^(mailto|tel):/i.test(raw)) return;
    var u;
    try { u = new URL(raw, location.href); } catch (e) { return; }
    if (u.origin === location.origin && u.pathname.indexOf('/ucsc') === 0 && !/\.(pdf|jpg|png)$/i.test(u.pathname)) return;
    if (u.hostname === 'drive.google.com' && a.hasAttribute('data-title') && document.getElementById('pdfv')) return;
    a.target = '_blank';
    a.rel = 'noopener';
    if (!/new tab/i.test(a.textContent)) {
      var s = document.createElement('span'); s.style.cssText = 'position:absolute;width:1px;height:1px;padding:0;margin:-1px;overflow:hidden;clip:rect(0,0,0,0);white-space:nowrap;border:0'; s.textContent = ' (opens in new tab)'; a.appendChild(s);
    }
  });
});
