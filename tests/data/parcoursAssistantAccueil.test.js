// Chérif : Ce fichier teste le parcours de données de l'assistant d'accueil.
// Il vérifie que le JSON contient les profils, les intentions, les étapes et la structure de sortie nécessaires.
// Ces tests préparent une future intégration backend sans créer de chatbot visuel ni d'appel API.
import parcoursAssistantAccueil from '../../src/data/parcoursAssistantAccueil.json'

const profilsAttendus = [
  'recruteur',
  'employeur',
  'professeur',
  'developpeur',
  'visiteur_curieux',
  'autre',
]

const intentionsAttendues = [
  'voir_projets',
  'voir_cv',
  'voir_competences',
  'voir_parcours',
  'contacter',
  'prendre_rendez_vous',
  'decouvrir_portfolio',
]

const etapesAttendues = [
  'bienvenue',
  'selection_profil',
  'selection_intention',
  'recommandation',
]

const contextesRendezVousAttendus = [
  'stage',
  'emploi_informatique',
  'emploi_general',
  'service_programmation',
  'projet_web',
  'discussion_academique',
  'autre',
]

const modesContactAttendus = [
  'courriel',
  'appel_video',
  'appel_telephonique',
  'message_linkedin',
  'autre',
]

const questionsRendezVousAttendues = [
  'contexteRendezVous',
  'modeContactSouhaite',
  'messageRendezVous',
]

function valeurTexteNonVide(valeur) {
  return typeof valeur === 'string' && valeur.trim().length > 0
}

function idsDepuis(collection) {
  return collection.map((element) => element.id)
}

describe("parcours de l'assistant d'accueil", () => {
  // Chérif : Ce test valide les métadonnées principales du parcours.
  // C'est important parce que le backend devra plus tard identifier la source et la version du parcours.
  it('contient les informations générales du parcours', () => {
    expect(parcoursAssistantAccueil.source).toBe('assistant_accueil')
    expect(valeurTexteNonVide(parcoursAssistantAccueil.version)).toBe(true)
    expect(valeurTexteNonVide(parcoursAssistantAccueil.messageBienvenue)).toBe(true)
  })

  // Chérif : Ce test protège la liste des types de visiteurs que l'assistant doit reconnaître.
  // Il évite une régression où un profil attendu disparaîtrait du parcours.
  it('déclare des profils visiteurs valides', () => {
    expect(Array.isArray(parcoursAssistantAccueil.profilsVisiteurs)).toBe(true)
    expect(parcoursAssistantAccueil.profilsVisiteurs.length).toBeGreaterThanOrEqual(5)

    const idsProfils = idsDepuis(parcoursAssistantAccueil.profilsVisiteurs)

    profilsAttendus.forEach((idProfil) => {
      expect(idsProfils).toContain(idProfil)
    })

    parcoursAssistantAccueil.profilsVisiteurs.forEach((profil) => {
      expect(valeurTexteNonVide(profil.id)).toBe(true)
      expect(valeurTexteNonVide(profil.libelle)).toBe(true)
      expect(valeurTexteNonVide(profil.description)).toBe(true)
    })
  })

  // Chérif : Ce test valide les intentions qui permettront d'orienter le visiteur.
  // Il garantit que chaque intention pointe vers une section recommandée non vide.
  it('déclare des intentions de visite valides', () => {
    expect(Array.isArray(parcoursAssistantAccueil.intentionsVisite)).toBe(true)

    const idsIntentions = idsDepuis(parcoursAssistantAccueil.intentionsVisite)

    intentionsAttendues.forEach((idIntention) => {
      expect(idsIntentions).toContain(idIntention)
    })

    parcoursAssistantAccueil.intentionsVisite.forEach((intention) => {
      expect(valeurTexteNonVide(intention.id)).toBe(true)
      expect(valeurTexteNonVide(intention.libelle)).toBe(true)
      expect(valeurTexteNonVide(intention.description)).toBe(true)
      expect(valeurTexteNonVide(intention.sectionRecommandee)).toBe(true)
      expect(valeurTexteNonVide(intention.messageReponse)).toBe(true)
    })
  })

  // Chérif : Ce test cible l'intention précise de prise de rendez-vous.
  // Elle doit rester liée à la section contact sans intégrer de calendrier ou d'outil externe.
  it("déclare l'intention de prise de rendez-vous vers la section contact", () => {
    const intentionRendezVous = parcoursAssistantAccueil.intentionsVisite.find(
      (intention) => intention.id === 'prendre_rendez_vous'
    )

    expect(intentionRendezVous).toEqual(
      expect.objectContaining({
        id: 'prendre_rendez_vous',
        sectionRecommandee: 'contact',
      })
    )
    expect(valeurTexteNonVide(intentionRendezVous.libelle)).toBe(true)
    expect(valeurTexteNonVide(intentionRendezVous.description)).toBe(true)
    expect(valeurTexteNonVide(intentionRendezVous.messageReponse)).toBe(true)
  })

  // Chérif : Ce test vérifie l'objectif de haut niveau lié au rendez-vous.
  // Il prépare une future étape d'accueil plus précise sans supprimer l'intention de contact général.
  it("déclare l'objectif rendez-vous quand la collection existe", () => {
    expect(Array.isArray(parcoursAssistantAccueil.objectifsVisite)).toBe(true)

    const objectifRendezVous = parcoursAssistantAccueil.objectifsVisite.find(
      (objectif) => objectif.id === 'rendez_vous'
    )

    expect(objectifRendezVous).toEqual(
      expect.objectContaining({
        id: 'rendez_vous',
        prochaineEtape: 'selection_profil',
      })
    )
    expect(valeurTexteNonVide(objectifRendezVous.libelle)).toBe(true)
    expect(valeurTexteNonVide(objectifRendezVous.description)).toBe(true)
  })

  // Chérif : Ce test confirme que le parcours reste simple et exploitable étape par étape.
  // Il évite d'avoir une étape incomplète ou sans options déclarées sous forme de tableau.
  it('déclare les étapes principales du parcours', () => {
    expect(Array.isArray(parcoursAssistantAccueil.etapes)).toBe(true)

    const idsEtapes = idsDepuis(parcoursAssistantAccueil.etapes)

    etapesAttendues.forEach((idEtape) => {
      expect(idsEtapes).toContain(idEtape)
    })

    parcoursAssistantAccueil.etapes.forEach((etape) => {
      expect(valeurTexteNonVide(etape.id)).toBe(true)
      expect(valeurTexteNonVide(etape.type)).toBe(true)
      expect(valeurTexteNonVide(etape.titre)).toBe(true)
      expect(valeurTexteNonVide(etape.message)).toBe(true)
      expect(Array.isArray(etape.options)).toBe(true)
    })
  })

  // Chérif : Ce test vérifie que les options affichables par l'assistant existent dans les collections principales.
  // Cela évite des boutons orphelins qui pointeraient vers un profil ou une intention inexistante.
  it('utilise seulement des options correspondant à des ids existants', () => {
    const idsProfils = new Set(idsDepuis(parcoursAssistantAccueil.profilsVisiteurs))
    const idsIntentions = new Set(idsDepuis(parcoursAssistantAccueil.intentionsVisite))
    const etapeProfil = parcoursAssistantAccueil.etapes.find((etape) => etape.id === 'selection_profil')
    const etapeIntention = parcoursAssistantAccueil.etapes.find((etape) => etape.id === 'selection_intention')

    etapeProfil.options.forEach((option) => {
      expect(idsProfils.has(option)).toBe(true)
    })

    etapeIntention.options.forEach((option) => {
      expect(idsIntentions.has(option)).toBe(true)
    })
  })

  // Chérif : Ce test valide les contextes possibles de rendez-vous.
  // Il garde le parcours prêt pour une future qualification de contact sans demander d'information sensible.
  it('déclare les contextes de rendez-vous', () => {
    expect(Array.isArray(parcoursAssistantAccueil.contextesRendezVous)).toBe(true)

    const idsContextes = idsDepuis(parcoursAssistantAccueil.contextesRendezVous)

    contextesRendezVousAttendus.forEach((idContexte) => {
      expect(idsContextes).toContain(idContexte)
    })

    parcoursAssistantAccueil.contextesRendezVous.forEach((contexte) => {
      expect(valeurTexteNonVide(contexte.id)).toBe(true)
      expect(valeurTexteNonVide(contexte.libelle)).toBe(true)
      expect(valeurTexteNonVide(contexte.description)).toBe(true)
      expect(valeurTexteNonVide(contexte.sectionRecommandee)).toBe(true)
    })
  })

  // Chérif : Ce test valide les modes de contact souhaités.
  // Il confirme que le parcours ne rend pas le courriel obligatoire et ne demande pas de numéro de téléphone.
  it('déclare les modes de contact souhaités', () => {
    expect(Array.isArray(parcoursAssistantAccueil.modesContact)).toBe(true)

    const idsModes = idsDepuis(parcoursAssistantAccueil.modesContact)

    modesContactAttendus.forEach((idMode) => {
      expect(idsModes).toContain(idMode)
    })

    parcoursAssistantAccueil.modesContact.forEach((modeContact) => {
      expect(valeurTexteNonVide(modeContact.id)).toBe(true)
      expect(valeurTexteNonVide(modeContact.libelle)).toBe(true)
      expect(valeurTexteNonVide(modeContact.description)).toBe(true)
    })
  })

  // Chérif : Ce test vérifie que les questions de rendez-vous restent optionnelles.
  // Le visiteur doit pouvoir continuer sans donner de détail sensible ou personnel.
  it('déclare des questions conditionnelles optionnelles pour le rendez-vous', () => {
    expect(Array.isArray(parcoursAssistantAccueil.questionsConditionnelles)).toBe(true)

    const idsQuestions = idsDepuis(parcoursAssistantAccueil.questionsConditionnelles)

    questionsRendezVousAttendues.forEach((idQuestion) => {
      expect(idsQuestions).toContain(idQuestion)
    })

    parcoursAssistantAccueil.questionsConditionnelles.forEach((question) => {
      expect(valeurTexteNonVide(question.id)).toBe(true)
      expect(Array.isArray(question.cible)).toBe(true)
      expect(valeurTexteNonVide(question.type)).toBe(true)
      expect(valeurTexteNonVide(question.libelle)).toBe(true)
      expect(question.obligatoire).toBe(false)
      expect(Array.isArray(question.options)).toBe(true)
    })
  })

  // Chérif : Ce test prépare le contrat minimal de données qui sera envoyé au backend plus tard.
  // Il protège les champs attendus sans créer d'appel API dans cette tâche.
  it('prépare la structure de sortie pour une future intégration backend', () => {
    expect(parcoursAssistantAccueil.structureDonneesSortie).toEqual(
      expect.objectContaining({
        typeVisiteur: null,
        intentionVisite: null,
        sectionRecommandee: null,
        source: 'assistant_accueil',
        versionParcours: parcoursAssistantAccueil.version,
      })
    )
  })

  // Chérif : Ce test vérifie les champs de sortie propres à la prise de rendez-vous.
  // Ils restent préparatoires et ne déclenchent aucun calendrier, courriel ou appel backend.
  it('prépare les champs de sortie liés au rendez-vous', () => {
    expect(parcoursAssistantAccueil.structureDonneesSortie).toEqual(
      expect.objectContaining({
        souhaiteRendezVous: false,
        contexteRendezVous: null,
        modeContactSouhaite: null,
        messageRendezVous: null,
      })
    )
  })
})
