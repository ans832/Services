import React, { useState } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    address: '',
    phone: '',
    query: '',
  });
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'Name is required';
    if (!formData.phone.trim()) newErrors.phone = 'Phone number is required';
    if (!formData.query.trim()) newErrors.query = 'Query is required';
    return newErrors;
  };

  // const handleSubmit = (e) => {
  //   e.preventDefault();
  //   const newErrors = validateForm();
  //   if (Object.keys(newErrors).length > 0) {
  //     setErrors(newErrors);
  //     return;
  //   }

  //   setIsSubmitting(true);
  //   // Simulate API call (replace with real submission, e.g., fetch or EmailJS)
  //   console.log('Form submitted:', formData);
  //   setTimeout(() => {
  //     alert('Thank you! Your message has been sent. We\'ll get back to you soon.');
  //     setFormData({ name: '', address: '', phone: '', query: '' });
  //     setIsSubmitting(false);
  //   }, 1500);
  // };

  const handleSubmit = async (e) => {
  e.preventDefault();
  const newErrors = validateForm();
  if (Object.keys(newErrors).length > 0) {
    setErrors(newErrors);
    return;
  }

  setIsSubmitting(true);

  try {
    const response = await fetch("http://localhost:5000/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    });

    const data = await response.json();

    if (data.success) {
    
      setFormData({ name: "", address: "", phone: "", query: "" });
    } else {
      alert("Something went wrong: " + data.message);
    }
  } catch (error) {
    console.error("Error submitting form:", error);
    alert("Failed to send message. Try again later.");
  }

  setIsSubmitting(false);
};


  const contactInfo = [
    {
      icon: '📍',
      label: 'Address',
      value: 'Mahajan hospital gali sanjay nagar bareilly u.p.',
      href: 'https://maps.google.com/?q=123+Tech+Street,+Innovation+City',
    },
    {
      icon: '📧',
      label: 'Email',
      value: 'helloinvture.com',
      href: 'mailto:hello@invture.com',
    },
    {
      icon: '📞',
      label: 'Phone',
      value: '+91 9557732206',
      href: '9557732206',
    },
  ];

  const socialLinks = [
    { icon: '💼', label: 'LinkedIn', href: 'https://linkedin.com/company/invture', color: 'bg-blue-600' },
    { icon: '✉️', label: 'Gmail', href: 'mailto:hello@invture.com', color: 'bg-red-500' },
    { icon: '🐦', label: 'Twitter', href: 'https://twitter.com/invture', color: 'bg-blue-400' },
    { icon: '📘', label: 'Facebook', href: 'https://facebook.com/invture', color: 'bg-blue-800' },
    { icon: '📷', label: 'Instagram', href: 'https://instagram.com/invture', color: 'bg-pink-500' },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
     <Navbar/>

      {/* Hero Section */}
      <section className="pt-24 bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Get In <span className="text-primary">Touch</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            We'd love to hear from you. Send us a message and we'll respond as soon as possible. 
            Whether you have a question or just want to say hello, our team is here to help.
          </p>
        </div>
      </section>

      {/* Contact Info & Form Section */}
      <section className="py-20 bg-background">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-start">
            {/* Contact Info */}
            <div className="space-y-8">
              <h2 className="text-3xl font-bold text-foreground mb-8">Contact Information</h2>
              
              {/* Address, Email, Phone */}
              <div className="space-y-6">
                {contactInfo.map((info, index) => (
                  <div key={index} className="flex items-start space-x-4">
                    <div className="w-10 h-10 bg-primary text-primary-foreground rounded-lg flex items-center justify-center flex-shrink-0 mt-1">
                      <span className="text-xl">{info.icon}</span>
                    </div>
                    <div>
                      <h3 className="font-semibold text-foreground">{info.label}</h3>
                      <a
                        href={info.href}
                        className="text-primary hover:text-primary/80 transition-colors block mt-1"
                      >
                        {info.value}
                      </a>
                    </div>
                  </div>
                ))}
              </div>

              {/* Social Links */}
              <div>
                <h3 className="font-semibold text-foreground mb-4">Follow Us</h3>
                <div className="flex space-x-4">
                  {socialLinks.map((link, index) => (
                    <a
                      key={index}
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`w-12 h-12 ${link.color} hover:opacity-80 transition-opacity rounded-lg flex items-center justify-center text-white`}
                      aria-label={link.label}
                    >
                      <span className="text-xl">{link.icon}</span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="bg-card rounded-xl p-8 shadow-sm border border-border">
              <h2 className="text-3xl font-bold text-foreground mb-6">Send Us a Message</h2>
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-foreground mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
                      errors.name ? 'border-destructive' : ''
                    }`}
                    placeholder="Enter your full name"
                    required
                  />
                  {errors.name && <p className="text-destructive text-sm mt-1">{errors.name}</p>}
                </div>

                <div>
                  <label htmlFor="address" className="block text-sm font-medium text-foreground mb-2">
                    Address
                  </label>
                  <input
                    type="text"
                    id="address"
                    name="address"
                    value={formData.address}
                    onChange={handleChange}
                    className="w-full px-4 py-3 border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors"
                    placeholder="Enter your address (optional)"
                  />
                </div>

                <div>
                  <label htmlFor="phone" className="block text-sm font-medium text-foreground mb-2">
                    Phone Number *
                  </label>
                  <input
                    type="tel"
                    id="phone"
                    name="phone"
                    value={formData.phone}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors ${
                      errors.phone ? 'border-destructive' : ''
                    }`}
                    placeholder="Enter your phone number"
                    required
                  />
                  {errors.phone && <p className="text-destructive text-sm mt-1">{errors.phone}</p>}
                </div>

                <div>
                  <label htmlFor="query" className="block text-sm font-medium text-foreground mb-2">
                    Your Query *
                  </label>
                  <textarea
                    id="query"
                    name="query"
                    rows={5}
                    value={formData.query}
                    onChange={handleChange}
                    className={`w-full px-4 py-3 border border-input rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent transition-colors resize-none ${
                      errors.query ? 'border-destructive' : ''
                    }`}
                    placeholder="Tell us about your query or project..."
                    required
                  />
                  {errors.query && <p className="text-destructive text-sm mt-1">{errors.query}</p>}
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 px-6 py-3 rounded-lg font-medium text-lg transition-colors shadow-lg hover:shadow-xl flex items-center justify-center space-x-2"
                >
                  {isSubmitting ? (
                    <>
                      <span className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></span>
                      <span>Sending...</span>
                    </>
                  ) : (
                    'Send Message'
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
      <Footer/>

    </div>
  );
};

export default Contact;