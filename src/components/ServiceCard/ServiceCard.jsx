import React from 'react';

const ServiceCard = ({ service }) => (
  <div className="bg-white rounded-xl shadow-md p-6 hover:shadow-xl transition-all">
    <div className="text-5xl mb-4">{service.icon}</div>
    <h3 className="text-xl font-bold mb-2">{service.title}</h3>
    <p className="text-gray-600">{service.description}</p>
  </div>
);

export default ServiceCard;