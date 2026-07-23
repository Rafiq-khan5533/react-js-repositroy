import React, { Fragment, useEffect, useState } from 'react'
import { CiDark, CiLight, CiMenuBurger } from "react-icons/ci";
import { IoClose } from "react-icons/io5"
import logo from "../assets/RK1.png"
import "../App.css"
import { navItmes } from '../Data/Data'

function Navbar() {

  const [activeSection, setActiveSection] = useState("home");

  const [darkMode, setDarkMode] = useState(false)

  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handlScrolll = () => {
      const sections = document.querySelectorAll("section");
      let current = "home";
      sections.forEach((section) => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 200) {
          current = section.id;
        }
      });
      setActiveSection(current);
    }

    window.addEventListener("scroll", handlScrolll);
    return () => window.removeEventListener("scroll", handlScrolll);
  }, [])


  const toggleTheme = () => {
    setDarkMode(!darkMode);
  }
  return (
    <Fragment>
      <nav className={`fixe top-0 w-full ${menuOpen? "mb-30 md:mb-5":""} py-2 z-50 shadow-[0_0_50px_rgba(200,200,200,0.9)]  backdrop-blur-sm border-b border-white/20 px-3 transition-all ${darkMode ? "bg-gray-700" : ""} `}>
        <div className='container mx-auto flex items-center justify-between'>
          <div><img className='w-20' src={logo} alt="" /></div>
          <ul className={`hidden md:flex space-x-8  text-sm font-light uppercase ${darkMode ? "text-white" : "text-black"}`}>
            {
              navItmes.map((item) => {
                return <li className={`hover:text-teal-500 cursor-pointer  transition-colors ${activeSection === item.id ? "text-teal-400" : ""}`} key={item.id}>{item.label}</li>
              })
            }
          </ul>

          <button onClick={toggleTheme}>
            {darkMode ? <CiLight size={28} /> : <CiDark size={28} />}
          </button>

          <button className='ml-4 px-5 py-1 rounded-full bg-gradient-to-r from-teal-500 to-teal-700 hover:opacity-90 text-white font-normal trasition-all '>Hir Me</button>
          {/*  */}


          {menuOpen && (
            <ul
              className={`absolute top-full left-0 w-full md:hidden flex flex-wrap items-center justify-center gap-5 py-6 ${darkMode ? "bg-gray-700 text-white" : "bg-white text-black"
                }`}
            >
              {navItmes.map((item) => (
                <li
                  key={item.id}
                  className={`cursor-pointer text-lg hover:text-teal-500 transition-colors ${activeSection === item.id ? "text-teal-500" : ""
                    }`}
                  onClick={() => {
                    document.getElementById(item.id)?.scrollIntoView({
                      behavior: "smooth",
                    });
                    setMenuOpen(false);
                  }}
                >
                  {item.label}
                </li>
              ))}
            </ul>
          )}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden"
          >
            {menuOpen ? <IoClose size={30} /> : <CiMenuBurger size={28} />}
          </button>
        </div>
      </nav>
    </Fragment>
  )
}

export default Navbar
