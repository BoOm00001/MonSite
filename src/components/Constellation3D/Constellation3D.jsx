import './constellation3d.css'
import SceneConstellation3D from './SceneConstellation3D.jsx'

/**
 * Point d’entrée générique du système Constellation3D.
 *
 * Rôle futur :
 * - recevoir des noeuds et des liens ;
 * - coordonner la scène, les noeuds, les liens et le panneau d'information ;
 * - servir de base réutilisable pour Carrière, Projets, Compétences ou Assistant IA.
 *
 * Pour l’instant, ce composant reste volontairement minimal.
 */
export default function Constellation3D({ theme }) {
  return (
    <section className="constellation-3d" aria-label="Système Constellation 3D">
      <div className="constellation-3d-structure">
        <SceneConstellation3D theme={theme} />
      </div>
    </section>
  )
}
