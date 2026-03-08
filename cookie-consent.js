// Cookie Consent Banner
// https://github.com/Hand-On-Web-Ltd/cookie-consent-banner

(function() {
  'use strict';

  const COOKIE_NAME = 'cookie_consent';

  function getCookie(name) {
    const match = document.cookie.match(new RegExp('(^| )' + name + '=([^;]+)'));
    return match ? match[2] : null;
  }

  function setCookie(name, value, days) {
    const date = new Date();
    date.setTime(date.getTime() + (days * 24 * 60 * 60 * 1000));
    document.cookie = name + '=' + value + ';expires=' + date.toUTCString() + ';path=/;SameSite=Lax';
  }

  function createBanner(config) {
    const banner = document.createElement('div');
    banner.className = 'cc-banner cc-' + config.position + ' cc-' + config.theme;
    banner.setAttribute('role', 'dialog');
    banner.setAttribute('aria-label', 'Cookie consent');

    const inner = document.createElement('div');
    inner.className = 'cc-inner';

    const text = document.createElement('p');
    text.className = 'cc-text';
    text.textContent = config.message + ' ';

    if (config.policyUrl) {
      const link = document.createElement('a');
      link.href = config.policyUrl;
      link.textContent = config.policyText;
      link.className = 'cc-link';
      text.appendChild(link);
    }

    const buttons = document.createElement('div');
    buttons.className = 'cc-buttons';

    const acceptBtn = document.createElement('button');
    acceptBtn.className = 'cc-btn cc-accept';
    acceptBtn.textContent = config.acceptText;
    acceptBtn.addEventListener('click', function() {
      setCookie(COOKIE_NAME, 'accepted', config.expiry);
      banner.classList.add('cc-hidden');
      setTimeout(function() { banner.remove(); }, 300);
      if (config.onAccept) config.onAccept();
    });

    const rejectBtn = document.createElement('button');
    rejectBtn.className = 'cc-btn cc-reject';
    rejectBtn.textContent = config.rejectText;
    rejectBtn.addEventListener('click', function() {
      setCookie(COOKIE_NAME, 'rejected', config.expiry);
      banner.classList.add('cc-hidden');
      setTimeout(function() { banner.remove(); }, 300);
      if (config.onReject) config.onReject();
    });

    buttons.appendChild(rejectBtn);
    buttons.appendChild(acceptBtn);
    inner.appendChild(text);
    inner.appendChild(buttons);
    banner.appendChild(inner);

    return banner;
  }

  window.CookieConsent = {
    init: function(options) {
      var config = {
        message: options.message || 'This website uses cookies to ensure you get the best experience.',
        policyUrl: options.policyUrl || '',
        policyText: options.policyText || 'Cookie Policy',
        acceptText: options.acceptText || 'Accept',
        rejectText: options.rejectText || 'Reject',
        expiry: options.expiry || 365,
        position: options.position || 'bottom',
        theme: options.theme || 'dark',
        onAccept: options.onAccept || null,
        onReject: options.onReject || null
      };

      var existing = getCookie(COOKIE_NAME);
      if (existing === 'accepted') {
        if (config.onAccept) config.onAccept();
        return;
      }
      if (existing === 'rejected') {
        if (config.onReject) config.onReject();
        return;
      }

      // Show banner
      var banner = createBanner(config);
      document.body.appendChild(banner);
      // Trigger animation
      requestAnimationFrame(function() {
        banner.classList.add('cc-visible');
      });
    },

    hasConsented: function() {
      return getCookie(COOKIE_NAME) === 'accepted';
    },

    hasRejected: function() {
      return getCookie(COOKIE_NAME) === 'rejected';
    },

    reset: function() {
      setCookie(COOKIE_NAME, '', -1);
    }
  };
})();
