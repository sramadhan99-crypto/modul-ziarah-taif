/* Meta Pixel helper untuk Modul Ziarah Taif.
   Aktif secara automatik apabila window.SITE.metaPixelId diisi dalam config.js. */
(function () {
  'use strict';
  var S = window.SITE || {};
  var pixelId = String(S.metaPixelId || '').replace(/\D/g, '');
  var CHECKOUT_KEY = 'taif-checkout';
  var price = Number(S.price || 19.9);
  var product = {
    content_name: 'Modul Ziarah Taif (e-Buku PDF)',
    content_ids: ['modul-ziarah-taif'],
    content_type: 'product',
    value: price,
    currency: 'MYR'
  };

  if (pixelId) {
    !function (f, b, e, v, n, t, s) {
      if (f.fbq) return;
      n = f.fbq = function () {
        n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
      };
      if (!f._fbq) f._fbq = n;
      n.push = n;
      n.loaded = !0;
      n.version = '2.0';
      n.queue = [];
      t = b.createElement(e);
      t.async = !0;
      t.src = v;
      s = b.getElementsByTagName(e)[0];
      s.parentNode.insertBefore(t, s);
    }(window, document, 'script', 'https://connect.facebook.net/en_US/fbevents.js');

    window.fbq('init', pixelId);
    window.fbq('track', 'PageView');
  }

  function track(eventName, extra, custom, eventId) {
    if (!pixelId || typeof window.fbq !== 'function') return;
    var payload = {};
    var k;
    for (k in product) {
      if (Object.prototype.hasOwnProperty.call(product, k)) payload[k] = product[k];
    }
    if (extra) {
      for (k in extra) {
        if (Object.prototype.hasOwnProperty.call(extra, k)) payload[k] = extra[k];
      }
    }
    window.fbq(custom ? 'trackCustom' : 'track', eventName, payload, eventId ? { eventID: eventId } : undefined);
  }

  function trackPurchase() {
    if (!pixelId || typeof window.fbq !== 'function') return false;
    // Kira hanya jika pelayar ini menekan Tempah (CHIP) dalam 24 jam lalu, dan sekali sahaja.
    // Ini mengurangkan kiraan palsu; ia bukan pengesahan bayaran.
    var started;
    try {
      started = Number(localStorage.getItem(CHECKOUT_KEY));
      localStorage.setItem(CHECKOUT_KEY, '0');
    } catch (e) { return false; }
    if (!started || Date.now() - started > 864e5) return false;
    track('Purchase', { num_items: 1 }, false, 'taif-' + started);
    return true;
  }

  function markCheckout() {
    try { localStorage.setItem(CHECKOUT_KEY, String(Date.now())); } catch (e) {}
  }

  window.TAIF_PIXEL = {
    enabled: Boolean(pixelId),
    pixelId: pixelId,
    product: product,
    track: track,
    trackPurchase: trackPurchase,
    markCheckout: markCheckout
  };
})();
