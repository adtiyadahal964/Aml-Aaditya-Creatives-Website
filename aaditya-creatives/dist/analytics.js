// Basic opt-in analytics: do not contact Google until the visitor accepts.
(() => {
  if (window.__aadityaAnalyticsInitialized) return;
  window.__aadityaAnalyticsInitialized = true;

  const choiceKey = 'aaditya-analytics-consent-v1';
  const measurementId = 'G-KKBBQDKBHQ';
  let choice = null;
  try { choice = localStorage.getItem(choiceKey); } catch { /* Storage may be disabled. */ }

  function startAnalytics() {
    if (document.querySelector('[data-aaditya-ga4]')) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = window.gtag || function () { window.dataLayer.push(arguments); };
    window.gtag('consent', 'default', {
      analytics_storage: 'denied',
      ad_storage: 'denied',
      ad_user_data: 'denied',
      ad_personalization: 'denied'
    });
    window.gtag('consent', 'update', { analytics_storage: 'granted' });
    window.gtag('js', new Date());
    window.gtag('config', measurementId);
    const script = document.createElement('script');
    script.async = true;
    script.dataset.aadityaGa4 = '';
    script.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
    document.head.append(script);
  }

  function saveChoice(value) {
    choice = value;
    try { localStorage.setItem(choiceKey, value); } catch { /* Apply for this page only. */ }
    if (value === 'granted') startAnalytics();
    else if (window.gtag) {
      window.gtag('consent', 'update', { analytics_storage: 'denied' });
      if (document.querySelector('[data-aaditya-ga4]')) window.location.reload();
    }
    document.querySelector('[data-analytics-consent]')?.remove();
  }

  function showChoice() {
    if (document.querySelector('[data-analytics-consent]')) return;
    const banner = document.createElement('section');
    banner.className = 'analytics-consent';
    banner.dataset.analyticsConsent = '';
    banner.setAttribute('aria-label', 'Analytics cookie choice');
    banner.innerHTML = '<p>May I use Google Analytics to understand visits and improve this site? <a href="/privacy/">Privacy Policy</a></p><div><button type="button" data-analytics-reject>Decline</button><button type="button" data-analytics-accept>Accept analytics</button></div>';
    banner.querySelector('[data-analytics-reject]').addEventListener('click', () => saveChoice('denied'));
    banner.querySelector('[data-analytics-accept]').addEventListener('click', () => saveChoice('granted'));
    document.body.append(banner);
  }

  if (choice === 'granted') startAnalytics();
  else if (choice !== 'denied') showChoice();
  document.querySelector('[data-analytics-settings]')?.addEventListener('click', showChoice);
})();
