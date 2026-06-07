import { profile } from '../data/siteData.js'

function Footer() {
  return (
    <footer className="site-footer">
      <p>{profile.name} - Portfolio personnel</p>
      <p>Développeur junior</p>
    </footer>
  )
}

export default Footer
