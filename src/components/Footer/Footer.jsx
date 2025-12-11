import React from "react";
import { Bus, Facebook, Twitter, Instagram, Linkedin, Youtube } from "lucide-react";
import waraichLogo from "./waraichLogo.jpeg";

const Footer = ({ setActiveSection }) => {
  const handleLinkClick = (section) => {
    if (setActiveSection) {
      setActiveSection(section);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <footer className="bg-gray-900 text-white py-12">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8">

          {/* Logo + About */}
          <div>
            <div className="flex items-center mb-4">
              <img
                src={waraichLogo}
                alt="Waraich Travels Logo"
                className="h-20 w-auto"
              />
              <span className="ml-2 text-xl font-bold">Waraich Travels</span>
            </div>
            <p className="text-sm text-gray-400 mb-2 italic">"Your Journey, Our Pride"</p>
            <p className="text-gray-400 mb-2">
              Your trusted partner for comfortable and safe bus travel between Chandigarh and Jammu.
            </p>
            <p className="text-sm text-gray-500 mb-4">GST: 06BCBPS8374R1ZN</p>

            {/* Social Media Icons */}
            <div className="flex space-x-4">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-500 transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="h-5 w-5" />
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-400 transition-colors"
                aria-label="Twitter"
              >
                <Twitter className="h-5 w-5" />
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-pink-500 transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="h-5 w-5" />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-blue-600 transition-colors"
                aria-label="LinkedIn"
              >
                <Linkedin className="h-5 w-5" />
              </a>
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-gray-400 hover:text-red-500 transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="h-5 w-5" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-bold mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li>
                <button
                  onClick={() => handleLinkClick('home')}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Home
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('about')}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  About Us
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('services')}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Services
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('routes')}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Routes
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('gallery')}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Gallery
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleLinkClick('contact')}
                  className="text-gray-400 hover:text-white transition-colors cursor-pointer text-left"
                >
                  Contact
                </button>
              </li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="font-bold mb-4">Services</h3>
            <ul className="space-y-2 text-gray-400">
              <li>Daily Bus Service</li>
              <li>Corporate Transport</li>
              <li>Tourist Rental</li>
              <li>Event Hire</li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="font-bold mb-4">Contact</h3>
            <ul className="space-y-2 text-gray-400">
              <li>+91 9041862286</li>
              <li>info@waraichtravels.com</li>
              <li className="text-sm">SCO-48, Swastik Vihar, MDC</li>
              <li className="text-sm">Sector-5, Panchkula, HR 134114</li>
              <li className="text-green-400 font-semibold">Available 24/7</li>
            </ul>
          </div>

        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2025 Waraich Travels. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
