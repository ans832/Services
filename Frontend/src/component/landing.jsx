import React from 'react';
import myImage from "../assets/OIP.jpg";
import { useNavigate } from 'react-router-dom';
import Footer from './Footer';
import Navbar from './Navbar';

const LandingPage = () => {
  const navigate = useNavigate();
  const contac = () => {
    navigate('/Contact');
  };
  const service = () => {
    navigate('/services');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="mt-9 pt-24 bg-gradient-to-br from-blue-50 to-indigo-100 w-full">
        <div className="w-full px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-6">
              <h1 className="text-4xl md:text-6xl font-bold text-foreground leading-tight">
                Transform Your Living Space with <span className="text-primary">APNAGHAR</span>
              </h1>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Discover your ideal home with APNAGHAR — from modern apartments to cozy shared spaces. 
                We make renting simple, transparent, and hassle-free with flexible options for students, 
                families, and working professionals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <button
                  onClick={service}
                  className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-lg font-medium text-lg transition-colors shadow-lg hover:shadow-xl"
                >
                  View Our Properties
                </button>
                <button
                  onClick={contac}
                  className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 rounded-lg font-medium text-lg transition-colors"
                >
                  Chat With AI 
                </button>
              </div>
            </div>

            {/* Right Image */}
            <div className="relative">
              <div className="bg-white rounded-2xl shadow-xl p-4 transform rotate-1">
                <img
                  src={myImage}
                  alt="Beautiful modern apartment interior"
                  className="rounded-xl w-full h-auto"
                />
              </div>
              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-accent rounded-full opacity-20"></div>
              <div className="absolute -bottom-4 -left-4 w-16 h-16 bg-primary rounded-full opacity-20"></div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Why Choose APNAGHAR?
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              We go beyond just rentals — we offer comfort, convenience, and complete peace of mind. 
              From verified listings to on-call support, we make sure you find a place that truly feels like home.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {/* Feature 1 */}
            <div className="bg-card text-card-foreground p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-primary rounded"></div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Verified Properties</h3>
              <p className="text-muted-foreground">
                Each listing is personally verified for safety, comfort, and amenities — so you rent with complete confidence.
              </p>
            </div>

            {/* Feature 2 */}
            <div className="bg-card text-card-foreground p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <div className="w-6 h-6 bg-primary rounded-full"></div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Flexible Options</h3>
              <p className="text-muted-foreground">
                Choose from fully furnished, semi-furnished, or shared spaces — all with flexible rent terms and easy move-ins.
              </p>
            </div>

            {/* Feature 3 */}
            <div className="bg-card text-card-foreground p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow">
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center mb-4">
                <div
                  className="w-6 h-6 bg-primary"
                  style={{ clipPath: 'polygon(50% 0%, 0% 100%, 100% 100%)' }}
                ></div>
              </div>
              <h3 className="text-xl font-semibold mb-3">Trusted Support</h3>
              <p className="text-muted-foreground">
                Our team is available 24/7 to assist you — from booking to moving in, and beyond. We’re here to make your stay stress-free.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonial Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Our Tenants Say
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Testimonial 1 */}
            <div className="bg-background p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                  <span className="text-lg font-semibold text-primary">RK</span>
                </div>
                <div>
                  <h4 className="font-semibold">Riya Kapoor</h4>
                  <p className="text-sm text-muted-foreground">Tenant, Gurgaon</p>
                </div>
              </div>
              <p className="text-muted-foreground italic">
                "Finding my apartment through APNAGHAR was seamless. The listings were genuine, and I moved in within two days. Great service!"
              </p>
            </div>

            {/* Testimonial 2 */}
            <div className="bg-background p-6 rounded-xl shadow-sm">
              <div className="flex items-center mb-4">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mr-4">
                  <span className="text-lg font-semibold text-primary">AM</span>
                </div>
                <div>
                  <h4 className="font-semibold">Amit Mehta</h4>
                  <p className="text-sm text-muted-foreground">Software Engineer, Pune</p>
                </div>
              </div>
              <p className="text-muted-foreground italic">
                "APNAGHAR made renting stress-free. Everything was handled online, and the support team was super helpful. Highly recommend!"
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default LandingPage;
