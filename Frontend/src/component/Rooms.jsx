import React from "react";

const rooms = [
  {
    title: "Deluxe Room",
    description:
      "Spacious room with king-size bed, mini-fridge, balcony, and complimentary breakfast.",
    amenities: ["King-size Bed", "Mini Fridge", "Balcony", "Free Breakfast", "WiFi"],
    capacity: 2,
    price: "₹3,500 / night",
    image:
      "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Suite Room",
    description:
      "Luxurious suite with private lounge, smart TV, 24/7 room service, and premium interior.",
    amenities: ["King-size Bed", "Private Lounge", "Smart TV", "Room Service", "WiFi"],
    capacity: 4,
    price: "₹7,500 / night",
    image:
      "https://images.unsplash.com/photo-1600585154154-6630d55c399b?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Single Room",
    description:
      "Cozy, budget-friendly option perfect for solo travelers or business trips.",
    amenities: ["Single Bed", "Desk", "WiFi", "Air Conditioning"],
    capacity: 1,
    price: "₹1,800 / night",
    image:
      "https://images.unsplash.com/photo-1595526114035-0d45ed16cfb3?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Family Room",
    description:
      "Spacious room for families with multiple beds, sofa, and modern amenities.",
    amenities: ["2 Queen Beds", "Sofa", "WiFi", "Air Conditioning", "Balcony"],
    capacity: 4,
    price: "₹5,500 / night",
    image:
      "https://images.unsplash.com/photo-1611892440504-42a792e24d32?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Presidential Suite",
    description:
      "Ultra-luxurious suite with panoramic views, private lounge, jacuzzi, and premium facilities.",
    amenities: ["King-size Bed", "Jacuzzi", "Private Lounge", "Smart TV", "Mini Bar"],
    capacity: 2,
    price: "₹15,000 / night",
    image:
      "https://images.unsplash.com/photo-1611889130085-992a2ebd36b3?auto=format&fit=crop&w=800&q=80",
  },
  {
    title: "Cozy Studio",
    description:
      "Compact studio room perfect for solo travelers with essential amenities.",
    amenities: ["Single Bed", "Desk", "WiFi", "Air Conditioning"],
    capacity: 1,
    price: "₹2,000 / night",
    image:
      "https://images.unsplash.com/photo-1616627568494-4f4a8bb3f9a3?auto=format&fit=crop&w=800&q=80",
  },
];

const Rooms = () => {
  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">Available Rooms</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {rooms.map((room, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={room.image}
                alt={room.title}
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{room.title}</h3>
                <p className="text-gray-600 mb-2">{room.description}</p>
                <p className="text-gray-700 font-semibold mb-2">Capacity: {room.capacity} persons</p>
                <p className="text-gray-700 font-semibold mb-2">Price: {room.price}</p>
                <div className="flex flex-wrap gap-2 mt-2">
                  {room.amenities.map((amenity, index) => (
                    <span
                      key={index}
                      className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded-full"
                    >
                      {amenity}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Rooms;
