import React from "react";
import Navbar from "./Navbar";

const flights = [
  {
    title: "Domestic Flights",
    airline: "Air India, Indigo, SpiceJet",
    description:
      "Book affordable domestic flights across India with instant confirmation. Includes baggage allowance and flexible dates.",
    classType: "Economy / Business",
    price: "From ₹2,500",
    image:
      "https://images.unsplash.com/photo-1521791136064-7986c2920216?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "International Flights",
    airline: "Emirates, Qatar Airways, Air India",
    description:
      "Fly abroad with top airlines offering flexible dates, baggage options, and premium service.",
    classType: "Economy / Premium Economy / Business",
    price: "From ₹25,000",
    image:
      "https://images.unsplash.com/photo-1502920514313-52581002a659?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Private Charter",
    airline: "Private Jets & Charter Services",
    description:
      "Enjoy ultimate comfort and privacy with premium charter planes for business or luxury travel.",
    classType: "Private / VIP",
    price: "From ₹1,50,000",
    image:
      "https://images.unsplash.com/photo-1531169628936-73c3b8f69f8a?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Weekend Getaway Flights",
    airline: "IndiGo, GoAir, SpiceJet",
    description:
      "Short weekend trips with budget-friendly fares to popular destinations in India.",
    classType: "Economy",
    price: "From ₹1,800",
    image:
      "https://images.unsplash.com/photo-1549924231-f129b911e442?auto=format&fit=crop&w=800&q=80",
  },
];

const Flights = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Flight Options</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {flights.map((flight, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={flight.image}
                alt={flight.title}
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{flight.title}</h3>
                <p className="text-gray-700 mb-1"><strong>Airlines:</strong> {flight.airline}</p>
                <p className="text-gray-700 mb-1"><strong>Class:</strong> {flight.classType}</p>
                <p className="text-gray-700 mb-2"><strong>Price:</strong> {flight.price}</p>
                <p className="text-gray-600 mb-4">{flight.description}</p>
                <button className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary/90 transition-colors">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
};

export default Flights;
