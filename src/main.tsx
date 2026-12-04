import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import './styles/global.css'
import App from './App.tsx'

const rootEl = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

if (rootEl.hasChildNodes() && !rootEl.innerHTML.startsWith('<!--APP_HTML-->')) {
  hydrateRoot(rootEl, app)
} else {
  createRoot(rootEl).render(app)
}
