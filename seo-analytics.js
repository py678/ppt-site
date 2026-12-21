(() => {
  'use strict';
  const config = window.TV_SITE_CONFIG;
  if (!config) return;
  const markets = ['Ecuador', 'Dominican Republic', 'Venezuela'];
  function market() {
    try { const value = sessionStorage.getItem('market'); return markets.includes(value) ? value : 'Ecuador'; }
    catch (_) { return 'Ecuador'; }
  }
  const page = location.pathname.split('/').pop() || 'index.html';
  const seo = config.seo[market()];
  function meta(attribute, key, value) {
    let node = document.head.querySelector(`meta[${attribute}="${key}"]`);
    if (!value) { if (node) node.remove(); return; }
    if (!node) { node = document.createElement('meta'); node.setAttribute(attribute, key); document.head.append(node); }
    node.content = value;
  }
  if (page === 'index.html' && seo) {
    document.title = seo.title;
    meta('name', 'description', seo.description);
    meta('property', 'og:title', seo.title);
    meta('property', 'og:description', seo.description);
    meta('property', 'og:image', seo.image);
    meta('name', 'twitter:card', seo.image ? 'summary_large_image' : 'summary');
    meta('name', 'twitter:title', seo.title);
    meta('name', 'twitter:description', seo.description);
    meta('name', 'twitter:image', seo.image);
  }

  const id = config.ga4MeasurementId;
  const validId = typeof id === 'string' && /^G-[A-Z0-9]+$/.test(id);
  let initialized = false;
  function hasConsent() {
    try { return JSON.parse(localStorage.getItem('concept-consent') || '{}').analytics === true; }
    catch (_) { return false; }
  }
  function syncConsent() {
    if (!validId) return;
    const allowed = hasConsent();
    window['ga-disable-' + id] = !allowed;
    if (!allowed || initialized || !/^https?:$/.test(location.protocol)) return;
    initialized = true;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', id, {
      send_page_view: false,
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      page_location: location.origin + location.pathname,
      page_referrer: '',
      page_title: 'Philips TV design concept'
    });
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(id);
    document.head.append(script);
    track('page_view', {page_type: pageType()});
  }
  function pageType() {
    const allowed = ['catalog', 'product', 'experience', 'events', 'about', 'news', 'article', 'home', 'warranty', 'manuals', 'service', 'contact', 'dealer', 'privacy', 'terms'];
    const view = new URLSearchParams(location.search).get('view');
    return page === 'index.html' ? 'homepage' : allowed.includes(view) ? view : 'other';
  }
  function track(name, details = {}) {
    if (!validId || !initialized || !hasConsent() || window['ga-disable-' + id]) return;
    window.gtag('event', name, {send_to: id, market: market(), ...details});
  }
  syncConsent();
  window.addEventListener('storage', event => { if (event.key === 'concept-consent') syncConsent(); });
  document.addEventListener('click', event => {
    const el = event.target.closest('a, button');
    if (!el) return;
    // Consent controls update storage in their own handlers; re-read after those handlers run.
    if (el.matches('#save-cookies,#reject-cookies,#accept-cookies,#banner-essential,#shared-save,#shared-essential,#shared-accept')) {
      queueMicrotask(syncConsent);
      return;
    }
    if (el.closest('form')) return; // Never read search terms or support form contents.
    const country = el.dataset.country || el.dataset.market;
    if (markets.includes(country)) { track('select_country', {target_market: country}); return; }
    if (el.matches('.hero-copy .button')) { track('select_promotion', {placement: 'hero'}); return; }
    if (el.matches('#hero-prev,#hero-next')) { track('change_promotion', {direction: el.id === 'hero-next' ? 'next' : 'previous'}); return; }
    // Only explicitly configured retailer links qualify. Official product references are not retailers.
    if (el.matches('a[data-retailer-id][data-retailer-product-id]')) {
      const ids = (window.getTVContent?.().products || []).map(p => p.id);
      const retailer = el.dataset.retailerId;
      if (ids.includes(el.dataset.retailerProductId) && /^[a-z0-9_-]{1,40}$/.test(retailer)) {
        track('retailer_click', {product_id: el.dataset.retailerProductId, retailer_id: retailer});
      }
      return;
    }
    const product = el.closest('[data-product-id]');
    if (product && (el.matches('.product-detail,.browse-image,.browse-link'))) {
      const ids = (window.getTVContent?.().products || []).map(p => p.id);
      if (ids.includes(product.dataset.productId)) track('select_item', {product_id: product.dataset.productId});
      return;
    }
    if (el.matches('.video-open,#open-film')) { track('video_open', {placement: page === 'index.html' ? 'homepage' : 'experience'}); return; }
    if (el.matches('#allow-video,#allow-film,#video-retry,#film-retry')) { track('video_player_requested'); return; }
    if (el.matches('#buy')) {
      const productId = new URLSearchParams(location.search).get('id');
      if ((window.getTVContent?.().products || []).some(p => p.id === productId)) track('buy_options_open', {product_id: productId});
      return;
    }
    if (el.matches('.support-item')) {
      const task = new URL(el.href, location.href).searchParams.get('view');
      if (['warranty','manuals','service','contact'].includes(task)) track('support_entry', {support_task: task});
      return;
    }
  }, true);
})();
