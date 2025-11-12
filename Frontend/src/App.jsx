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
import Hotels from './component/Hotels'
import Packages from './component/Packages'
import Cars from './component/Cars'
import Guides from './component/Guides'
import Rooms from './component/Rooms'
import Flights from './component/Flights'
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

        <Route path="/hotels" element={<Hotels />} />
        <Route path="/packages" element={<Packages />} />
        <Route path="/cars" element={<Cars />} />
        <Route path="/guides" element={<Guides />} />
        <Route path="/rooms" element={<Rooms />} />
        <Route path="/flights" element={<Flights />} />
        
      </Routes>
       
      
    
    
    </BrowserRouter>
 
  )
}

export default App
