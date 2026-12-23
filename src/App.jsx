import { useEffect } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import CookieBanner from './components/CookieBanner'
import HomePage from './pages/HomePage'
import ProductPage from './pages/ProductPage'
import StudioPage from './pages/StudioPage'
import ContactPage from './pages/ContactPage'
import LegalPage from './pages/LegalPage'
import { RouterProvider, useRouter } from './lib/router'

function RouteContent() {
  const { pathname, hash } = useRouter()

  useEffect(() => {
    if (hash) {
      const target = hash.slice(1)
      requestAnimationFrame(() => document.getElementById(target)?.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    }
  }, [pathname, hash])

  let page
  if (pathname === '/') page = <HomePage />
  else if (pathname === '/studio') page = <StudioPage />
  else if (pathname === '/contact') page = <ContactPage />
  else if (pathname === '/privacy' || pathname === '/terms') page = <LegalPage key={pathname} slug={pathname.slice(1)} />
  else if (pathname.startsWith('/products/')) page = <ProductPage slug={pathname.split('/')[2]} />
  else page = <main className="not-found"><p className="eyebrow">404 / NOT FOUND</p><h1>This page isn’t here.</h1><a className="text-link" href="/">Back to Northline ↗</a></main>

  return <><Header />{page}<Footer /><CookieBanner /></>
}

export default function App() {
  return <RouterProvider><RouteContent /></RouterProvider>
}
