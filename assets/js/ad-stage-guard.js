/* ad-stage-guard.js — Non-invasive empty ad stage collapse guard.
 * Observes rendered DOM inside .apex-ad-stage, .admax-slot, and .adstir-slot
 * without touching ad network scripts or triggering any clicks. If a slot is
 * filled, it stays visible; if it remains genuinely empty after 8.5s (e.g.
 * RTB no-fill or strict tracker blocker), it collapses cleanly so zero blank
 * black box remains. */
(function () {
  'use strict';

  function hasRenderedAd(el) {
    if (!el) return false;
    var iframes = el.querySelectorAll('iframe');
    for (var i = 0; i < iframes.length; i++) {
      var fr = iframes[i].getBoundingClientRect();
      if (fr.width >= 50 && fr.height >= 40) return true;
    }
    var imgs = el.querySelectorAll('img');
    for (var j = 0; j < imgs.length; j++) {
      var im = imgs[j];
      var ir = im.getBoundingClientRect();
      if (im.complete && im.naturalWidth >= 50 && im.naturalHeight >= 40 && ir.width >= 50 && ir.height >= 40) {
        return true;
      }
    }
    var cvs = el.querySelectorAll('canvas,object');
    for (var k = 0; k < cvs.length; k++) {
      var cr = cvs[k].getBoundingClientRect();
      if (cr.width >= 50 && cr.height >= 40) return true;
    }
    return false;
  }

  function evaluate(finalPass) {
    var nodes = document.querySelectorAll('.apex-ad-stage, .admax-slot, .adstir-slot');
    for (var i = 0; i < nodes.length; i++) {
      var el = nodes[i];
      if (hasRenderedAd(el)) {
        el.style.display = '';
        el.setAttribute('data-ad-filled', '1');
      } else if (finalPass) {
        el.style.display = 'none';
        el.setAttribute('data-ad-filled', '0');
      }
    }
  }

  function start() {
    setTimeout(function () { evaluate(false); }, 5000);
    setTimeout(function () { evaluate(true); }, 8500);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', start);
  } else {
    start();
  }
})();
