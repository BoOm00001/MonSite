import { sideNavItems } from '../data/siteData.js'
import Icon from './Icon.jsx'

function Sidebar() {
  return (
    <aside className="side-rail" aria-label="Navigation principale du site">
      <div className="side-rail-line" aria-hidden="true" />
      <nav className="side-nav">
        {sideNavItems.map((item) => (
          <a className="side-nav-link" href={item.href} key={item.label}>
            <Icon name={item.icon} />
            {item.label}
          </a>
        ))}
      </nav>
    </aside>
  )
}

export default Sidebar
