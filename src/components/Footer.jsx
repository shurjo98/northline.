import { ArrowUpRight } from 'lucide-react'
import { profileLinks, site } from '../data/site'
import { AppLink } from '../lib/router'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-inner">
        <AppLink to="/" className="wordmark footer-wordmark">northline<span className="wordmark-dot">.</span></AppLink>
        <p>Thoughtful software. Built for the real world.</p>
        <div className="footer-bottom">
          <span>© {new Date().getFullYear()} Northline Studio</span>
          <div className="footer-links">
            <a href={`mailto:${site.email}`}>{site.email}</a>
            {profileLinks.map(({ label, url }) => <a key={label} href={url} target="_blank" rel="noreferrer">{label} <ArrowUpRight size={12} /></a>)}
          </div>
        </div>
      </div>
    </footer>
  )
}
