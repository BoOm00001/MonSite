import { profil } from '../data/donneesSite.js'

function PiedPage() {
  return (
    <footer className="pied-page">
      <p>{profil.nom} - Portfolio personnel</p>
      <p>Développeur junior</p>
    </footer>
  )
}

export default PiedPage
