// Existing GTM container consumes these custom events. No personal data is sent.
export function trackEvent(event, parameters = {}) {
  if (typeof window === 'undefined') return
  window.dataLayer = window.dataLayer || []
  window.dataLayer.push({ event, ...parameters })
}
