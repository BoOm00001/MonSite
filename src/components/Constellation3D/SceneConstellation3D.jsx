import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import EclairageConstellation3D from './EclairageConstellation3D.jsx'
import EtoilesOnde3D from './EtoilesOnde3D.jsx'

/**
 * Contenu interne de la scène 3D vide.
 *
 * Cette scène reste volontairement simple.
 *
 * Elle sert à valider :
 * - le Canvas React Three Fiber ;
 * - l'ambiance spatiale légère ;
 * - la caméra ;
 * - les contrôles de navigation ;
 * - l'intégration avec le gabarit visuel existant.
 *
 * Important :
 * - aucune donnée réelle ;
 * - aucun noeud dynamique ;
 * - aucun lien dynamique ;
 * - aucune logique de sélection ;
 * - aucun déplacement de caméra au clic.
 */
function SceneVideConstellation({ theme }) {
  return (
    <>
      <EclairageConstellation3D theme={theme} />

      {/* Fond étoilé avec animation d'onde radiale et scintillement */}
      <EtoilesOnde3D theme={theme} count={theme === 'clair' ? 3000 : 8000} radius={60} />

      <OrbitControls
        enableZoom={true}
        enablePan={true}
        enableRotate={true}
        autoRotate={false}
        maxDistance={100}
        minDistance={5}
      />
    </>
  )
}

export default function SceneConstellation3D({ theme }) {
  return (
    <div className="scene-constellation-3d" aria-label="Scène 3D vide du système Constellation">
      <Canvas
        camera={{ position: [0, 0, 15], fov: 50 }}
        dpr={[1, 2]} // Optimisation pour les écrans haute densité (Retina)
        gl={{ alpha: true, antialias: true }}
      >
        <SceneVideConstellation theme={theme} />
      </Canvas>
    </div>
  )
}
