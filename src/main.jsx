import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles.css'
import App from './App.jsx'

const container = document.getElementById('root')

try {
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
} catch (error) {
  container.textContent = 'Startup error: ' + String(error)
  console.error(error)
}
