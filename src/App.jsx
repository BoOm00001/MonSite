import { useState } from 'react'
import Navbar from './components/Navbar.jsx'
import Sidebar from './components/Sidebar.jsx'
import Hero from './components/Hero.jsx'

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
          <Hero />
        </main>
      </div>
    </div>
  )
}

export default App
