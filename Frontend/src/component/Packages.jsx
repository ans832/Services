import React from "react";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { useNavigate } from "react-router-dom";

const Packages = () => {
  const navigate = useNavigate();
  const contact = () => {
    navigate("/Contact");
  };

  const packages = [
    {
      title: "Delhi to Manali Adventure Escape",
      description:
        "A 5-day Himalayan getaway from Delhi to Manali — perfect for nature lovers and adventure seekers. Experience snow-capped peaks, Solang Valley activities, and cozy mountain stays.",
      image:
        "https://images.unsplash.com/photo-1605281421545-7c184c1d90c3?auto=format&fit=crop&w=800&q=80",
      duration: "5 Days / 4 Nights",
      cost: "₹12,999 per person",
      includes: [
        "Delhi–Manali Volvo Bus (Round Trip)",
        "4 Nights Hotel Stay (3-star)",
        "Breakfast & Dinner",
        "Local Sightseeing (Solang, Rohtang, Mall Road)",
        "Adventure Activities (Optional)",
      ],
    },
    {
      title: "Goa Beach Paradise",
      description:
        "Relax on Goa’s sun-kissed beaches, enjoy vibrant nightlife, beach shacks, water sports, and Portuguese heritage tours.",
      image:
        "https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=800&q=80",
      duration: "4 Days / 3 Nights",
      cost: "₹10,499 per person",
      includes: [
        "Airport Pickup & Drop",
        "3 Nights Beachside Resort Stay",
        "Breakfast Included",
        "North & South Goa Sightseeing",
        "Water Sports Discounts",
      ],
    },
    {
      title: "Royal Rajasthan Heritage Tour",
      description:
        "Experience the royal culture of Jaipur, Jodhpur, and Udaipur — magnificent forts, palaces, and vibrant markets await.",
      image:
        "https://images.unsplash.com/photo-1548013146-36b1aef0cf3b?auto=format&fit=crop&w=800&q=80",
      duration: "6 Days / 5 Nights",
      cost: "₹18,499 per person",
      includes: [
        "AC Cab with Driver",
        "Luxury Heritage Hotel Stays",
        "Breakfast Included",
        "All Entry Tickets & Guide",
        "Camel Ride in Jaisalmer (Optional)",
      ],
    },
    {
      title: "Kerala Backwaters & Hills",
      description:
        "Rejuvenate in Kerala’s lush landscapes with a blend of Munnar’s tea gardens, Alleppey houseboats, and Ayurvedic experiences.",
      image:
        "https://images.unsplash.com/photo-1604029546491-9ecddbb0d8f3?auto=format&fit=crop&w=800&q=80",
      duration: "7 Days / 6 Nights",
      cost: "₹22,999 per person",
      includes: [
        "Private Cab with Driver",
        "Houseboat Stay at Alleppey",
        "3-star Hotels in Munnar & Thekkady",
        "Breakfast & Dinner",
        "Spice Plantation Tour",
      ],
    },
    {
      title: "Leh–Ladakh Biker Expedition",
      description:
        "Ride through India’s most scenic high-altitude roads — conquer Khardung La and Pangong Lake with your squad.",
      image:
        "https://images.unsplash.com/photo-1514894786521-312f66a0b1a1?auto=format&fit=crop&w=800&q=80",
      duration: "8 Days / 7 Nights",
      cost: "₹35,999 per person",
      includes: [
        "Royal Enfield 350cc Bike",
        "Backup Vehicle & Mechanic",
        "Accommodation in Camps & Hotels",
        "Breakfast & Dinner",
        "Inner Line Permits & Fuel",
      ],
    },
    {
      title: "Andaman Island Getaway",
      description:
        "A tropical escape with turquoise beaches, coral reefs, and serene sunsets — perfect for couples and families alike.",
      image:
        "https://images.unsplash.com/photo-1597752626050-ffad07d4149f?auto=format&fit=crop&w=800&q=80",
      duration: "5 Days / 4 Nights",
      cost: "₹24,499 per person",
      includes: [
        "Airport Transfers",
        "Stay at Beach Resort",
        "Breakfast Included",
        "Scuba Diving Session",
        "Havelock Island Tour",
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      <Navbar />

      {/* Hero Section */}
      <section className="pt-24 bg-gradient-to-br from-teal-50 to-blue-100 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-foreground mb-6">
            Explore Our <span className="text-primary">Travel Packages</span>
          </h1>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Choose from handpicked Indian travel experiences — from serene
            beaches and royal forts to snow-covered mountains. Your next
            adventure starts here.
          </p>
          <div className="mt-8">
            <button
              onClick={contact}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-lg font-medium text-lg transition-colors shadow-lg hover:shadow-xl"
            >
              Plan Your Trip
            </button>
          </div>
        </div>
      </section>

      {/* Packages Grid */}
      <section className="py-20 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Popular India Travel Packages
            </h2>
            <p className="text-lg text-muted-foreground max-w-3xl mx-auto">
              Choose your dream destination and experience hassle-free travel
              with curated inclusions.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {packages.map((pkg, index) => (
              <div
                key={index}
                className="bg-card text-card-foreground p-6 rounded-xl shadow-sm hover:shadow-md transition-shadow border border-border"
              >
                <div className="w-full h-48 mb-6 rounded-lg overflow-hidden">
                  <img
                    src={pkg.image}
                    alt={pkg.title}
                    className="w-full h-full object-cover rounded-lg"
                  />
                </div>
                <h3 className="text-2xl font-semibold mb-3 text-center text-foreground">
                  {pkg.title}
                </h3>
                <p className="text-muted-foreground text-center mb-4">
                  {pkg.description}
                </p>
                <p className="text-center font-medium text-primary mb-2">
                  {pkg.duration}
                </p>
                <p className="text-center font-semibold text-green-600 mb-4">
                  {pkg.cost}
                </p>
                <ul className="text-sm text-muted-foreground mb-6 list-disc list-inside">
                  {pkg.includes.map((item, i) => (
                    <li key={i}>{item}</li>
                  ))}
                </ul>
                <div className="text-center">
                  <button
                    onClick={contact}
                    className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-6 py-2 rounded-lg font-medium transition-colors"
                  >
                    Reach Out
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
            Ready for Your Next Adventure?
          </h2>
          <p className="text-lg text-muted-foreground mb-8">
            Let us craft the perfect travel experience for you — customized
            itineraries, local experiences, and seamless bookings.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <button
              onClick={contact}
              className="bg-primary text-primary-foreground hover:bg-primary/90 px-8 py-3 rounded-lg font-medium text-lg transition-colors shadow-lg"
            >
              Contact Us
            </button>
            <button className="border-2 border-primary text-primary hover:bg-primary hover:text-primary-foreground px-8 py-3 rounded-lg font-medium text-lg transition-colors">
              View All Packages
            </button>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Packages;
