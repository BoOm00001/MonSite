import { liensNavigation, profil } from '../data/donneesSite.js'
import Icone from './Icone.jsx'

// Liens pro affichés dans le footer : GitHub et LinkedIn. Le CV est exclu car
// il est déjà accessible depuis la barre de sections.
const liensSociaux = liensNavigation.filter((lien) => lien.libelle !== 'CV')

function Footer() {
  return (
    <footer className="footer-site">
      <div className="footer-infos">
        <p>{profil.nom} - Portfolio personnel</p>
        <p>Développeur junior</p>
      </div>
      <div className="footer-liens">
        {liensSociaux.map((lien) => (
          <a className="footer-lien" href={lien.lien} key={lien.libelle}>
            <Icone nom={lien.icone} />
            {lien.libelle}
          </a>
        ))}
      </div>
    </footer>
  )
}

export default Footer
