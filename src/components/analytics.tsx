import { useEffect, useState } from 'react'
import { Analytics } from '@vercel/analytics/react'

import { CONSENT_EVENT, hasAnalyticsConsent } from '@/lib/consent'

declare global {
  interface Window {
    clarity?: ((...args: unknown[]) => void) & { q?: unknown[][] }
  }
}

export function ConsentAnalytics() {
  const [enabled, setEnabled] = useState(false)
  useEffect(() => {
    setEnabled(hasAnalyticsConsent())
    const update = (event: Event) => {
      const accepted = (event as CustomEvent<boolean>).detail
      setEnabled(accepted)
      if (!accepted)
        window.clarity?.('consentv2', {
          ad_Storage: 'denied',
          analytics_Storage: 'denied',
        })
    }
    window.addEventListener(CONSENT_EVENT, update)
    return () => window.removeEventListener(CONSENT_EVENT, update)
  }, [])
  useEffect(() => {
    if (!enabled || !import.meta.env.PROD) return
    if (!document.getElementById('tet-clarity')) {
      window.clarity =
        window.clarity ||
        Object.assign(
          (...args: unknown[]) => {
            window.clarity!.q!.push(args)
          },
          { q: [] as unknown[][] }
        )
      const script = document.createElement('script')
      script.id = 'tet-clarity'
      script.async = true
      script.src = 'https://www.clarity.ms/tag/ij913hmphx'
      document.head.appendChild(script)
    }
    window.clarity?.('consentv2', {
      ad_Storage: 'denied',
      analytics_Storage: 'granted',
    })
  }, [enabled])
  return enabled && import.meta.env.PROD ? <Analytics /> : null
}
