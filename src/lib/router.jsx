import { createContext, useContext, useEffect, useMemo, useState } from 'react'

const RouterContext = createContext(null)

export function RouterProvider({ children }) {
  const [location, setLocation] = useState(() => ({
    pathname: window.location.pathname,
    hash: window.location.hash,
  }))

  useEffect(() => {
    const handlePopState = () =>
      setLocation({ pathname: window.location.pathname, hash: window.location.hash })
    window.addEventListener('popstate', handlePopState)
    window.addEventListener('hashchange', handlePopState)
    return () => {
      window.removeEventListener('popstate', handlePopState)
      window.removeEventListener('hashchange', handlePopState)
    }
  }, [])

  const navigate = (to, options = {}) => {
    const [pathname, hash = ''] = to.split('#')
    const nextPath = pathname || window.location.pathname
    const nextHash = hash ? `#${hash}` : ''
    const nextUrl = `${nextPath}${nextHash}`
    if (options.replace) window.history.replaceState({}, '', nextUrl)
    else window.history.pushState({}, '', nextUrl)
    setLocation({ pathname: nextPath, hash: nextHash })
    if (nextHash) {
      requestAnimationFrame(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' })
      })
    } else if (!options.keepScroll) {
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const value = useMemo(() => ({ ...location, navigate }), [location])
  return <RouterContext.Provider value={value}>{children}</RouterContext.Provider>
}

export function useRouter() {
  const context = useContext(RouterContext)
  if (!context) throw new Error('useRouter must be used inside RouterProvider')
  return context
}

export function AppLink({ to, onClick, children, className = '', ...props }) {
  const { navigate } = useRouter()
  const handleClick = (event) => {
    onClick?.(event)
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    event.preventDefault()
    navigate(to)
  }
  return (
    <a href={to} onClick={handleClick} className={className} {...props}>
      {children}
    </a>
  )
}
