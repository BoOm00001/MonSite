import Icone from './Icone.jsx'

function CarteCompetence({ icone, titre, description, classeSupplementaire = '' }) {
  return (
    <div className={`carte-competence ${classeSupplementaire}`}>
      <Icone nom={icone} />
      <div className="carte-competence-texte">
        <strong>{titre}</strong>
        <span>{description}</span>
      </div>
    </div>
  )
}

export default CarteCompetence
