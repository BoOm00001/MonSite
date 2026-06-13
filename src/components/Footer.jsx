import { profil } from '../data/donneesSite.js'

function Footer() {
  return (
    <footer className="footer-site">
      <p>{profil.nom} - Portfolio personnel</p>
      <p>Développeur junior</p>
    </footer>
  )
}

export default Footer
