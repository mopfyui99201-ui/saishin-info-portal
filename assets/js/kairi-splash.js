/* kairi-splash.js — 3.0s Auto-Play Luxury Opening Splash (Zero External Ad Tags) */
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
  var explicitLogo = scriptEl.getAttribute('data-logo') || '';
  var logoSrc = explicitLogo;
  if (!logoSrc) {
    try {
      logoSrc = new URL('../img/kairi_brand_logo.jpg', scriptEl.src).href;
    } catch (_) {
      logoSrc = '/img/kairi_brand_logo.jpg';
    }
  }

  var SESSION_KEY = 'kairi_splash_seen_v1_' + brandKey;
  try {
    if (window.sessionStorage && window.sessionStorage.getItem(SESSION_KEY) === '1') {
      return;
    }
    if (window.sessionStorage) {
      window.sessionStorage.setItem(SESSION_KEY, '1');
    }
  } catch (_) {}

  var CSS = [
    '#kairi-splash-overlay{position:fixed;inset:0;z-index:99999;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:28px 20px;box-sizing:border-box;background:radial-gradient(ellipse at 50% 42%,#0a0a0f 0%,#07070c 52%,#050508 100%);opacity:1;transition:opacity .48s cubic-bezier(.22,.61,.36,1);cursor:pointer;user-select:none;-webkit-tap-highlight-color:transparent;overflow:hidden;}',
    '#kairi-splash-overlay.is-leaving{opacity:0;pointer-events:none;}',
    '#kairi-splash-skip{position:absolute;top:max(18px,env(safe-area-inset-top,18px));right:max(20px,env(safe-area-inset-right,20px));z-index:2;padding:6px 14px;border:1px solid rgba(212,175,106,.45);border-radius:999px;background:rgba(10,10,15,.55);color:#e8d39f;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif;font-size:11px;font-weight:700;letter-spacing:.14em;text-transform:uppercase;cursor:pointer;backdrop-filter:blur(6px);transition:border-color .2s,color .2s,background .2s;}',
    '#kairi-splash-skip:hover{border-color:#f5dfb0;color:#fff;background:rgba(212,175,106,.18);}',
    '#kairi-splash-inner{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;max-width:760px;width:100%;}',
    '#kairi-splash-logo-wrap{width:min(560px,86vw);aspect-ratio:16/9;display:flex;align-items:center;justify-content:center;margin-bottom:14px;opacity:0;transform:scale(.94);animation:kairiLogoIn 1.1s cubic-bezier(.16,1,.3,1) .06s forwards,kairiGoldGlow 2.4s ease-in-out .8s infinite alternate;}',
    '#kairi-splash-logo{width:100%;height:100%;object-fit:contain;display:block;mix-blend-mode:lighten;-webkit-mask-image:radial-gradient(ellipse 72% 76% at 50% 48%,#000 58%,transparent 100%);mask-image:radial-gradient(ellipse 72% 76% at 50% 48%,#000 58%,transparent 100%);}',
    '#kairi-splash-title{margin:0 0 10px;font-family:"Cinzel","Cormorant Garamond",Georgia,"Times New Roman",serif;font-size:clamp(15px,2.8vw,25px);font-weight:600;letter-spacing:.22em;line-height:1.35;text-transform:uppercase;background:linear-gradient(120deg,#f5dfb0 0%,#d4af6a 52%,#b88e43 100%);-webkit-background-clip:text;background-clip:text;color:transparent;opacity:0;transform:translateY(10px);animation:kairiTextIn .85s ease .35s forwards;}',
    '#kairi-splash-tagline{margin:0 0 22px;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Roboto,sans-serif;font-size:clamp(12px,1.9vw,15px);font-weight:500;letter-spacing:.09em;color:rgba(241,234,218,.86);line-height:1.5;opacity:0;transform:translateY(8px);animation:kairiTextIn .85s ease .55s forwards;}',
    '#kairi-splash-bar{width:min(240px,54vw);height:1.5px;border-radius:999px;background:rgba(212,175,106,.18);overflow:hidden;opacity:0;animation:kairiTextIn .5s ease .45s forwards;}',
    '#kairi-splash-bar > i{display:block;height:100%;width:0%;background:linear-gradient(90deg,rgba(212,175,106,.4),#f5dfb0);box-shadow:0 0 8px rgba(245,223,176,.55);animation:kairiBarFill 3s linear forwards;}',
    '@keyframes kairiLogoIn{to{opacity:1;transform:scale(1);}}',
    '@keyframes kairiGoldGlow{from{filter:drop-shadow(0 0 14px rgba(212,175,106,.22));}to{filter:drop-shadow(0 0 28px rgba(245,223,176,.42));}}',
    '@keyframes kairiTextIn{to{opacity:1;transform:translateY(0);}}',
    '@keyframes kairiBarFill{from{width:0%;}to{width:100%;}}',
    '@media (prefers-reduced-motion:reduce){#kairi-splash-logo-wrap,#kairi-splash-title,#kairi-splash-tagline,#kairi-splash-bar{animation:none;opacity:1;transform:none;}#kairi-splash-bar > i{animation:none;width:100%;}}'
  ].join('');

  var styleEl = document.createElement('style');
  styleEl.id = 'kairi-splash-style';
  styleEl.textContent = CSS;
  (document.head || document.documentElement).appendChild(styleEl);

  var overlay = document.createElement('div');
  overlay.id = 'kairi-splash-overlay';
  overlay.setAttribute('role', 'dialog');
  overlay.setAttribute('aria-modal', 'true');
  overlay.setAttribute('aria-label', 'Welcome to KAIRI Digital Studio');

  var skipBtn = document.createElement('button');
  skipBtn.type = 'button';
  skipBtn.id = 'kairi-splash-skip';
  skipBtn.setAttribute('aria-label', 'Skip opening intro');
  skipBtn.textContent = 'SKIP \u203A';

  var inner = document.createElement('div');
  inner.id = 'kairi-splash-inner';

  var logoWrap = document.createElement('div');
  logoWrap.id = 'kairi-splash-logo-wrap';
  var img = document.createElement('img');
  img.id = 'kairi-splash-logo';
  img.src = logoSrc;
  img.alt = 'KAIRI Official Brand Emblem';
  img.decoding = 'async';
  logoWrap.appendChild(img);

  var title = document.createElement('p');
  title.id = 'kairi-splash-title';
  title.textContent = 'WELCOME TO KAIRI DIGITAL STUDIO';

  var sub = document.createElement('p');
  sub.id = 'kairi-splash-tagline';
  sub.textContent = tagline;

  var bar = document.createElement('div');
  bar.id = 'kairi-splash-bar';
  bar.appendChild(document.createElement('i'));

  inner.appendChild(logoWrap);
  inner.appendChild(title);
  inner.appendChild(sub);
  inner.appendChild(bar);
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
    }, 520);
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
    closeTimer = setTimeout(dismiss, 3000);
  }

  if (document.body) mount();
  else document.addEventListener('DOMContentLoaded', mount);
})();
