import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import AppMenu from './AppMenu.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <AppMenu />
  </StrictMode>,
)
