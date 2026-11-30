/* ramoncook.com — site analytics (Google Analytics 4) */
var MEASUREMENT_ID = 'G-0WLGSNPJR1';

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
