import { useState } from 'react';
import './Navbar.css'; // We'll create this file later

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false); // This manages if the menu is open on small screens

  return (
    <nav className="navbar">
      <div className="logo">Leo9 Studio</div> {/* This is your site name */}
      <ul className={`nav-links ${isOpen ? 'open' : ''}`}> {/* Navigation links */}
        <li><a href="#home">Home</a></li>
        <li><a href="#services">Services</a></li>
        <li><a href="#about">About</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
      <div className="burger" onClick={() => setIsOpen(!isOpen)}> {/* Hamburger icon for mobile */}
        <div className="line1"></div>
        <div className="line2"></div>
        <div className="line3"></div>
      </div>
    </nav>
  );
};

export default Navbar;
