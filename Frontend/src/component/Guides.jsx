import React from "react";
import Navbar from "./Navbar";

const guides = [
  {
    name: "Rohan Mehra",
    age: 32,
    experience: "10 years trekking in the Himalayas, skilled in mountain safety and survival.",
    image:
      "https://images.unsplash.com/photo-1598969384214-23c46b3476e6?auto=format&fit=crop&w=800&q=80", // Indian male face
  },
  {
    name: "Neha Sharma",
    age: 29,
    experience:
      "Cultural and heritage tour specialist, guiding travelers across Rajasthan and North India for 7 years.",
    image:
      "https://images.unsplash.com/photo-1595152772835-219674b2a8a6?auto=format&fit=crop&w=800&q=80", // Indian female face
  },
  {
    name: "Vikram Singh",
    age: 35,
    experience:
      "Wildlife and jungle safari expert with 12 years of experience in national parks like Ranthambore and Jim Corbett.",
    image:
      "https://images.unsplash.com/photo-1603415526960-f7e0328ad2c1?auto=format&fit=crop&w=800&q=80", // Indian male face
  },
  {
    name: "Priya Desai",
    age: 30,
    experience:
      "Adventure sports guide: river rafting, paragliding, and trekking across Himachal Pradesh and Uttarakhand for 8 years.",
    image:
      "https://images.unsplash.com/photo-1620153944734-df60712a9202?auto=format&fit=crop&w=800&q=80", // Indian female face
  },
  {
    name: "Suresh Kumar",
    age: 40,
    experience:
      "Local food and city guide, showing authentic street foods and heritage walks in Delhi and Mumbai for 15 years.",
    image:
      "https://images.unsplash.com/photo-1614281861786-1d94f72c61e2?auto=format&fit=crop&w=800&q=80", // Indian male face
  },
];

const Guides = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
        <Navbar/>
    
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Indian Travel Guides</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {guides.map((guide, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition text-center"
            >
              <img
                src={guide.image}
                alt={guide.name}
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-1">{guide.name}, {guide.age}</h3>
                <p className="text-gray-600 text-sm">{guide.experience}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      
    </section>
    </div>
  );
};

export default Guides;
