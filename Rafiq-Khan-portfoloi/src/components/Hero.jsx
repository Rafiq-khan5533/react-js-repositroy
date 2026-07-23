import { FaFacebook, FaLinkedin, FaInstagramSquare, FaTwitterSquare, FaWhatsappSquare} from "react-icons/fa";
import React, { Fragment } from "react";
import "../App.css";
import AnimatedTitles from "../utils/AnimatedTitles";
import profile from "../assets/slider.png"; // Your image

function Hero() {
  return (
    <Fragment>
      <section
        id="home"
        className={`relative min-h-screen flex items-center justify-center pt-16 pb-20 text-black`}
      >
        {/* Background */}
        {/* <div className="absolute inset-0 bg-[url('./assets/slider.png')] bg-center bg-cover bg-no-repeat"></div> */}

        {/* Overlay */}
        <div className="absolute inset-0"></div>

        {/* Content */}
        <div className="relative z-10 container mx-auto px-6 flex flex-col-reverse md:flex-row items-center justify-between gap-12">

          {/* Left Side */}
          <div className="flex-1 text-center md:text-left">
            <h3 className="text-lg font-light tracking-wide text-teal-500">
              I'm Rafiq Khan Kharoty
            </h3>

            <AnimatedTitles />

            <p className="mt-6 text-gray-500 max-w-xl">
              Frontend Developer specializing in React, Tailwind CSS, and
              JavaScript. I build responsive, modern, and user-friendly web
              applications using modern technologies.
            </p>
            <div className="mt-6 flex flex-wrap gap-4 text-sm font-medium text-gray-400">
              <span className="px-4 py-2 bg-gray-100 backdrop-blur-md rounded-full">Web Design</span>
              <span className="px-4 py-2 bg-gray-100 backdrop-blur-md rounded-full">Frontend Development </span>
              <span className="px-4 py-2 bg-gray-100 backdrop-blur-md rounded-full">UI/UX Design</span>
            </div>
            <div className="flex flex-wrap mt-8 gap-5 justify-cneter  md:justify-start">
              <button className="p-3 bg-gray-300 rounded-full hover:bg-teal-400 transition-colors">
                <FaFacebook />
              </button>
              <button className="p-3 bg-gray-300 rounded-full hover:bg-teal-400 transition-colors">
                <FaLinkedin />
              </button>
              <button className="p-3 bg-gray-300 rounded-full hover:bg-teal-400 transition-colors">
                <FaInstagramSquare />
              </button>
              <button className="p-3 bg-gray-300 rounded-full hover:bg-teal-400 transition-colors">
                <FaTwitterSquare />
              </button>
              <button className="p-3 bg-gray-300 rounded-full hover:bg-teal-400 transition-colors">
                <FaWhatsappSquare />
              </button>
            </div>

            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <button className="px-6 cursor-pointer py-2 text-sm rounded-full bg-gradient-to-r from-teal-400 to-teal-700 font-light text-white hover:opacity-70 transition-opacity">View My Works</button>

              <button className="px-6 cursor-pointer py-2 text-sm rounded-full bg-gray-400 backdrop-blur-md font-light text-white hover:opacity-70 transition-opacity">Download CV</button>
            </div>
            {/* <button className="mt-8 px-6 py-3 rounded-full bg-teal-500 hover:bg-teal-600 text-white transition-all">
              Hire Me
            </button> */}
          </div>

          {/* Right Side */}
          <div className="flex-1 flex justify-center">
            <img
              src={profile}
              alt="Profile"
              className="w-50 h-50 md:w-100 md:h-100  rounded-full border-3 border-gray-100 object-cover shadow-[0_0_40px_rgba(40,40,40,0.9)] animate-fadeIn"
            />
          </div>
        </div>
      </section>
    </Fragment>
  );
}

export default Hero;