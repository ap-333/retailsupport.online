/* Lazy-loaded call-to-action popup. Fetched by main.js only when a trigger fires. */
(function () {
  'use strict';
  if (window.__rsPopup) { return; }
  window.__rsPopup = true;

  var PHONE_TXT = '(888) 882-5870';
  var PHONE_TEL = 'tel:+18888825870';
  var KEY = 'rs_popup_hide_until';
  var prevFocus = null;

  function remember(days) {
    try { localStorage.setItem(KEY, String(Date.now() + days * 864e5)); } catch (e) { /* storage blocked */ }
  }

  var pop = document.createElement('div');
  pop.className = 'rs-pop';
  pop.setAttribute('role', 'dialog');
  pop.setAttribute('aria-modal', 'false');
  pop.setAttribute('aria-labelledby', 'rsPopTitle');
  pop.setAttribute('aria-describedby', 'rsPopText');
  pop.innerHTML =
    '<div class="rs-pop-card">' +
      '<div class="rs-pop-head">' +
        '<div class="rs-pop-kicker"><span class="rs-pop-dot"></span>Specialists available now</div>' +
        '<h2 class="rs-pop-title" id="rsPopTitle">Stuck with an online order?</h2>' +
        '<button type="button" class="rs-pop-x" aria-label="Close this message">&times;</button>' +
      '</div>' +
      '<div class="rs-pop-body">' +
        '<p class="rs-pop-text" id="rsPopText">Skip the chatbot loop. Missing parcel, stalled refund, double charge or locked account? A real US-based specialist will walk you through the next step, 24/7.</p>' +
        '<a class="rs-pop-call" href="' + PHONE_TEL + '">' +
          '<svg viewBox="0 0 512 512" aria-hidden="true"><path d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64c0 247.4 200.6 448 448 448 18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"/></svg>' +
          'Call ' + PHONE_TXT +
        '</a>' +
        '<div class="rs-pop-note"><span>Free to call · No hold music</span><button type="button" class="rs-pop-later">Maybe later</button></div>' +
      '</div>' +
    '</div>';
  document.body.appendChild(pop);

  function close(days) {
    pop.classList.remove('on');
    remember(days);
    document.removeEventListener('keydown', onKey);
    setTimeout(function () { if (pop.parentNode) { pop.parentNode.removeChild(pop); } window.__rsPopup = false; }, 450);
    if (prevFocus && prevFocus.focus && document.activeElement && pop.contains(document.activeElement)) { prevFocus.focus(); }
  }
  function onKey(e) { if (e.key === 'Escape') { close(1); } }

  pop.querySelector('.rs-pop-x').addEventListener('click', function () { close(1); });
  pop.querySelector('.rs-pop-later').addEventListener('click', function () { close(1); });
  pop.querySelector('.rs-pop-call').addEventListener('click', function () { remember(7); });
  document.addEventListener('keydown', onKey);

  prevFocus = document.activeElement;
  requestAnimationFrame(function () { requestAnimationFrame(function () { pop.classList.add('on'); }); });
})();
