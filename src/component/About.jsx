import React from 'react';
import Footer from './Footer';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';

const About = () => {
   const navigate = useNavigate();
   const serv = () => {
    navigate('/services');
  }
  const call = () => {
    navigate('/contact');
  }



  const teamMembers = [
    {
      name: 'Ansh Gupta',
      role: 'CO-Founder',
      bio: 'With over 15 years in IT leadership, John drives INVTURE\'s vision for innovative tech solutions.',
    },
    {
      name: 'Ravi gupta ',
      role: 'Founder',
      bio: 'Jane leads our engineering teams, specializing in AI, cloud, and cyber security innovations.',
    },
    {
      name: ' mohd Ajeem ',
      role: 'Head of Services',
      bio: 'Mike oversees client projects, ensuring seamless delivery of web apps and data solutions.',
    },
    {
      name: 'Rajan verma',
      role: 'Senior Developer',
      bio: 'Sarah excels in embedded systems and IoT, bringing hardware-software integration expertise.',
    },
  ];

  const stats = [
    { label: 'Years in Business', value: '1+', icon: '📅' },
    { label: 'Happy Clients', value: '5+', icon: '👥' },
    { label: 'Projects Completed', value: '1,2+', icon: '🚀' },
    { label: 'Expert Team Members', value: '15+', icon: '👨‍💻' },
  ];

  return (
   
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar - Reuse from Previous Pages (Simplified) */}
     <Navbar/>

      {/* Hero Section */}
      <section className="pt-24 bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            About <span className="text-primary">INVTURE</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We are a leading IT services company dedicated to empowering businesses with innovative technology solutions. 
            From web development and cyber security to AI and cloud services, our expert team transforms ideas into reality.
          </p>
        </div>
      </section>

      {/* Company Story Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Story
            </h2>
            <p className="text-lg text-muted-foreground max-w-4xl mx-auto">
              Founded in 2014, INVTURE started as a small team of passionate IT professionals aiming to bridge the gap between 
              complex technology and business needs. Today, we are a trusted partner for global clients, delivering end-to-end 
              IT services that drive digital transformation. Our journey is fueled by innovation, integrity, and a commitment 
              to excellence in every project.
            </p>
          </div>

          {/* Timeline (Simple Visual) */}
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-1/2 w-1 bg-primary h-full hidden md:block"></div>
            <div className="space-y-12 md:space-y-16">
              <div className="flex flex-col md:flex-row items-center md:space-x-8">
                <div className="md:w-1/2 md:order-2">
                  <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                    <h3 className="text-xl font-semibold text-foreground mb-2">2014: Inception</h3>
                    <p className="text-muted-foreground">
                      Started with a focus on web app development and data solutions for startups.
                    </p>
                  </div>
                </div>
                <div className="md:w-1/2 md:order-1 mb-8 md:mb-0">
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto md:ml-auto text-2xl">
                    📅
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row-reverse items-center md:space-x-8">
                <div className="md:w-1/2">
                  <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                    <h3 className="text-xl font-semibold text-foreground mb-2">2018: Expansion</h3>
                    <p className="text-muted-foreground">
                      Expanded into cyber security and embedded systems, serving enterprise clients worldwide.
                    </p>
                  </div>
                </div>
                <div className="md:w-1/2 mb-8 md:mb-0">
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto md:mr-auto text-2xl">
                    🚀
                  </div>
                </div>
              </div>

              <div className="flex flex-col md:flex-row items-center md:space-x-8">
                <div className="md:w-1/2 md:order-2">
                  <div className="bg-card rounded-xl p-6 shadow-sm border border-border">
                    <h3 className="text-xl font-semibold text-foreground mb-2">2024: Innovation Leader</h3>
                    <p className="text-muted-foreground">
                      Now specializing in AI/ML and cloud services, with a team of 50+ experts driving future-ready solutions.
                    </p>
                  </div>
                </div>
                <div className="md:w-1/2 md:order-1 mb-8 md:mb-0">
                  <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto md:ml-auto text-2xl">
                    🌟
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-muted">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Our Mission & Vision
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Guided by core values of innovation, reliability, and client success.
            </p>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            <div className="bg-card text-card-foreground p-8 rounded-xl shadow-sm border border-border">
              <div className="w-12 h-12 bg-primary text-primary-foreground rounded-lg flex items-center justify-center mb-4 mx-auto">
                <span className="text-2xl">🎯</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center">Mission</h3>
              <p className="text-muted-foreground text-center leading-relaxed">
                To deliver cutting-edge IT services that empower businesses to thrive in the digital world, 
                providing scalable solutions in web development, data analytics, cyber security, and beyond.
              </p>
            </div>
            <div className="bg-card text-card-foreground p-8 rounded-xl shadow-sm border border-border">
              <div className="w-12 h-12 bg-accent text-accent-foreground rounded-lg flex items-center justify-center mb-4 mx-auto">
                <span className="text-2xl">🔮</span>
              </div>
              <h3 className="text-2xl font-semibold mb-4 text-center">Vision</h3>
              <p className="text-muted-foreground text-center leading-relaxed">
                To be the global leader in IT innovation, fostering a future where technology seamlessly 
                enhances every aspect of business and society through AI, cloud, and secure systems.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Meet Our Team
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              A diverse group of IT experts passionate about solving complex challenges with creative solutions.
            </p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {teamMembers.map((member, index) => (
              <div key={index} className="bg-card rounded-xl p-6 shadow-sm border border-border text-center">
                {/* <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4 object-cover"
                /> */}
                <h3 className="text-xl font-semibold text-foreground mb-2">{member.name}</h3>
                <p className="text-primary font-medium mb-4">{member.role}</p>
                <p className="text-muted-foreground text-sm leading-relaxed">{member.bio}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-20 bg-primary text-primary-foreground">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="w-16 h-16 bg-primary-foreground/10 rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl">{stat.icon}</span>
                </div>
                <h3 className="text-3xl font-bold">{stat.value}</h3>
                <p className="text-primary-foreground/80 text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Ready to Partner with Us?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Join hundreds of satisfied clients who have transformed their businesses with INVTURE's IT expertise.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a onClick={serv} className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-lg font-medium text-lg transition-colors shadow-lg">
              Explore Services
            </a>
            <a onClick={call} className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 rounded-lg font-medium text-lg transition-colors">
              Get in Touch
            </a>
          </div>
        </div>
      </section>

     <Footer/>
    </div>
  );
};

export default About;