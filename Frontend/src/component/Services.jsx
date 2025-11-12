import React from 'react';
import Footer from './Footer';
import Navbar from './Navbar';
import { useNavigate } from 'react-router-dom';

const Services = () => {
  const navigate = useNavigate();

  // Button navigation handlers
  const handleNavigate = (path) => {
    navigate(path);
  };

  const services = [
    {
      title: 'Hotel Booking',
      description:
        'Book top-rated hotels with instant confirmation. Enjoy comfortable stays, premium amenities, and the best locations for your trips.',
      image:
        'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80',
      color: 'bg-blue-500',
      path: '/hotels',
      buttonText: 'Book Hotel',
    },
    {
      title: 'Travel Packages',
      description:
        'Explore curated domestic and international travel packages that include stays, meals, sightseeing, and guided tours at unbeatable prices.',
      image:
        'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=800&q=80',
      color: 'bg-green-500',
      path: '/packages',
      buttonText: 'View Packages',
    },
    {
      title: 'Car Rentals',
      description:
        'Rent reliable and well-maintained cars for city travel or long road trips. Choose from budget hatchbacks to luxury SUVs with driver options.',
      image:
        'https://images.unsplash.com/photo-1511391403892-38193a37dbe7?auto=format&fit=crop&w=800&q=80',
      color: 'bg-yellow-500',
      path: '/cars',
      buttonText: 'Rent a Car',
    },
    {
      title: 'Travel Guide Book',
      description:
        'Access detailed destination guides, travel tips, and local recommendations to help you plan your journey like a pro.',
      image:
        'https://images.unsplash.com/photo-1502920917128-1aa500764b43?auto=format&fit=crop&w=800&q=80',
      color: 'bg-purple-500',
      path: '/guides',
      buttonText: 'Read Guide',
    },
    {
      title: 'Room Booking',
      description:
        'Find cozy single rooms, family suites, or dorm-style accommodations that fit every budget and preference.',
      image:
        'https://images.unsplash.com/photo-1582719478170-2f36c9e6d12d?auto=format&fit=crop&w=800&q=80',
      color: 'bg-red-500',
      path: '/rooms',
      buttonText: 'Book Room',
    },
    {
      title: 'Flight Booking',
      description:
        'Book domestic and international flights with exclusive deals. Compare prices and choose your preferred airlines easily.',
      image:
        'https://images.unsplash.com/photo-1504196606672-aef5c9cefc92?auto=format&fit=crop&w=800&q=80',
      color: 'bg-indigo-500',
      path: '/flights',
      buttonText: 'Book Flight',
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 bg-gradient-to-br from-blue-50 to-indigo-100 py-20">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Plan Your <span className="text-primary">Perfect Trip</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Discover hotels, flights, car rentals, and travel packages — all in one place.
            At <strong>StayNest</strong>, we make your journey seamless and stress-free.
          </p>
        </div>
      </section>

      {/* Services Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Our Travel & Stay Services
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Choose from a range of curated services tailored for comfort, adventure, and convenience.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="bg-card text-card-foreground p-8 rounded-xl shadow-sm hover:shadow-lg transition-all border border-border"
              >
                <div className="w-full h-48 mb-6 rounded-lg overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <h3 className="text-2xl font-semibold mb-4 text-center">
                  {service.title}
                </h3>
                <p className="text-muted-foreground text-center leading-relaxed mb-6">
                  {service.description}
                </p>
                <div className="text-center">
                  <button
                    onClick={() => handleNavigate(service.path)}
                    className={`${service.color} text-white px-6 py-2 rounded-lg font-medium hover:opacity-90 transition`}
                  >
                    {service.buttonText}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-muted">
        <div className="max-w-4xl mx-auto text-center px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Start Your Journey?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Contact us today to plan your trip, book your stay, or find the best travel deals.
          </p>
          <button
            onClick={() => navigate('/Contact')}
            className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-lg font-medium text-lg transition-colors shadow-lg"
          >
            Contact Us
          </button>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Services;
