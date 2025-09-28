import React from 'react'

import './App.css'
import LandingPage from './component/landing'
import Services from './component/Services'
import Contact from './component/Contacts'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import About from './component/About'
import Review from './component/Review' 

function App() {
  

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/services" element={<Services />} />
         <Route path="/contact" element={<Contact />} />
         <Route path="/about" element={<About />} />
        <Route path="/review" element={<Review />} />
        
      </Routes>
       
      
    
    
    </BrowserRouter>
 
  )
}

export default App
