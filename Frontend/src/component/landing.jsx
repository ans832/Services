import React from 'react';
import myImage from "../assets/image.png";
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';
const LandingPage = () => {
  const navigate = useNavigate();
  const contac = () => {
    navigate('/Contact');
  }
  const service = () => {
      navigate('/services');
    }
 
 
return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar/>
      
  
    <section className="mt-9 pt-24 bg-gradient-to-br from-blue-50 to-indigo-100 w-full">
  <div className="w-full px-4 sm:px-6 lg:px-8 py-20">
    <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                Transform Your Business with <span className="text-primary">INVTURE</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                We deliver innovative solutions that drive growth and efficiency. Our team of experts is dedicated to 
                helping businesses thrive in the digital age with cutting-edge technology and personalized service.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button onClick={service} className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-lg font-medium text-lg transition-colors shadow-lg hover:shadow-xl">
                  View Our Services
                </button>
                <button onClick={contac} className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 rounded-lg font-medium text-lg transition-colors">
                  Book a Call with Us
                </button>
              </div>
            </div>   {/* Right Image */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl p-4 transform rotate-1">
               <img 
  src={myImage} 
  alt="INVTURE team collaborating in modern office environment with digital technology"
  className="rounded-xl w-full h-auto"
/>

              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent rounded-full opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>  {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose INVTURE?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We combine expertise with innovation to deliver solutions that make a real difference 
              to your business performance and growth.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">

               {/* Feature 1 */}
            <div className="bg-card text-card-foreground p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-primary rounded"></div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Expert Solutions</h3>
              <p className="text-muted-foreground">
                Tailored services designed to meet your specific business needs with precision and expertise.
              </p>
            </div>
            {/* Feature 2 */}
            <div className="bg-card text-card-foreground p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-primary rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Innovation Focus</h3>
              <p className="text-muted-foreground">
                Stay ahead with cutting-edge technology and innovative approaches to business challenges.
              </p>
            </div> {/* Feature 3 */}
            <div className="bg-card text-card-foreground p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-primary" style={{clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)'}}></div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Proven Results</h3>
              <p className="text-muted-foreground">
                Track record of delivering measurable results and driving business growth for our clients.
              </p>
            </div>
          </div>
        </div>
      </section>  {/* Testimonial Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Our Clients Say
            </h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Testimonial 1 */}
            <div className="bg-background p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                  <span className="text-lg font-semibold text-primary">JS</span>
                </div>
                <div>
                  <h4 className="font-semibold">John Smith</h4>
                  <p className="text-sm text-muted-foreground">CEO, TechCorp</p>
                </div>
              </div> <p className="text-muted-foreground italic">
                "INVTURE transformed our digital infrastructure. Their expertise and dedication 
                helped us achieve 40% growth in just one year."
              </p>
            </div>
            {/* Testimonial 2 */}
            <div className="bg-background p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                  <span className="text-lg font-semibold text-primary">SW</span>
                </div>
                <div>
                  <h4 className="font-semibold">Sarah Wilson</h4>
                  <p className="text-sm text-muted-foreground">Director, InnovateCo</p>
                </div>
              </div>
              <p className="text-muted-foreground italic">
                "The team at INVTURE understood our vision perfectly. Their innovative solutions 
                have been game-changing for our business operations."
              </p>
            </div>
          </div>
        </div>
      </section> {/* Footer */}
      <Footer/>
    </div>
  );
};
export default LandingPage;


                
