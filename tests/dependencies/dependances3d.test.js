import { describe, expect, it } from 'vitest'
import * as THREE from 'three'
import { Canvas } from '@react-three/fiber'
import { OrbitControls, Stars } from '@react-three/drei'

describe('dependances 3D', () => {
  it('importe correctement three', () => {
    expect(THREE.Scene).toBeDefined()
    expect(THREE.PerspectiveCamera).toBeDefined()
    expect(THREE.WebGLRenderer).toBeDefined()
  })

  it('importe correctement React Three Fiber', () => {
    expect(Canvas).toBeDefined()
  })

  it('importe correctement Drei', () => {
    expect(OrbitControls).toBeDefined()
    expect(Stars).toBeDefined()
  })
})
