import React from 'react'

const Footer = () => {
  return (
     <footer className="bg-foreground text-primary-foreground py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-2xl font-bold mb-4">INVTURE</h3>
              <p className="text-muted-foreground">
                Empowering businesses with innovative solutions for sustainable growth.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Quick Links</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li><a href="/about" className="hover:text-primary-foreground transition-colors">About Us</a></li>
                <li><a href="/service" className="hover:text-primary-foreground transition-colors">Services</a></li>
                <li><a href="/career" className="hover:text-primary-foreground transition-colors">Careers</a></li>
              </ul>
            </div>
            
            <div> <h4 className="font-semibold mb-4">Contact</h4>
              <ul className="space-y-2 text-muted-foreground">
                <li>info@invture.com</li>
                <li>9557732206</li>
                <li> Sanjay Nagar Bareilly </li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">Follow Us</h4>
              <div className="flex space-x-4">
                <div className="w-8 h-8 bg-primary/20 rounded flex items-center justify-center">
                  <span className="text-xs font-semibold">F</span>
                </div>
                <div className="w-8 h-8 bg-primary/20 rounded flex items-center justify-center">
                  <span className="text-xs font-semibold">T</span>
                </div>
                <div className="w-8 h-8 bg-primary/20 rounded flex items-center justify-center">
                  <span className="text-xs font-semibold">L</span>
                </div>
              </div>
            </div>
          </div>
          <div className="border-t border-muted-foreground/20 mt-8 pt-8 text-center text-muted-foreground">
            <p>&copy; 2024 INVTURE. All rights reserved.</p>
          </div>
        </div>
      </footer>
  )
}

export default Footer;
