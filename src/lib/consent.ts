import { getCookie } from './cookies'

export const CONSENT_KEY = 'tet-privacy-choice'
export const CONSENT_EVENT = 'tet-consent-change'

export function hasAnalyticsConsent() {
  if (typeof window === 'undefined') return false
  try {
    return (
      localStorage.getItem(CONSENT_KEY) === 'accepted' ||
      (!localStorage.getItem(CONSENT_KEY) &&
        getCookie('cookieConsentTeT') === 'accepted')
    )
  } catch {
    return false
  }
}

export function saveConsent(accepted: boolean) {
  try {
    localStorage.setItem(CONSENT_KEY, accepted ? 'accepted' : 'rejected')
  } catch {
    /* Keep the choice in memory if browser storage is unavailable. */
  }
  window.dispatchEvent(new CustomEvent(CONSENT_EVENT, { detail: accepted }))
}
