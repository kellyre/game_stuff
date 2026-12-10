// GoatCounter page-view counting (https://www.goatcounter.com): no cookies,
// no personal data, so no consent banner is needed. Set GOATCOUNTER_CODE to
// the site code chosen at sign-up; while it is empty nothing is loaded.
// GoatCounter itself ignores visits from localhost and file:// pages.
(function () {
  var GOATCOUNTER_CODE = 'funtimes';
  if (!GOATCOUNTER_CODE) return;
  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://gc.zgo.at/count.js';
  s.setAttribute('data-goatcounter', 'https://' + GOATCOUNTER_CODE + '.goatcounter.com/count');
  document.head.appendChild(s);
})();
