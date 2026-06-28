import { createContext, useState, useEffect } from 'react'

export const NavigationContext = createContext()

export function NavigationProvider({ children }) {
  const [pageActive, definirPageActive] = useState('accueil')

  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash
      if (hash === '#carriere') definirPageActive('carriere')
      else if (hash === '#cv') definirPageActive('cv')
      else if (hash === '#accueil' || hash === '') definirPageActive('accueil')
      else if (hash === '#defaut') definirPageActive('defaut')
    }
    window.addEventListener('hashchange', handleHashChange)
    handleHashChange()
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const changerPageActive = (page) => {
    definirPageActive(page)
    window.location.hash = `#${page}`
  }

  return (
    <NavigationContext.Provider value={{ pageActive, definirPageActive: changerPageActive }}>
      {children}
    </NavigationContext.Provider>
  )
}
