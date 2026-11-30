/* ramoncook.com — site analytics
 *
 * SETUP (one time, about 3 minutes):
 *   1. Go to analytics.google.com and sign in with your Google account.
 *   2. Admin (bottom left) → Create → Property. Name it "ramoncook.com".
 *   3. Pick Web, enter ramoncook.com, and finish.
 *   4. It shows you a Measurement ID that looks like G-ABC1234XYZ.
 *   5. Paste that ID on the line below, between the quotes. Save. Done.
 *
 * Until a real ID is in place this file does nothing at all — no requests,
 * no cookies, no errors.
 */
var MEASUREMENT_ID = 'G-REPLACE-WITH-YOUR-ID';

(function () {
  'use strict';

  var live = MEASUREMENT_ID && MEASUREMENT_ID.indexOf('REPLACE') === -1;

  if (live) {
    var tag = document.createElement('script');
    tag.async = true;
    tag.src = 'https://www.googletagmanager.com/gtag/js?id=' + MEASUREMENT_ID;
    document.head.appendChild(tag);

    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', MEASUREMENT_ID, { anonymize_ip: true });
  }

  /* Used elsewhere on the site to record guide signups, PDF downloads and
     outbound clicks. Safe to call whether or not analytics is switched on. */
  window.rcTrack = function (name, params) {
    if (window.gtag) { window.gtag('event', name, params || {}); }
  };
})();
