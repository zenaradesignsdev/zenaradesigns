import Script from 'next/script';

const GA_ID = 'G-XEHPLPLX0S';
const PROD_HOSTS = ['zenaradesigns.com', 'www.zenaradesigns.com'];

// One small inline script does everything, so measurement adds no React code
// and no extra requests before the page has loaded:
//
// 1. Only runs on the production hostname and not in automated browsers
//    (navigator.webdriver: Playwright, Puppeteer, screenshot/QA tools). Dev
//    servers, Vercel previews and our own audits used to send ~27% of all GA
//    sessions from `localhost`.
// 2. Queues the page view in dataLayer straight away, then loads gtag.js
//    (~190 KB) after the window load event when the browser is idle — the same
//    timing as next/script `lazyOnload`, so it stays off the LCP/INP path.
//    Events fired before it arrives are queued, not lost.
// 3. Visiting any page with ?ga_internal=1 marks this browser as internal
//    (traffic_type=internal) so GA's Internal traffic data filter excludes it;
//    ?ga_internal=0 clears it.
// 4. One passive, delegated click listener records the clicks that matter:
//    phone, email, Stripe checkout and links to the contact/booking pages.
// 5. Listens for Calendly's postMessage events so completed bookings count.
//
// Form submissions and chat opens are sent from their components via
// src/lib/analytics.ts.
const snippet = `
(function () {
  var hosts = ${JSON.stringify(PROD_HOSTS)};
  if (hosts.indexOf(location.hostname) === -1 || navigator.webdriver) return;

  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;

  var internal = false;
  try {
    var flag = new URLSearchParams(location.search).get('ga_internal');
    if (flag === '1') localStorage.setItem('zenara_ga_internal', '1');
    if (flag === '0') localStorage.removeItem('zenara_ga_internal');
    internal = localStorage.getItem('zenara_ga_internal') === '1';
  } catch (e) {}

  gtag('js', new Date());
  gtag('config', '${GA_ID}', internal ? { traffic_type: 'internal' } : {});

  function loadGtag() {
    var s = document.createElement('script');
    s.async = true;
    s.src = 'https://www.googletagmanager.com/gtag/js?id=${GA_ID}';
    document.head.appendChild(s);
  }
  function whenIdle() {
    if ('requestIdleCallback' in window) requestIdleCallback(loadGtag, { timeout: 4000 });
    else setTimeout(loadGtag, 1);
  }
  if (document.readyState === 'complete') whenIdle();
  else window.addEventListener('load', whenIdle, { once: true });

  function text(el) {
    return (el.getAttribute('aria-label') || el.textContent || '').replace(/\\s+/g, ' ').trim().slice(0, 100);
  }
  document.addEventListener('click', function (e) {
    var a = e.target && e.target.closest ? e.target.closest('a[href]') : null;
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var p = { link_text: text(a), link_url: a.href };
    if (href.indexOf('tel:') === 0) gtag('event', 'phone_click', p);
    else if (href.indexOf('mailto:') === 0) gtag('event', 'email_click', p);
    else if (a.hostname === 'buy.stripe.com') gtag('event', 'checkout_click', p);
    else if (a.hostname === location.hostname && /^\\/contact(\\/schedule)?\\/?$/.test(a.pathname) && a.pathname !== location.pathname) {
      p.cta_target = a.pathname;
      gtag('event', 'cta_click', p);
    }
  }, { capture: true, passive: true });

  window.addEventListener('message', function (e) {
    if (e.origin !== 'https://calendly.com' || !e.data || typeof e.data.event !== 'string') return;
    if (e.data.event === 'calendly.date_and_time_selected') gtag('event', 'book_call_start');
    else if (e.data.event === 'calendly.event_scheduled') gtag('event', 'book_call');
  });
})();
`;

export default function GoogleAnalytics() {
  // `next dev` never measures; the hostname check above covers `next start`
  // locally and Vercel preview deployments.
  if (process.env.NODE_ENV !== 'production') return null;
  return (
    <Script id="google-analytics" strategy="afterInteractive">
      {snippet}
    </Script>
  );
}
