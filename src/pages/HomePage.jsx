import { Shield, Clock, Users, Star } from 'lucide-react';
import HeroSection from '../components/HeroSection/HeroSection';
import RouteCard from '../components/RouteCard/RouteCard';
import ServiceCard from '../components/ServiceCard/ServiceCard';
import Testimonials from '../components/Testimonials/Testimonials';
import Gallery from '../components/Gallery/Gallery';
import ContactSection from '../components/ContactSection/ContactSection';

import routesData from '../data/routes.json';
import servicesData from '../data/services.json';
import testimonialsData from '../data/testimonials.json';

const busTypes = [
  { name: "AC Sleeper 2x1", desc: "Comfortable overnight sleeper berths", icon: "🛏️" },
  { name: "AC Chair 2x1", desc: "Reclining seats with AC comfort", icon: "💺" },
  { name: "GPS Tracking", desc: "Real-time bus location tracking", icon: "📍" },
  { name: "CCTV Security", desc: "24/7 surveillance for safety", icon: "📹" }
];


const HomePage = () => (
  <div>

    <section id="home">
      <HeroSection />
    </section>

    {/* Popular Routes */}
    <section id="routes" className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Popular Routes</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {routesData.map(route => (
            <RouteCard key={route.id} route={route} />
          ))}
        </div>
      </div>
    </section>

    {/* Our Services */}
    <section id="services" className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Our Services & Features</h2>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {busTypes.map(bus => (
            <div key={bus.name} className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-6 text-center hover:shadow-lg transition-all">
              <div className="text-5xl mb-3">{bus.icon}</div>
              <h3 className="text-xl font-bold mb-2">{bus.name}</h3>
              <p className="text-gray-700">{bus.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Why Choose Us */}
    <section id="about" className="py-16 bg-blue-600 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">Why Choose Us</h2>
        <div className="grid md:grid-cols-3 gap-8">
          <div className="text-center">
            <Shield className="h-16 w-16 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">Safe Travel</h3>
            <p>Well-maintained buses with experienced drivers</p>
          </div>
          <div className="text-center">
            <Clock className="h-16 w-16 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">On-Time Service</h3>
            <p>Punctual departures and arrivals guaranteed</p>
          </div>
          <div className="text-center">
            <Users className="h-16 w-16 mx-auto mb-4" />
            <h3 className="text-2xl font-bold mb-2">24/7 Support</h3>
            <p>Customer support always available</p>
          </div>
        </div>
      </div>
    </section>

    {/* Testimonials */}
    <section className="py-16">
      <div className="max-w-7xl mx-auto px-4">
        <h2 className="text-4xl font-bold text-center mb-12">What Our Customers Say</h2>
        <div className="grid md:grid-cols-3 gap-8">
          {testimonialsData.map(t => (
            <div key={t.name} className="bg-white rounded-xl shadow-md p-6">
              <div className="flex mb-3">
                {[...Array(t.rating)].map((_, i) => (
                  <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                ))}
              </div>
              <p className="text-gray-700 mb-4">"{t.comment}"</p>
              <div className="font-semibold">{t.name}</div>
              <div className="text-sm text-gray-500">{t.location}</div>
            </div>
          ))}
        </div>
      </div>
    </section>

    {/* Gallery */}
    <Gallery />


    {/* Contact Section */}
    <ContactSection />

  </div>
);

export default HomePage;


