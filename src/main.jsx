import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Application from './Application.jsx'
import { NavigationProvider } from './contextes/NavigationContext.jsx'
import './styles/global.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NavigationProvider>
      <Application />
    </NavigationProvider>
  </StrictMode>,
)
