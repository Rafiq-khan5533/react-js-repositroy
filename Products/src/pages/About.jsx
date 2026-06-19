import React from "react";

function About() {
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-4 text-center">About Us</h1>

      <p className="text-gray-700 leading-relaxed text-lg">
        Welcome to our platform. This website is built to provide high-quality
        products with an Islamic and ethical approach. Our mission is to make
        online shopping simple, fast, and trustworthy.
      </p>

      <div className="mt-6 grid sm:grid-cols-2 gap-6">
        <div className="p-5 shadow-lg rounded-xl">
          <h2 className="font-semibold text-xl mb-2">Our Mission</h2>
          <p className="text-gray-600">
            To provide reliable and halal-friendly digital shopping solutions
            for everyone.
          </p>
        </div>

        <div className="p-5 shadow-lg rounded-xl">
          <h2 className="font-semibold text-xl mb-2">Our Vision</h2>
          <p className="text-gray-600">
            To become a trusted platform for modern Islamic e-commerce services.
          </p>
        </div>
      </div>
    </div>
  );
}

export default About;