import React from 'react';
import Footer from './Footer';
import Navbar from './Navbar';
import Contact from './Contacts';
import {useNavigate} from 'react-router-dom'



const Services = () => {
const navigate = useNavigate();
 const contac = () => {
    navigate('/Contact');
  }

  
  const services = [
    {
      title: 'Web App Development',
      description: 'Build scalable, modern web applications with cutting-edge technologies like React, Node.js, and cloud integration. From e-commerce platforms to custom dashboards, we deliver responsive and secure solutions.',
      icon: '🌐', // Placeholder; replace with <FaCode className="text-4xl text-primary" />
      color: 'bg-blue-500',
    },
    {
      title: 'Data Cleaning & Analytics',
      description: 'Transform raw data into actionable insights. Our experts handle data cleaning, ETL processes, and advanced analytics to optimize your business decisions and improve efficiency.',
      icon: '📊',
      color: 'bg-green-500',
    },
    {
      title: 'Embedded Systems',
      description: 'Design and develop reliable embedded systems for IoT devices, hardware integration, and real-time applications. We specialize in firmware, sensors, and low-power solutions.',
      icon: '🔌',
      color: 'bg-purple-500',
    },
    {
      title: 'Cyber Security',
      description: 'Protect your business with comprehensive security solutions including penetration testing, threat detection, compliance audits, and secure infrastructure setup.',
      icon: '🛡️',
      color: 'bg-red-500',
    },
    {
      title: 'AI/ML Solutions',
      description: 'Harness artificial intelligence and machine learning for predictive analytics, automation, and intelligent systems. We build custom models tailored to your industry needs.',
      icon: '🤖',
      color: 'bg-indigo-500',
    },
    {
      title: 'Cloud Services',
      description: 'Migrate, optimize, and manage your cloud infrastructure on AWS, Azure, or Google Cloud. Ensure scalability, security, and cost-efficiency for your digital transformation.',
      icon: '☁️',
      color: 'bg-teal-500',
    },
    
    {
      title: 'Advertisement',
      description: 'Migrate, optimize, and manage your cloud infrastructure on AWS, Azure, or Google Cloud. Ensure scalability, security, and cost-efficiency for your digital transformation.',
      icon: '☁️',
      color: 'bg-teal-500',
    }
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar/>
      <section className="pt-24 bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Our <span className="text-primary">Services</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            At INVTURE, we provide innovative technology solutions tailored to your business needs. 
            From web development to cyber security, our expert team delivers high-quality, scalable services 
            that drive growth and efficiency in the digital era.
          </p>
          <div className="mt-8">
            <button onClick={contac} className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-lg font-medium text-lg transition-colors shadow-lg hover:shadow-xl">
              Get Started Today
            </button>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Comprehensive Solutions for Your Business
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Explore our range of services designed to empower your organization with cutting-edge technology.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-card text-card-foreground p-8 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-border"
              >
                <div className={`w-16 h-16 ${service.color} rounded-lg flex items-center justify-center mb-6 mx-auto`}>
                  <span className="text-3xl">{service.icon}</span>
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-center text-foreground">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-center leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="text-center">
                  <button onClick={contac} className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6 py-2 rounded-lg font-medium transition-colors">
                    Contact US
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Transform Your Business?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Contact us for a free consultation and discover how our services can accelerate your success.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button onClick={contac} className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-lg font-medium text-lg transition-colors shadow-lg">
              Schedule a Call
            </button>
            <button className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 rounded-lg font-medium text-lg transition-colors">
              View Case Studies
            </button>
          </div>
        </div>
      </section>
      <Footer/>

    
    </div>
  );
};

export default Services;