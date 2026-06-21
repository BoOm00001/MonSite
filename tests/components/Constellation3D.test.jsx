import React from 'react'
import { render, screen } from '@testing-library/react'
import { describe, expect, it } from 'vitest'
import { Constellation3D } from '../../src/components/Constellation3D/index.js'

describe('Constellation3D', () => {
  it('affiche le squelette du système Constellation 3D', () => {
    render(<Constellation3D />)

    expect(screen.getByLabelText('Système Constellation 3D')).toBeInTheDocument()
    expect(screen.getByText('Squelette du système Constellation 3D')).toBeInTheDocument()
  })

  it('prépare une zone future pour la scène 3D', () => {
    render(<Constellation3D />)

    expect(screen.getByLabelText('Zone future de la scène 3D')).toBeInTheDocument()
  })
})
