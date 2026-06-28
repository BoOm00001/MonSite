import { render, screen, act } from '@testing-library/react'
import { describe, it, expect, beforeEach, vi } from 'vitest'
import { useContext, useEffect } from 'react'
import { NavigationContext, NavigationProvider } from '../src/contextes/NavigationContext.jsx'

function TestComponent() {
  const { pageActive, definirPageActive } = useContext(NavigationContext)
  return (
    <div>
      <span data-testid="page-active">{pageActive}</span>
      <button onClick={() => definirPageActive('cv')}>Go CV</button>
    </div>
  )
}

describe('NavigationContext', () => {
  beforeEach(() => {
    window.location.hash = ''
  })

  it('fournit "accueil" par défaut', () => {
    render(
      <NavigationProvider>
        <TestComponent />
      </NavigationProvider>
    )
    expect(screen.getByTestId('page-active')).toHaveTextContent('accueil')
  })

  it('change la pageActive quand on appelle definirPageActive', () => {
    render(
      <NavigationProvider>
        <TestComponent />
      </NavigationProvider>
    )
    act(() => {
      screen.getByText('Go CV').click()
    })
    expect(screen.getByTestId('page-active')).toHaveTextContent('cv')
    expect(window.location.hash).toBe('#cv')
  })

  it('met à jour pageActive lors dun changement de hash', () => {
    render(
      <NavigationProvider>
        <TestComponent />
      </NavigationProvider>
    )
    act(() => {
      window.location.hash = '#carriere'
      window.dispatchEvent(new Event('hashchange'))
    })
    expect(screen.getByTestId('page-active')).toHaveTextContent('carriere')
  })
})
