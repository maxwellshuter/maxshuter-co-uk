import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import './App.css'
import App from './App.jsx'
import HeroSection from './HeroSection.jsx'
import LogoCloudSplit from './LogoCloudSplit.jsx'
import AboutMe from './AboutMe.jsx'
import Contact from './Contact.jsx'
import PageTwo from './PageTwo.jsx'

function HomePage() {
  return (
    <>
      <App />
      <LogoCloudSplit />
      <AboutMe />
      <Contact />
    </>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/page-two" element={<PageTwo />} />
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)