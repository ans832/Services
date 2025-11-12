import React from "react";
import Navbar from "./Navbar";

const cars = [
  {
    title: "Delhi to Manali – Maruti Swift (Sedan)",
    description:
      "Affordable and comfortable ride for 2–3 passengers. Includes driver, tolls, and fuel for a scenic mountain drive.",
    price: "₹8,500",
    distance: "540 km",
    passengers: "Up to 4",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/6/61/Maruti_Suzuki_Swift_2018.jpg",
  },
  {
    title: "Jaipur to Agra – Maruti Ertiga (MPV)",
    description:
      "Spacious and reliable option for families. Includes sightseeing at Fatehpur Sikri and drop at Agra Fort or hotel.",
    price: "₹9,800",
    distance: "240 km",
    passengers: "Up to 6",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/3/3d/Maruti_Suzuki_Ertiga_facelift_front_view.jpg",
  },
  {
    title: "Goa Local Tour – Tata Tiago",
    description:
      "Ideal for short city drives and beach hopping. Includes driver, fuel, and full-day rental.",
    price: "₹2,800/day",
    distance: "80–100 km/day",
    passengers: "Up to 4",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/5/53/2020_Tata_Tiago_facelift_XZ%2B.jpg",
  },
  {
    title: "Mumbai to Lonavala – Toyota Innova Crysta",
    description:
      "Comfortable SUV for hill drives with family or friends. Spacious, AC vehicle with experienced driver.",
    price: "₹7,500",
    distance: "85 km",
    passengers: "Up to 7",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/1/1f/Toyota_Innova_Crysta_2.8_ZX.jpg",
  },
  {
    title: "Bangalore to Coorg – Mahindra XUV700",
    description:
      "Enjoy a premium SUV experience with top safety and comfort for your trip through the Western Ghats.",
    price: "₹10,500",
    distance: "270 km",
    passengers: "Up to 7",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/bf/2021_Mahindra_XUV700_AX7.jpg",
  },
  {
    title: "Choose Your Own Trip",
    description:
      "Select your start and destination anywhere in India. Choose from Swift, Ertiga, Innova, or XUV700 with driver and flexible plans.",
    price: "Custom Pricing",
    distance: "Flexible",
    passengers: "1–12",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/b/bf/2021_Mahindra_XUV700_AX7.jpg",
  },
];

const Cars = () => {
  return (
    <div className="min-h-screen bg-background text-foreground">
    <Navbar/>
    <section className="py-16 bg-gray-50">
      <div className="max-w-6xl mx-auto px-6">
        <h2 className="text-3xl font-bold text-center mb-10">
          Car Rentals Across India
        </h2>
        <div className="grid md:grid-cols-3 gap-8">
          {cars.map((car, i) => (
            <div
              key={i}
              className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-xl transition"
            >
              <img
                src={car.image}
                alt={car.title}
                className="h-56 w-full object-cover"
              />
              <div className="p-6">
                <h3 className="text-xl font-semibold mb-2">{car.title}</h3>
                <p className="text-gray-600 mb-3">{car.description}</p>
                <div className="text-sm text-gray-700">
                  <p>
                    <strong>Price:</strong> {car.price}
                  </p>
                  <p>
                    <strong>Distance:</strong> {car.distance}
                  </p>
                  <p>
                    <strong>Passengers:</strong> {car.passengers}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
    </div>
  );
};

export default Cars;
