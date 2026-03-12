/* ═══════════════════════════════════════════
   MILO HOMEDECOR — SITE CONFIGURATION
   Update these values for your deployment
   ═══════════════════════════════════════════ */

const SITE_CONFIG = {
  /* Google Analytics Measurement ID
     Get yours at: analytics.google.com → Admin → Data Streams → Measurement ID */
  GA_ID: 'G-XXXXXXXXXX',

  /* Amazon Affiliate Tag
     Get yours at: affiliate-program.amazon.com */
  AFFILIATE_TAG: 'milohomedecor-20',

  /* Site URL (used for OG tags) */
  SITE_URL: 'https://milohomedecor.com',

  /* Site name */
  SITE_NAME: 'Milo Homedecor',

  /* Default OG image (absolute URL for social sharing) */
  OG_IMAGE: 'https://milohomedecor.com/images/og-default.jpg',
};

/* Inject GA dynamically */
(function initAnalytics() {
  if (!SITE_CONFIG.GA_ID || SITE_CONFIG.GA_ID === 'G-XXXXXXXXXX') return;
  const s = document.createElement('script');
  s.async = true;
  s.src = `https://www.googletagmanager.com/gtag/js?id=${SITE_CONFIG.GA_ID}`;
  document.head.appendChild(s);
  window.dataLayer = window.dataLayer || [];
  function gtag() { dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', SITE_CONFIG.GA_ID);
})();
