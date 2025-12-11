import React from 'react';
import ServiceCard from '../components/ServiceCard/ServiceCard';
import { Bus, MapPin, Clock, Users } from 'lucide-react';

const services = [
  { id: 1, icon: "🛏️", title: "AC Sleeper", description: "Comfortable overnight travel with fully reclining seats" },
  { id: 2, icon: "❄️", title: "AC Seater", description: "Cool and comfortable seating for day journeys" },
  { id: 3, icon: "🚌", title: "Non-AC Seater", description: "Budget-friendly option for short trips" },
  { id: 4, icon: "💺", title: "Semi-Sleeper", description: "Recline and relax on long journeys" }
];

const ServicesPage = () => (
  <div className="pt-24 pb-16">
    <div className="max-w-7xl mx-auto px-4">
      <h1 className="text-5xl font-bold text-center mb-6">Our Services</h1>
      <p className="text-center text-gray-600 mb-12 text-lg">
        We offer a wide range of bus transportation services to meet all your travel needs
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
        {services.map(service => (
          <ServiceCard key={service.id} service={service} />
        ))}
      </div>
    </div>
  </div>
);
export default ServicesPage;
