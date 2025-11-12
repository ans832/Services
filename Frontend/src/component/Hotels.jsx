import React from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

const Hotels = () => {
  const hotels = [
    {
      name: "The Grand Palace Hotel",
      location: "New Delhi, India",
      price: "₹4,999 / night",
      image: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Ocean View Resort",
      location: "Goa, India",
      price: "₹3,500 / night",
      image: "https://images.unsplash.com/photo-1600585154515-580e3d10a7a5?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Himalayan Retreat",
      location: "Manali, Himachal Pradesh",
      price: "₹2,999 / night",
      image: "https://images.unsplash.com/photo-1582719478170-2f36c9e6d12d?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "City Comfort Inn",
      location: "Mumbai, India",
      price: "₹2,299 / night",
      image: "https://images.unsplash.com/photo-1554995207-c18c203602cb?auto=format&fit=crop&w=800&q=80"
    },
    {
      name: "Hilltop Luxury Suites",
      location: "Ooty, Tamil Nadu",
      price: "₹5,200 / night",
      image: "https://images.unsplash.com/photo-1560347876-aeef00ee58a1?auto=format&fit=crop&w=800&q=80"
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      <section className="pt-24 bg-gradient-to-br from-blue-50 to-indigo-100 py-20 text-center">
        <h1 className="text-4xl md:text-6xl font-bold mb-4">Hotel Bookings</h1>
        <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
          Find your perfect stay with premium comfort, amazing views, and great deals.
        </p>
      </section>

      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 grid md:grid-cols-3 gap-8">
          {hotels.map((hotel, i) => (
            <div key={i} className="bg-white shadow-lg rounded-xl overflow-hidden hover:shadow-xl transition">
              <img src={hotel.image} alt={hotel.name} className="w-full h-56 object-cover" />
              <div className="p-6 text-center">
                <h3 className="text-2xl font-semibold mb-2">{hotel.name}</h3>
                <p className="text-gray-600 mb-2">{hotel.location}</p>
                <p className="text-lg font-medium text-blue-600 mb-4">{hotel.price}</p>
                <button
                  onClick={() => window.location.href = 'tel:+911234567890'}
                  className="bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition"
                >
                  Connect Us
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Hotels;
