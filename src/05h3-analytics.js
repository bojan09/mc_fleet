/* Visitor counts: Vercel Web Analytics (free on Hobby, no cookies).
   Loads only on the production host, never in tests or local copies, and not
   at all when the browser sends Global Privacy Control or Do Not Track.
   Before anything is sent, the address is cut down to the area of the site
   (for example "/lesson/msah"): the part after "#" can hold sign-in tokens,
   certificate codes or group invite codes, and none of that may leave the page.
   The script counts page loads, not every click inside the app.
   If Vercel shows a different script path when Web Analytics is turned on,
   change ANALYTICS_SRC to that path. */
const ANALYTICS_HOSTS = ['mcfleet-mu.vercel.app'];
const ANALYTICS_SRC = '/_vercel/insights/script.js';
// Route areas whose second part is safe to count (a track or department id, never a code).
const ANALYTICS_KEEP_SECOND = ['lesson', 'track', 'dept', 'department', 'module', 'final', 'software', 'scenarios', 'calldesk'];

function analyticsPath(hash) {
  const raw = String(hash || '').replace(/^#\/?/, '');
  if (/^[^/]*=/.test(raw)) return '/auth'; // sign-in redirect: "#access_token=…" — never send any of it
  const parts = raw.split(/[?&#]/)[0].split('/').filter(Boolean)
    .map((p) => p.toLowerCase().replace(/[^a-z0-9-]/g, '').slice(0, 40));
  if (!parts.length || !parts[0]) return '/';
  const keep = ANALYTICS_KEEP_SECOND.includes(parts[0]) && parts[1] && !/\d{4,}/.test(parts[1]) ? 2 : 1;
  return '/' + parts.slice(0, keep).join('/');
}

function setupAnalytics() {
  try {
    if (!ANALYTICS_HOSTS.includes(location.hostname)) return;
    if (navigator.globalPrivacyControl === true || navigator.doNotTrack === '1' || window.doNotTrack === '1') return;
    window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };
    window.va('beforeSend', (event) => {
      try {
        const u = new URL(event.url);
        return Object.assign({}, event, { url: u.origin + analyticsPath(u.hash) });
      } catch (e) { return null; }
    });
    const s = document.createElement('script');
    s.defer = true; s.src = ANALYTICS_SRC;
    document.head.appendChild(s);
  } catch (e) { /* analytics must never break the app */ }
}
