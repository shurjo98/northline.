import { ArrowUpRight } from 'lucide-react'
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
            <a href="https://www.linkedin.com/" target="_blank" rel="noreferrer">LinkedIn <ArrowUpRight size={12} /></a>
            <a href="https://www.upwork.com/" target="_blank" rel="noreferrer">Upwork <ArrowUpRight size={12} /></a>
          </div>
        </div>
      </div>
    </footer>
  )
}
