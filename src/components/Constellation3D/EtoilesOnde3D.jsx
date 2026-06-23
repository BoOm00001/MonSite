import React, { useRef, useMemo, useEffect } from 'react'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

/**
 * Génère un champ d'étoiles dynamique 3D.
 * Les étoiles apparaissent via une "vague radiale" venant du centre,
 * puis se mettent à scintiller continuellement.
 */
export default function EtoilesOnde3D({ theme = 'sombre', count = 2000, radius = 50 }) {
  const meshRef = useRef()

  // On crée un objet 3D temporaire pour éviter d'instancier des objets dans la boucle useFrame
  const tempObject = useMemo(() => new THREE.Object3D(), [])

  // Pré-calcul mathématique des positions et données des particules
  const { positions, taillesBase, distances, phases } = useMemo(() => {
    const pos = new Float32Array(count * 3)
    const tailles = new Float32Array(count)
    const dist = new Float32Array(count)
    const ph = new Float32Array(count)

    for (let i = 0; i < count; i++) {
      // Distribution sphérique homogène
      const r = radius * Math.cbrt(Math.random())
      const theta = Math.random() * 2 * Math.PI
      const phi = Math.acos(2 * Math.random() - 1)

      const x = r * Math.sin(phi) * Math.cos(theta)
      const y = r * Math.sin(phi) * Math.sin(theta)
      const z = r * Math.cos(phi)

      pos[i * 3] = x
      pos[i * 3 + 1] = y
      pos[i * 3 + 2] = z

      // La taille varie, avec beaucoup de petites étoiles et quelques plus grosses
      const estGrosse = Math.random() > 0.9
      tailles[i] = estGrosse ? Math.random() * 2.5 + 1.5 : Math.random() * 1.0 + 0.5
      
      dist[i] = Math.sqrt(x * x + y * y + z * z)
      ph[i] = Math.random() * Math.PI * 2
    }
    return { positions: pos, taillesBase: tailles, distances: dist, phases: ph }
  }, [count, radius])

  // Initialisation à zéro au premier rendu
  useEffect(() => {
    if (!meshRef.current) return
    for (let i = 0; i < count; i++) {
      tempObject.position.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2])
      tempObject.scale.set(0, 0, 0)
      tempObject.updateMatrix()
      meshRef.current.setMatrixAt(i, tempObject.matrix)
    }
    meshRef.current.instanceMatrix.needsUpdate = true
  }, [count, positions, tempObject])

  // Boucle d'animation (60 FPS)
  useFrame((state) => {
    if (!meshRef.current) return

    // Gestion du mode "animation réduite" pour l'accessibilité
    const animationReduite =
      typeof window !== 'undefined' &&
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const temps = state.clock.getElapsedTime()
    // Si l'animation est réduite, on considère que la vague a tout de suite envahi l'espace
    const vitesseOnde = animationReduite ? 1000 : 25
    const rayonOnde = temps * vitesseOnde

    for (let i = 0; i < count; i++) {
      const d = distances[i]
      let echelle = 0

      // L'étoile est-elle atteinte par l'onde radiale ?
      if (rayonOnde > d) {
        const tempsEcoule = (rayonOnde - d) / vitesseOnde
        const tailleInitiale = taillesBase[i]

        // 1. Apparition progressive avec un léger overshoot
        let facteurApparition = 1
        if (tempsEcoule < 0.5) {
          const progression = tempsEcoule / 0.5
          // Fait grandir l'échelle de 0 à 1, avec un léger dépassement (rebond)
          facteurApparition = progression * (1 + 0.4 * Math.sin(progression * Math.PI))
        }

        // 2. Scintillement (shimmer) : oscille entre 0.2 et 1.0 de sa taille
        // Si animation réduite, on fige le scintillement
        let shimmer = 1
        if (!animationReduite) {
          shimmer = Math.sin(tempsEcoule * 3.0 + phases[i]) * 0.4 + 0.6
        }

        echelle = tailleInitiale * facteurApparition * shimmer
      }

      tempObject.position.set(positions[i * 3], positions[i * 3 + 1], positions[i * 3 + 2])
      tempObject.scale.set(echelle, echelle, echelle)
      tempObject.updateMatrix()

      meshRef.current.setMatrixAt(i, tempObject.matrix)
    }

    meshRef.current.instanceMatrix.needsUpdate = true
  })

  // Transparence modifiée selon le thème
  const opaciteGlobale = theme === 'clair' ? 0.35 : 0.85

  return (
    <instancedMesh ref={meshRef} args={[null, null, count]}>
      {/* Dodécaèdre : ressemble à une sphère mais avec très peu de sommets (optimisé) */}
      <dodecahedronGeometry args={[0.04, 0]} />
      <meshBasicMaterial 
        color="#ffffff" 
        transparent={true} 
        opacity={opaciteGlobale}
        depthWrite={false}
      />
    </instancedMesh>
  )
}
