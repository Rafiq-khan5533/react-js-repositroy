import React from "react";

function Contact() {
  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-3xl font-bold text-center mb-6">Contact Us</h1>
      <form className="space-y-4 shadow-lg p-6 rounded-xl">
        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded-lg"
          required
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 rounded-lg"
          required
        />

        <textarea
          placeholder="Your Message"
          rows="4"
          className="w-full border p-3 rounded-lg"
          required
        ></textarea>

        <button
          type="submit"
          className="w-full bg-green-600 text-white py-3 rounded-lg
                     transform transition duration-300
                     hover:bg-green-700 hover:scale-105"
        >
          Send Message
        </button>
      </form>
    </div>
  );
}

export default Contact;