import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { initVisualAccent } from '@/lib/visual-theme'
import App from './App'

initVisualAccent()

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
