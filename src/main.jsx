import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "@fontsource-variable/dm-sans"
import "@fontsource/anton/latin-400.css"
import "@fontsource/ibm-plex-mono/latin-500.css"
import './index.css'
import App from './App.jsx'
import { Analytics } from '@vercel/analytics/react'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
    <Analytics />
  </StrictMode>,
)
