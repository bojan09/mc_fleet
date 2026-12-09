/* Apply saved theme before first paint to avoid flash. Loaded as a blocking
   file in <head> (not inline) so the Content-Security-Policy can stay script-src 'self'. */
(function () {
  try {
    var s = JSON.parse(localStorage.getItem('mca.v1') || '{}');
    var t = s.theme || (window.matchMedia && matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
    document.documentElement.setAttribute('data-theme', t);
    if (s.motion === 'reduce') document.documentElement.setAttribute('data-motion', 'reduce');
    if (s.accent && /^[a-z]{3,10}$/.test(s.accent)) document.documentElement.setAttribute('data-accent', s.accent);
    if (s.bg && /^[a-z]{3,10}$/.test(s.bg)) document.documentElement.setAttribute('data-bg', s.bg);
  } catch (e) {}
})();
