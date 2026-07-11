import './pageTestChatbot.css'
import PageDefaut from '../pages/PageDefaut.jsx'
import CadreForme from '../components/EffetsVisuels/CadreForme.jsx'
import { formesCadres } from '../components/EffetsVisuels/formesOrganiques.js'

/* ============================================================
   PAGE LAB — Bac à sable de composants
   Ajouter une section : copier un bloc <SectionLab> ci-dessous.
   ============================================================ */

function SectionLab({ titre, children }) {
  return (
    <section className="lab-section">
      <h2 className="lab-section-titre">{titre}</h2>
      <div className="lab-section-contenu">{children}</div>
    </section>
  )
}

function PageTestChatbot() {
  const formes = Object.values(formesCadres)

  return (
    <PageDefaut etiquette="Bac à sable de composants">

      {/* ── Catalogue CadreForme ── */}
      <SectionLab titre="Catalogue des formes (CadreForme)">
        <div className="lab-grille-formes">
          {formes.map((forme) => (
            <div key={forme.id} className="lab-cellule-forme">
              <CadreForme forme={forme.id}>
                <p className="lab-forme-nom">{forme.nom}</p>
                <p className="lab-forme-id">forme="{forme.id}"</p>
              </CadreForme>
            </div>
          ))}
        </div>
      </SectionLab>

      {/* ── Ajouter une section ici ── */}

    </PageDefaut>
  )
}

export default PageTestChatbot
