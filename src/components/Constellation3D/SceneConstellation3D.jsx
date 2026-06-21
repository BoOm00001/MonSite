import NoeudConstellation3D from './NoeudConstellation3D.jsx'
import LienConstellation3D from './LienConstellation3D.jsx'

/**
 * Scène principale de la Constellation3D.
 *
 * Rôle futur :
 * - contenir le Canvas ou la zone 3D ;
 * - afficher les noeuds ;
 * - afficher les liens ;
 * - gérer la navigation visuelle dans l’espace.
 *
 * Pour l’instant, aucune vraie scène Three.js n’est créée.
 */
export default function SceneConstellation3D() {
  return (
    <div className="scene-constellation-3d" aria-label="Zone future de la scène 3D">
      <LienConstellation3D />
      <NoeudConstellation3D />
    </div>
  )
}
