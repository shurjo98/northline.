import { useState } from 'react'
import { Menu, X } from 'lucide-react'
import { AppLink, useRouter } from '../lib/router'

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { pathname, navigate } = useRouter()
  const workTarget = pathname === '/' ? '/#work' : '/#work'

  const closeAndNavigate = (to) => {
    setMenuOpen(false)
    navigate(to)
  }

  return (
    <header className="site-header">
      <div className="nav-shell">
        <AppLink to="/" className="wordmark" aria-label="Northline Studio home">
          northline<span className="wordmark-dot">.</span>
        </AppLink>

        <nav className="desktop-nav" aria-label="Main navigation">
          <AppLink to={workTarget} className="nav-link">Work</AppLink>
          <AppLink to="/#pricing" className="nav-link">Pricing</AppLink>
          <AppLink to="/studio" className="nav-link">Studio</AppLink>
          <AppLink to="/contact" className="nav-link">Contact</AppLink>
          <AppLink to="/contact" className="nav-hire">Hire us <span aria-hidden="true">↗</span></AppLink>
        </nav>

        <button
          className="mobile-menu-button"
          type="button"
          aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>

      {menuOpen && (
        <div className="mobile-nav">
          <button onClick={() => closeAndNavigate('/#work')}>Work</button>
          <button onClick={() => closeAndNavigate('/#pricing')}>Pricing</button>
          <button onClick={() => closeAndNavigate('/studio')}>Studio</button>
          <button onClick={() => closeAndNavigate('/contact')}>Contact</button>
          <button className="mobile-hire" onClick={() => closeAndNavigate('/contact')}>Hire us <span>↗</span></button>
        </div>
      )}
    </header>
  )
}
