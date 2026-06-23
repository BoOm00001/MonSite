import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { Constellation3D } from '../../src/components/Constellation3D/index.js'

vi.mock('../../src/components/Constellation3D/EtoilesOnde3D.jsx', () => ({
  default: () => <div data-testid="etoiles-onde-3d" />
}))

vi.mock('@react-three/fiber', () => ({
  Canvas: ({ children }) => (
    <div data-testid="canvas-r3f">
      {children}
    </div>
  ),
  useFrame: vi.fn(),
}))

vi.mock('@react-three/drei', () => ({
  OrbitControls: () => <div data-testid="orbit-controls" />
}))

describe('Constellation3D', () => {
  it('affiche le système Constellation3D', () => {
    render(<Constellation3D />)
    expect(screen.getByLabelText('Système Constellation 3D')).toBeInTheDocument()
  })

  it('affiche une scène 3D vide intégrée au système', () => {
    render(<Constellation3D />)
    expect(
      screen.getByLabelText('Scène 3D vide du système Constellation')
    ).toBeInTheDocument()
    expect(screen.getByTestId('canvas-r3f')).toBeInTheDocument()
  })

  it('prépare les éléments visuels de base de la scène', () => {
    render(<Constellation3D />)
    expect(screen.getByTestId('etoiles-onde-3d')).toBeInTheDocument()
    expect(screen.getByTestId('orbit-controls')).toBeInTheDocument()
  })
})
