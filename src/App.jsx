import React from 'react'

import './App.css'
import LandingPage from './component/landing'
import Services from './component/Services'
import Contact from './component/Contacts'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import About from './component/About'
import Review from './component/Review' 
import Career from './component/Career'
import ScrollToTop from './component/ScrollToTop'

function App() {
  

  return (
    <BrowserRouter>
      <ScrollToTop /> 
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/services" element={<Services />} />
         <Route path="/contact" element={<Contact />} />
         <Route path="/about" element={<About />} />
        <Route path="/review" element={<Review />} />
        <Route path="/career" element={<Career />} />
        
      </Routes>
       
      
    
    
    </BrowserRouter>
 
  )
}

export default App
