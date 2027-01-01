/* imobile-slot.js — i-mobile Ad Network slot for APEX INSIGHT portal (05_APEX_INSIGHT).
 * PC/SP platform tags are kept strictly separated: only the matching platform's
 * mid/asid/elementid is pushed and rendered at runtime. The other platform's tag
 * is never loaded into the DOM. AdSense / affiliate tags are untouched. */
(function () {
  'use strict';
  var CFG = {
    src: 'https://imp-adedge.i-mobile.co.jp/script/v1/spot.js?20220104',
    pc: { pid: 85992, mid: 600101, asid: 1958920, elementid: 'im-64978a19724948efa6979fca847a2282' },
    sp: { pid: 85992, mid: 600102, asid: 1958921, elementid: 'im-6f0dcb10abdd4523a14c86af25e266b9' }
  };
  function ensureStyle() {
    if (document.getElementById('imobile-slot-style')) return;
    var st = document.createElement('style');
    st.id = 'imobile-slot-style';
    st.textContent = '.slot-imobile{box-sizing:border-box;margin:28px auto;max-width:1080px;padding:16px 18px 18px;border:1px solid rgba(212,175,55,.42);border-radius:14px;background:linear-gradient(180deg,rgba(16,17,22,.96) 0%,rgba(7,8,11,.98) 100%);box-shadow:0 10px 30px rgba(0,0,0,.45);text-align:center}.slot-imobile .adsense-label{display:inline-block;font-size:10px;font-weight:700;letter-spacing:.16em;color:#D4AF37;border:1px solid rgba(212,175,55,.55);background:rgba(212,175,55,.08);padding:2px 8px;border-radius:4px;margin-bottom:10px}.slot-imobile .imobile-mount{box-sizing:border-box;display:flex;align-items:center;justify-content:center;width:100%;min-width:0;min-height:90px;max-width:100%;margin:0 auto;padding:8px;border:1px dashed rgba(212,175,55,.32);border-radius:10px;background:rgba(255,255,255,.025);overflow:hidden}.slot-imobile iframe,.slot-imobile img{max-width:100%;margin:0 auto}@media (max-width:768px){.slot-imobile{margin:22px 10px;padding:14px 12px 16px}.slot-imobile .imobile-mount{width:100%;min-width:0;min-height:90px}}';
    document.head.appendChild(st);
  }
  function hasRenderedAd(container) {
    if (!container) return false;
    var iframes = container.querySelectorAll('iframe');
    for (var i = 0; i < iframes.length; i++) {
      var fr = iframes[i].getBoundingClientRect();
      if (fr.width >= 50 && fr.height >= 40) return true;
    }
    var imgs = container.querySelectorAll('img');
    for (var j = 0; j < imgs.length; j++) {
      var im = imgs[j];
      var ir = im.getBoundingClientRect();
      if (im.complete && im.naturalWidth >= 50 && im.naturalHeight >= 40 && ir.width >= 50 && ir.height >= 40) return true;
    }
    var cvs = container.querySelectorAll('canvas,object');
    for (var k = 0; k < cvs.length; k++) {
      var cr = cvs[k].getBoundingClientRect();
      if (cr.width >= 50 && cr.height >= 40) return true;
    }
    return false;
  }
  function scheduleGuard(slot, mountEl) {
    function check(finalPass) {
      if (hasRenderedAd(mountEl)) {
        slot.style.display = '';
        slot.setAttribute('data-ad-filled', '1');
      } else if (finalPass) {
        slot.style.display = 'none';
        slot.setAttribute('data-ad-filled', '0');
      }
    }
    setTimeout(function () { check(false); }, 5000);
    setTimeout(function () { check(true); }, 8500);
  }
  function mount() {
    if (document.querySelector('.slot-imobile[data-imobile-mounted="1"]')) return;
    ensureStyle();
    var slot = document.createElement('div');
    slot.className = 'slot-imobile';
    slot.setAttribute('data-imobile-pos', 'portal_end');
    slot.setAttribute('data-imobile-enabled', 'true');
    slot.setAttribute('data-imobile-mounted', '1');
    slot.innerHTML = '<div class="adsense-label">AD / PR</div><div class="imobile-mount"></div>';
    var anchor = document.querySelector('footer');
    if (anchor && anchor.parentNode) {
      anchor.parentNode.insertBefore(slot, anchor);
    } else {
      document.body.appendChild(slot);
    }
    var isSP = !!(window.matchMedia && window.matchMedia('(max-width: 768px)').matches);
    var c = isSP ? CFG.sp : CFG.pc;
    var mountEl = slot.querySelector('.imobile-mount');
    if (!c || !mountEl) return;
    var ad = document.createElement('div');
    ad.id = c.elementid;
    mountEl.appendChild(ad);
    (window.adsbyimobile = window.adsbyimobile || []).push({
      pid: c.pid, mid: c.mid, asid: c.asid, type: 'banner', display: 'inline', elementid: c.elementid
    });
    var s = document.createElement('script');
    s.async = true;
    s.src = CFG.src;
    document.head.appendChild(s);
    scheduleGuard(slot, mountEl);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', mount);
  } else {
    mount();
  }
})();
