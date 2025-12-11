import React from 'react';
import { Phone, MessageCircle } from 'lucide-react';

const HeroSection = () => (
  <div
    className="relative text-white pt-32 pb-24 bg-cover bg-center bg-no-repeat"
    style={{
      backgroundImage: 'linear-gradient(rgba(0, 0, 0, 0.5), rgba(0, 0, 0, 0.6)), url(/images/hero-bg.png)',
      minHeight: '600px'
    }}
  >
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      <div className="text-center">
        <h1 className="text-5xl md:text-7xl font-bold mb-4 animate-fade-in drop-shadow-lg">
          Waraich Travels
        </h1>
        <p className="text-2xl md:text-3xl mb-6 text-yellow-300 font-semibold italic drop-shadow-md">
          "Your Journey, Our Pride"
        </p>
        <p className="text-xl md:text-2xl mb-10 text-gray-100 drop-shadow-md">
          Comfortable & Safe Bus Service | Chandigarh ↔ Jammu
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <a
            href="tel:+919041862286"
            className="bg-white text-blue-600 px-8 py-4 rounded-lg font-semibold hover:bg-gray-100 transition-all transform hover:scale-105 flex items-center justify-center shadow-xl"
          >
            <Phone className="mr-2 h-5 w-5" /> Call Now: +91 9041862286
          </a>
          <a
            href="https://wa.me/919041862286"
            target="_blank"
            rel="noopener noreferrer"
            className="bg-green-500 text-white px-8 py-4 rounded-lg font-semibold hover:bg-green-600 transition-all transform hover:scale-105 flex items-center justify-center shadow-xl"
          >
            <MessageCircle className="mr-2 h-5 w-5" /> WhatsApp Us
          </a>
        </div>
        <div className="mt-8 text-sm text-gray-200">
          <p>Daily Service: 8:00 PM Departure | 3:00 AM Arrival</p>
          <p className="mt-2">₹600 per seat | ₹700 sleeper (excluding GST)</p>
        </div>
      </div>
    </div>
  </div>
);

export default HeroSection;