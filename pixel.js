/* Meta Pixel helper untuk Modul Ziarah Taif.
   Aktif secara automatik apabila window.SITE.metaPixelId diisi dalam config.js. */
(function () {
  'use strict';
  var S = window.SITE || {};
  var pixelId = String(S.metaPixelId || '').replace(/\D/g, '');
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

  function track(eventName, extra) {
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
    window.fbq('track', eventName, payload);
  }

  function trackPurchase() {
    if (!pixelId || typeof window.fbq !== 'function') return false;
    var key = 'taif-purchase-' + (window.location.search || 'default');
    try {
      if (sessionStorage.getItem(key)) return false;
      sessionStorage.setItem(key, '1');
    } catch (e) {}
    track('Purchase', { num_items: 1 });
    return true;
  }

  window.TAIF_PIXEL = {
    enabled: Boolean(pixelId),
    pixelId: pixelId,
    product: product,
    track: track,
    trackPurchase: trackPurchase
  };
})();
