/* Cookie consent + Google Analytics, shared by every page.
   Nothing is requested from Google Analytics until the visitor accepts. */
(function () {
  var GA_ID = 'G-2E1GCP7S7Z';
  var KEY = 'arv_cookie_consent'; // 'accepted' | 'declined'
  var loaded = false;

  function read() {
    try { return localStorage.getItem(KEY); } catch (e) { return null; }
  }
  function save(value) {
    try { localStorage.setItem(KEY, value); } catch (e) { /* storage blocked: ask again next time */ }
  }

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }

  function enableAnalytics() {
    window['ga-disable-' + GA_ID] = false;
    if (loaded) return;
    loaded = true;
    gtag('consent', 'default', {
      analytics_storage: 'granted',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    gtag('js', new Date());
    gtag('config', GA_ID);
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
    document.head.appendChild(s);
  }

  function disableAnalytics() {
    window['ga-disable-' + GA_ID] = true;
    // Remove cookies left from an earlier "accept"
    var host = location.hostname;
    document.cookie.split(';').forEach(function (c) {
      var name = c.split('=')[0].trim();
      if (!/^_ga(_|$)/.test(name)) return;
      ['', '; domain=' + host, '; domain=.' + host].forEach(function (d) {
        document.cookie = name + '=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/' + d;
      });
    });
  }

  var css =
    '.cookie-banner{position:fixed;left:20px;right:20px;bottom:20px;background:#0f1f3a;color:#f7f7f7;border-radius:.5rem;padding:16px 20px;box-shadow:0 18px 40px rgba(15,31,58,.3);display:none;gap:12px;align-items:center;justify-content:space-between;z-index:9999;font-family:"Space Grotesk",sans-serif;font-size:.875rem}' +
    '.cookie-banner.is-visible{display:flex}' +
    '.cookie-banner p{margin:0;color:rgba(247,247,247,.85)}' +
    '.cookie-banner a{color:#aec7f6;text-decoration:underline}' +
    '.cookie-actions{display:flex;gap:10px;flex-shrink:0}' +
    '.cookie-btn{padding:8px 16px;border-radius:4px;font-weight:600;font-size:.8rem;cursor:pointer;transition:all .2s;font-family:inherit}' +
    '.cookie-btn.primary{background:#aec7f6;color:#001b3d;border:1px solid #aec7f6}' +
    '.cookie-btn.primary:hover{background:#d6e3ff}' +
    '.cookie-btn.ghost{background:transparent;border:1px solid rgba(255,255,255,.35);color:#f7f7f7}' +
    '.cookie-btn.ghost:hover{border-color:rgba(255,255,255,.6)}' +
    '@media (max-width:640px){.cookie-banner{flex-direction:column;align-items:flex-start}}';

  function init() {
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);

    var banner = document.createElement('div');
    banner.className = 'cookie-banner';
    banner.id = 'cookie-banner';
    banner.setAttribute('role', 'region');
    banner.setAttribute('aria-label', 'Cookie consent');
    banner.innerHTML =
      '<p>We use cookies for analytics to understand site traffic. <a href="privacy.html">Privacy Policy</a></p>' +
      '<div class="cookie-actions">' +
      '<button class="cookie-btn ghost" id="cookie-decline" type="button">Decline</button>' +
      '<button class="cookie-btn primary" id="cookie-accept" type="button">Accept</button>' +
      '</div>';
    document.body.appendChild(banner);

    function choose(value) {
      save(value);
      if (value === 'accepted') enableAnalytics(); else disableAnalytics();
      banner.classList.remove('is-visible');
    }
    document.getElementById('cookie-accept').addEventListener('click', function () { choose('accepted'); });
    document.getElementById('cookie-decline').addEventListener('click', function () { choose('declined'); });

    var settings = document.getElementById('cookie-settings-btn');
    if (settings) settings.addEventListener('click', function () {
      banner.classList.add('is-visible');
      document.getElementById('cookie-decline').focus();
    });

    var stored = read();
    if (stored !== 'accepted' && stored !== 'declined') banner.classList.add('is-visible');
  }

  if (read() === 'accepted') enableAnalytics();
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
