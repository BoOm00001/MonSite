import { useState } from 'react'
import Navbar from './components/Header.jsx'
import Sidebar from './components/Sidebar.jsx'
import PageAccueil from './pages/PageAccueil.jsx'

function App() {
  const [theme, setTheme] = useState('dark')

  const toggleTheme = () => {
    setTheme((currentTheme) => (currentTheme === 'dark' ? 'light' : 'dark'))
  }

  return (
    <div className="app-shell" data-theme={theme}>
      <Navbar onToggleTheme={toggleTheme} theme={theme} />
      <Sidebar />
      <div className="page-content">
        <main>
          <PageAccueil />
        </main>
      </div>
    </div>
  )
}

export default App
