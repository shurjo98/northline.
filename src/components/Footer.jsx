import { ArrowUpRight, Phone } from 'lucide-react'
import { profileLinks, site } from '../data/site'
import WhatsAppIcon from './WhatsAppIcon'
import { openCookieSettings } from './CookieBanner'
import { AppLink } from '../lib/router'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <AppLink to="/" className="wordmark footer-wordmark">northline<span className="wordmark-dot">.</span></AppLink>
        <p>Thoughtful software. Built for the real world.</p>
        <address className="footer-contact"><a href={site.salesPhoneHref} className="footer-whatsapp" aria-label={`US sales ${site.salesPhone}`}><Phone size={13} />Sales (US) {site.salesPhone}</a><a href={site.whatsappHref} target="_blank" rel="noreferrer" className="footer-whatsapp" aria-label={`WhatsApp ${site.whatsapp}`}><WhatsAppIcon size={14} className="whatsapp-logo" />{site.whatsapp}</a><span>{site.address.join(', ')}</span></address>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Northline Studio</span>
          <div className="footer-links">
            <AppLink to="/privacy">Privacy</AppLink>
            <AppLink to="/terms">Terms</AppLink>
            <button type="button" className="footer-cookie-link" onClick={openCookieSettings}>Cookies</button>
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {profileLinks.map(({ label, url }) => <a key={label} href={url} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={12} /></a>)}
          </div>
        </div>
      </div>
    </footer>
  )
}
