import React from "react";

function Services() {
  const services = [
    "Web Development",
    "Responsive Website Design",
    "Frontend UI Development",
    "React Applications",
    "E-commerce Website Setup",
  ];

  return (
    <div className="max-w-6xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Our Services</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {services.map((service, index) => (
          <div
            key={index}
            className="p-6 shadow-lg rounded-xl text-center
                       transform transition duration-300
                       hover:scale-105 hover:shadow-2xl"
          >
            <h2 className="text-xl font-semibold">{service}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Services;