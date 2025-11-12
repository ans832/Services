

import React from 'react';
import Footer from './Footer';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';
const Review = () => {
  const navigate = useNavigate();
    const serv = () => {
    navigate('/services');
  }
  const call = () => {
    navigate('/contact');
  }
  const testimonials = [
    {
      name: 'Alice Johnson',
      role: 'CEO, TechStart Inc.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80',
      quote: 'INVTURE transformed our outdated web app into a scalable platform. Their team delivered on time and exceeded expectations—highly recommend for web development!',
      rating: 5,
      service: 'Web App Development',
    },
    {
      name: 'Bob Ramirez',
      role: 'Data Analyst, DataFlow Corp.',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80',
      quote: 'The data cleaning and analytics services from INVTURE saved us months of manual work. Their expertise turned messy data into valuable insights.',
      rating: 5,
      service: 'Data Cleaning & Analytics',
    },
    {
      name: 'Carol Lee',
      role: 'CTO, EmbedTech Solutions',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80',
      quote: 'Outstanding embedded systems development. INVTURE handled our IoT project with precision, ensuring reliability and innovation.',
      rating: 4.8,
      service: 'Embedded Systems',
    },
    {
      name: 'David Kim',
      role: 'Security Director, SecureNet Ltd.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80',
      quote: 'INVTURE\'s cyber security audit identified vulnerabilities we missed. Their solutions strengthened our defenses—professional and thorough.',
      rating: 5,
      service: 'Cyber Security',
    },
    {
      name: 'Eva Patel',
      role: 'AI Lead, InnovateAI',
      avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80',
      quote: 'Custom AI/ML models from INVTURE revolutionized our predictive analytics. Responsive team and impressive results!',
      rating: 4.9,
      service: 'AI/ML Solutions',
    },
    {
      name: 'Frank Wilson',
      role: 'Cloud Architect, CloudPeak Enterprises',
      avatar: 'https://images.unsplash.com/photo-1552053831-71594a27632d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=100&q=80',
      quote: 'Seamless cloud migration with INVTURE. They optimized our AWS setup for cost and performance—true partners in digital transformation.',
      rating: 5,
      service: 'Cloud Services',
    },
  ];

  const stats = [
    { label: 'Overall Rating', value: '4.95 / 5', icon: '⭐' },
    { label: 'Total Reviews', value: '250+', icon: '📝' },
    { label: 'Satisfaction Rate', value: '98%', icon: '👍' },
    { label: 'Repeat Clients', value: '85%', icon: '🔄' },
  ];

  const renderStars = (rating) => {
    const fullStars = Math.floor(rating);
    const hasHalf = rating % 1 !== 0;
    const stars = [];
    for (let i = 0; i < fullStars; i++) {
      stars.push('⭐');
    }
    if (hasHalf) stars.push('⭐'); // Simplified; use half-star icon for precision
    while (stars.length < 5) {
      stars.push('☆');
    }
    return stars.slice(0, 5).join('');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Navbar - Reuse from Previous Pages (Simplified) */}
       <Navbar/>
      {/* Hero Section */}
      <section className="pt-24 bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Client <span className="text-primary">Reviews</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Hear from our satisfied clients about how INVTURE's IT services have driven their success. 
            From web apps to cyber security, we're proud of the impact we've made.
          </p>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8 text-center">
            {stats.map((stat, index) => (
              <div key={index} className="space-y-2">
                <div className="w-16 h-16 bg-primary text-primary-foreground rounded-full flex items-center justify-center mx-auto">
                  <span className="text-2xl">{stat.icon}</span>
                </div>
                <h3 className="text-3xl font-bold text-foreground">{stat.value}</h3>
                <p className="text-muted-foreground text-sm">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              What Our Clients Say
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Real stories from businesses we've helped with innovative IT solutions.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className="bg-card text-card-foreground p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-border"
              >
                <div className="flex items-start space-x-4 mb-4">
                  <img
                    src={testimonial.avatar}
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover flex-shrink-0"
                  />
                  <div className="flex-1">
                    <h3 className="font-semibold text-foreground">{testimonial.name}</h3>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
                <p className="text-muted-foreground italic mb-4 leading-relaxed">
                  "{testimonial.quote}"
                </p>
                <div className="flex items-center justify-between">
                  <div className="flex space-x-1 text-primary">
                    <span className="text-sm text-muted-foreground">for {testimonial.service}</span>
                  </div>
                  <div className="flex space-x-0.5 text-yellow-400">
                    {renderStars(testimonial.rating)}
                  </div>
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
            Join Our Satisfied Clients
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Experience the INVTURE difference. Let's discuss how we can support your IT needs.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a onClick={serv} className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-lg font-medium text-lg transition-colors shadow-lg">
              Explore Services
            </a>
            <a onClick={call} className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 rounded-lg font-medium text-lg transition-colors">
              Share Your Story
            </a>
          </div>
        </div>
      </section>

      <Footer/>
    </div>
  );
};

export default Review;