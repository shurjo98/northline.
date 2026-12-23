import { useEffect, useState } from 'react'
import { Cookie } from 'lucide-react'
import { AppLink } from '../lib/router'

const KEY = 'cookie-consent'
const OPEN_EVENT = 'open-cookie-settings'

const readChoice = () => { try { return localStorage.getItem(KEY) } catch { return null } }
const saveChoice = (value) => { try { localStorage.setItem(KEY, value) } catch { /* storage blocked: ask again next visit */ } }

// Lets any part of the site (the footer link) reopen the banner.
export const openCookieSettings = () => window.dispatchEvent(new Event(OPEN_EVENT))

export default function CookieBanner() {
  const [open, setOpen] = useState(() => !readChoice())

  useEffect(() => {
    const show = () => setOpen(true)
    window.addEventListener(OPEN_EVENT, show)
    return () => window.removeEventListener(OPEN_EVENT, show)
  }, [])

  const accept = () => {
    saveChoice('accepted')
    window.loadGoogleTag?.()
    setOpen(false)
  }

  const decline = () => {
    saveChoice('declined')
    setOpen(false)
    // Google can't be unloaded once running, so turn it off and reload without it.
    if (window.googleTagLoaded) {
      window.gtag?.('consent', 'update', { analytics_storage: 'denied' })
      window.location.reload()
    }
  }

  if (!open) return null
  return (
    <div className="cookie-banner" role="dialog" aria-live="polite" aria-label="Cookie choice">
      <span className="cookie-icon"><Cookie size={17} /></span>
      <p>We use cookies to see how visitors use our site. Nothing is tracked unless you accept. <AppLink to="/privacy" className="cookie-link">Privacy policy</AppLink></p>
      <div className="cookie-actions">
        <button type="button" className="cookie-decline" onClick={decline}>Decline</button>
        <button type="button" className="cookie-accept" onClick={accept}>Accept</button>
      </div>
    </div>
  )
}
