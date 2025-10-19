import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import Eo from './pages/eo.tsx'
import Historia from './pages/historia.tsx'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/eo" element={<Eo />} />
        <Route path="/historia" element={<Historia />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>
)
