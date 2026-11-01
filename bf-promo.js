/* Black Friday 2026 promo — Augusta Media Solutions
 * Auto-shows Nov 15 – Nov 30, 2026 (Eastern). Nothing to switch on or off.
 * Preview any time by adding ?bf=preview to the page URL.
 * Terms: 50% off mounting labor per TV with purchase of our mount.
 *   Book by Nov 30, installed by Dec 31. Add-ons full price.
 *   Not combinable with the military discount. Referral credit still applies.
 */
(function () {
  var START = Date.parse('2026-11-15T00:00:00-05:00');
  var END   = Date.parse('2026-12-01T00:00:00-05:00'); // booking closes end of Nov 30 ET
  var preview = false;
  try { preview = /[?&]bf=preview\b/.test(window.location.search); } catch (e) {}
  var now = Date.now();
  var active = preview || (now >= START && now < END);

  window.AMS_BF = {
    active: active,
    preview: preview,
    laborDiscount: 0.5,
    label: 'Black Friday: 50% off mounting labor with our mount',
    terms: 'Book by Nov 30, installed by Dec 31. Applies per TV with purchase of our mount. Add-ons full price. Not combinable with the military discount.'
  };

  if (!active) return;

  var css =
    '.bf-banner{background:#1a1a1a;color:#fff;font-family:"DM Sans",sans-serif;text-align:center;padding:14px 16px;border-bottom:3px solid #E8A33D;}' +
    '.bf-banner-inner{max-width:900px;margin:0 auto;display:flex;align-items:center;justify-content:center;gap:14px;flex-wrap:wrap;}' +
    '.bf-tag{font-family:"Bebas Neue",sans-serif;font-size:22px;letter-spacing:.06em;color:#E8A33D;line-height:1;}' +
    '.bf-text{font-size:15px;font-weight:600;line-height:1.35;}' +
    '.bf-text small{display:block;font-size:12px;font-weight:400;color:rgba(255,255,255,.7);margin-top:2px;}' +
    '.bf-cta{display:inline-block;background:#E8A33D;color:#1a1a1a;text-decoration:none;font-weight:700;font-size:13px;letter-spacing:.04em;text-transform:uppercase;padding:9px 16px;white-space:nowrap;}' +
    '.bf-cta:hover{background:#fff;}' +
    '@media (max-width:640px){.bf-banner-inner{gap:8px;}.bf-text{font-size:14px;}}';

  function render() {
    var slot = document.getElementById('bf-banner');
    if (!slot) return;
    var style = document.createElement('style');
    style.textContent = css;
    document.head.appendChild(style);
    var href = slot.getAttribute('data-href') || 'tv-mounting.html#quote';
    slot.className = 'bf-banner';
    slot.setAttribute('role', 'region');
    slot.setAttribute('aria-label', 'Black Friday sale');
    slot.innerHTML =
      '<div class="bf-banner-inner">' +
        '<span class="bf-tag">Black Friday</span>' +
        '<span class="bf-text">50% off mounting labor with our mount' +
          '<small>Book by Nov 30 · Installed by Dec 31</small></span>' +
        '<a class="bf-cta" href="' + href + '">Get My Price</a>' +
      '</div>';
    slot.hidden = false;
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', render);
  } else {
    render();
  }
})();
