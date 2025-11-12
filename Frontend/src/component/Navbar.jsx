import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';



const Navbar = () => {

const [isMenuOpen, setIsMenuOpen] = useState(false);
 const navigate = useNavigate();
const toggleMenu = () => {
  setIsMenuOpen(!isMenuOpen);
 
  };

 
   const serv = () => {
    navigate('/services');
  }
   const rev = () => {
    navigate('/review');
  }
   const call = () => {
    navigate('/contact');
  }
   const abt = () => {
    navigate('/about');
  }
   const carr = () => {
    navigate('/career');
  }
  
  
  return (
    <div>
       <nav className="bg-blue-50 to-indigo-100 fixed top-0 left-0 right-0 w-full z-50">
      
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex justify-between items-center h-16">
                  
                  <div className="flex-shrink-0">
                    <a href='/'  className="text-4xl font-bold text-primary ">APNAGHAR</a>
                  </div>
    
                  <div className="hidden md:block">
                    <div className="ml-10 flex items-baseline space-x-8">
                      <a  onClick={abt} className="text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">
                        About Us
                      </a>
                      <a onClick={serv} className="text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">
                        Service
                      </a>
                      <a onClick={carr}  className="text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">
                        Career
                      </a>
                      <a  onClick={rev} className="text-foreground hover:text-primary px-3 py-2 rounded-md text-sm font-medium transition-colors">
                        Review
                      </a>
                      <a onClick={call} className="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-4 rounded-md text-sm font-medium transition-colors">
                        Schedule a Call
                      </a>
                    </div>
                  </div>
      
                   {/* Mobile menu button */}
                  <div className="md:hidden">
                    <button
                      onClick={toggleMenu}
                      className="inline-flex items-center justify-center p-2 rounded-md text-foreground hover:text-primary focus:outline-none focus:ring-2 focus:ring-inset focus:ring-primary"
                    >
                      <span className="sr-only">Open main menu</span>
                      {/* Hamburger icon */}
                      <div className="w-6 h-6 flex flex-col justify-center space-y-1">
                        <span className={`block h-0.5 w-6 bg-current transition-transform ${isMenuOpen ? 'rotate-45 translate-y-1.5' : ''}`}></span>
                        <span className={`block h-0.5 w-6 bg-current opacity-100 transition-opacity ${isMenuOpen ? 'opacity-0' : ''}`}></span>
                        <span className={`block h-0.5 w-6 bg-current transition-transform ${isMenuOpen ? '-rotate-45 -translate-y-1.5' : ''}`}></span>
                      </div>
                    </button>
                  </div>
                </div>
              </div>  {/* Mobile Menu */}
              {isMenuOpen && (
                <div className="md:hidden">
                  <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
                    <a  onClick={abt} className="text-foreground hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                      About Us
                    </a>
                    <a onClick={serv} className="text-foreground hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                      Service
                    </a>
                    <a onClick={carr} className="text-foreground hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                      Career
                    </a>
                    <a  onClick={rev} className="text-foreground hover:text-primary block px-3 py-2 rounded-md text-base font-medium">
                      Review
                    </a>
                    <a  onClick={call} className="bg-primary text-primary-foreground hover:bg-primary/90 block px-3 py-2 rounded-md text-base font-medium">
                      Schedule a Call
                    </a>
                  </div>
                </div>
              )}
            </nav> 
    </div>
  )
}

export default Navbar
