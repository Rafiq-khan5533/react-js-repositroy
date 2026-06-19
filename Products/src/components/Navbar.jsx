// Navbar.jsx
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import "../App.css"
import axios from "axios";
import logo from "../assets/logo.png"
import SearchBar from "./SearchBar";
export default function Navbar() {

  const [isOpen, setIsOpen] = useState(false);

  const toggleMenu = () => setIsOpen(!isOpen);
  const [categories, setCategories] = useState([])
 


  // console.log(products[0]?.title)


  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Services", path: "/services" },
    { name: "Contact", path: "/contact" },
  ];



  useEffect(()=>
  {
     axios.get('https://fakestoreapi.com/products/categories')
      .then(res => setCategories(res.data))
      .catch(err => console.error(err));
  })
  return (
    <nav className="bg-gray-600 text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-2">
        <div className="flex justify-between h-16 items-center">
          {/* Logo */}
          <div className="flex-shrink-0 text-xl font-bold">
            <Link to="/"><img className="w-25 h-25 object-cover" src={logo} alt="" /></Link>
          </div>

          {/* Categories */}
             <div className="hidden lg:flex space-x-6" >
            {categories.map((cat) =>
              <Link key={cat} to={`/category/${cat}`}>{cat}</Link>
            )}
          </div>

          {/* search */}

          <search className="">
            <SearchBar/>
          </search>

          {/* Desktop Menu */}
          <div className="hidden lg:flex space-x-6">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className="hover:text-gray-300"
              >
                {link.name}
              </Link>
            ))}
          </div>
       
          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center">
            <button onClick={toggleMenu} className="focus:outline-none">
              {isOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden px-4 pb-4 space-y-2 grid grid-cols-2">
         <div>
           {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className="block hover:text-gray-300"
              onClick={() => setIsOpen(false)} // close menu on click
            >
              {link.name}
            </Link>
          ))}
         </div>
          <div className="lg:hidden px-4 pb-4 space-y-2">
                {categories.map((cat) => (
                  <Link
                    key={cat}
                    to={`/category/${cat}`}
                    className="block pl-2 text-gray-300 hover:text-white"
                    onClick={() => setIsOpen(false)}
                  >
                    {cat}
                  </Link>
                  ))}
          </div>
        </div>
      )}
    </nav>
  );
}

