import React, { useState } from 'react';
import { Bus, Menu, X } from 'lucide-react';
import waraichLogo from '../Footer/waraichLogo.jpeg';

const Navbar = ({ activeSection, setActiveSection }) => {
  const [isOpen, setIsOpen] = useState(false);
  const navItems = ['Home', 'About', 'Services', 'Routes', 'Gallery', 'Contact'];

  const handleNavClick = (item) => {
    setActiveSection(item.toLowerCase());
    setIsOpen(false);
    // Scroll to top smoothly when navigation item is clicked
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <nav className="bg-white shadow-lg fixed w-full top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <img src={waraichLogo} alt="Waraich Travels Logo" className="h-16 w-auto" />
            <span className="ml-2 text-xl font-bold text-gray-800">Waraich Travels</span>
          </div>

          <div className="hidden md:flex items-center space-x-8">
            {navItems.map(item => (
              <button
                key={item}
                onClick={() => handleNavClick(item)}
                className={`${activeSection === item.toLowerCase()
                  ? 'text-blue-600 font-semibold'
                  : 'text-gray-700'
                  } hover:text-blue-600 transition-colors font-medium`}
              >
                {item}
              </button>
            ))}
          </div>

          <button onClick={() => setIsOpen(!isOpen)} className="md:hidden">
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t">
          {navItems.map(item => (
            <button
              key={item}
              onClick={() => handleNavClick(item)}
              className={`block w-full text-left px-4 py-3 hover:bg-gray-50 ${activeSection === item.toLowerCase()
                ? 'text-blue-600 font-semibold bg-blue-50'
                : 'text-gray-700'
                }`}
            >
              {item}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;