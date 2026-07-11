// src/main.jsx
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import PricePage from "./pages/pricing/PricingPage.jsx" // Adjust path if needed
import './index.css'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        {/* The home path renders your Landing Page */}
        <Route path="/" element={<App />} />
        
        {/* The pricing path renders your Pricing Page */}
        <Route path="/pricing" element={<PricePage />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)