/* kairi-splash.js — High-Brand Luxury Editorial Intro (v2, Zero External Ad Tags) */
(function () {
  'use strict';

  var scriptEl = document.currentScript;
  if (!scriptEl) {
    var scripts = document.querySelectorAll('script[src*="kairi-splash.js"]');
    scriptEl = scripts.length ? scripts[scripts.length - 1] : null;
  }
  if (!scriptEl) return;

  var brandKey = scriptEl.getAttribute('data-brand') || 'KAIRI';
  var tagline = scriptEl.getAttribute('data-tagline') || 'KAIRI DIGITAL STUDIO';
  var logoSrc = scriptEl.getAttribute('data-logo') || '';
  if (!logoSrc) {
    try {
      logoSrc = new URL('../img/kairi_brand_logo.jpg', scriptEl.src).href;
    } catch (_) {
      logoSrc = '/img/kairi_brand_logo.jpg';
    }
  }

  var SESSION_KEY = 'kairi_splash_seen_v2_' + brandKey;
  try {
    if (window.sessionStorage && window.sessionStorage.getItem(SESSION_KEY) === '1') {
      return;
    }
    if (window.sessionStorage) {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    }
  } catch (_) {}

  /* Load refined thin serif fonts (Cormorant Garamond / Playfair Display) if absent */
  if (!document.querySelector('link[data-kairi-lux-fonts]')) {
    var fLink = document.createElement('link');
    fLink.rel = 'stylesheet';
    fLink.href = 'https://fonts.googleapis.com/css2?family=Cormorant+Garamond:wght@300;400;500&family=Playfair+Display:wght@400;500&display=swap';
    fLink.setAttribute('data-kairi-lux-fonts', '1');
    (document.head || document.documentElement).appendChild(fLink);
  }

  var CSS = [
    '#kairi-splash-overlay{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:32px 24px;box-sizing:border-box;background-color:#070709;background-image:radial-gradient(ellipse 52% 44% at 50% 45%,rgba(212,175,118,.055) 0%,rgba(212,175,118,.018) 46%,rgba(7,7,9,0) 78%);opacity:1;transition:opacity .85s cubic-bezier(.22,1,.36,1);cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;overflow:hidden;}',
    '#kairi-splash-overlay.is-leaving{opacity:0;pointer-events:none;}',
    '#kairi-splash-skip{position:absolute;top:max(22px,env(safe-area-inset-top,22px));right:max(26px,env(safe-area-inset-right,26px));z-index:2;padding:4px 2px;border:0;background:transparent;color:rgba(232,218,192,.52);font-family:"Cormorant Garamond","Playfair Display",Georgia,serif;font-size:11px;font-weight:400;letter-spacing:.28em;text-transform:uppercase;cursor:pointer;transition:color .35s ease;}',
    '#kairi-splash-skip:hover{color:rgba(244,233,210,.95);}',
    '#kairi-splash-inner{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;max-width:740px;width:100%;}',
    '#kairi-splash-logo-wrap{width:min(440px,78vw);aspect-ratio:16/9;display:flex;align-items:center;justify-content:center;margin-bottom:26px;opacity:0;transform:scale(.97);transition:opacity 1.2s cubic-bezier(.22,1,.36,1),transform 1.2s cubic-bezier(.22,1,.36,1);}',
    '#kairi-splash-overlay.is-entered #kairi-splash-logo-wrap{opacity:1;transform:scale(1);}',
    '#kairi-splash-logo{width:100%;height:100%;object-fit:contain;display:block;mix-blend-mode:lighten;-webkit-mask-image:radial-gradient(circle at 50% 50%,#000 44%,rgba(0,0,0,.62) 58%,transparent 74%);mask-image:radial-gradient(circle at 50% 50%,#000 44%,rgba(0,0,0,.62) 58%,transparent 74%);filter:contrast(1.03) brightness(.98);}',
    '#kairi-splash-heading{margin:0;font-family:"Cormorant Garamond","Playfair Display",Georgia,"Times New Roman",serif;font-size:clamp(15px,2.4vw,22px);font-weight:300;letter-spacing:.28em;line-height:1.4;text-transform:uppercase;color:#d9bf90;text-indent:.28em;opacity:0;transform:translateY(6px);transition:opacity 1.1s cubic-bezier(.22,1,.36,1) .28s,transform 1.1s cubic-bezier(.22,1,.36,1) .28s;}',
    '#kairi-splash-overlay.is-entered #kairi-splash-heading{opacity:1;transform:translateY(0);}',
    '#kairi-splash-rule{width:36px;height:1px;background:rgba(217,191,144,.38);margin:14px auto;opacity:0;transition:opacity 1s ease .42s;}',
    '#kairi-splash-overlay.is-entered #kairi-splash-rule{opacity:1;}',
    '#kairi-splash-tagline{margin:0;font-family:"Cormorant Garamond","Playfair Display",Georgia,"Times New Roman",serif;font-size:clamp(12px,1.75vw,15px);font-weight:400;letter-spacing:.28em;line-height:1.65;color:rgba(240,234,224,.80);text-indent:.28em;opacity:0;transform:translateY(6px);transition:opacity 1.1s cubic-bezier(.22,1,.36,1) .5s,transform 1.1s cubic-bezier(.22,1,.36,1) .5s;}',
    '#kairi-splash-overlay.is-entered #kairi-splash-tagline{opacity:1;transform:translateY(0);}',
    '@media (prefers-reduced-motion:reduce){#kairi-splash-logo-wrap,#kairi-splash-heading,#kairi-splash-rule,#kairi-splash-tagline{transition:none;opacity:1;transform:none;}}'
  ].join('');

  var styleEl = document.createElement('style');
  styleEl.id = 'kairi-splash-style';
  styleEl.textContent = CSS;
  (document.head || document.documentElement).appendChild(styleEl);

  var overlay = document.createElement('div');
  overlay.id = 'kairi-splash-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'KAIRI Digital Studio');

  var skipBtn = document.createElement('button');
  skipBtn.type = 'button';
  skipBtn.id = 'kairi-splash-skip';
  skipBtn.setAttribute('aria-label', 'Skip intro');
  skipBtn.textContent = 'SKIP';

  var inner = document.createElement('div');
  inner.id = 'kairi-splash-inner';

  var logoWrap = document.createElement('div');
  logoWrap.id = 'kairi-splash-logo-wrap';
  var img = document.createElement('img');
  img.id = 'kairi-splash-logo';
  img.src = logoSrc;
  img.alt = 'KAIRI Official Emblem';
  img.decoding = 'async';
  logoWrap.appendChild(img);

  var heading = document.createElement('p');
  heading.id = 'kairi-splash-heading';
  heading.textContent = 'KAIRI DIGITAL STUDIO';

  var rule = document.createElement('div');
  rule.id = 'kairi-splash-rule';

  var sub = document.createElement('p');
  sub.id = 'kairi-splash-tagline';
  sub.textContent = tagline;

  inner.appendChild(logoWrap);
  inner.appendChild(heading);
  inner.appendChild(rule);
  inner.appendChild(sub);
  overlay.appendChild(skipBtn);
  overlay.appendChild(inner);

  var closed = false;
  var closeTimer = null;
  function dismiss() {
    if (closed) return;
    closed = true;
    if (closeTimer) clearTimeout(closeTimer);
    overlay.classList.add('is-leaving');
    document.removeEventListener('keydown', onKey);
    setTimeout(function () {
      if (overlay.parentNode) overlay.parentNode.removeChild(overlay);
      if (styleEl.parentNode) styleEl.parentNode.removeChild(styleEl);
    }, 900);
  }
  function onKey(e) {
    if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ') dismiss();
  }

  overlay.addEventListener('click', dismiss);
  skipBtn.addEventListener('click', function (e) {
    e.stopPropagation();
    dismiss();
  });
  document.addEventListener('keydown', onKey);

  function mount() {
    if (!document.body) return;
    document.body.appendChild(overlay);
    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        overlay.classList.add('is-entered');
      });
    });
    closeTimer = setTimeout(dismiss, 2800);
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
