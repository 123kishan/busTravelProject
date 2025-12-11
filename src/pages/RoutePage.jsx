import React from 'react';
import RouteCard from '../components/RouteCard/RouteCard';
import routesData from '../data/routes.json';

const routes = routesData;
const RoutesPage = () => (
  <div className="pt-24 pb-16">
    <div className="max-w-7xl mx-auto px-4">
      <h1 className="text-5xl font-bold text-center mb-6">Available Routes</h1>
      <p className="text-center text-gray-600 mb-12 text-lg">
        Browse our scheduled bus routes with timings and fares
      </p>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {routes.map(route => (
          <RouteCard key={route.id} route={route} />
        ))}
      </div>
    </div>
  </div>
);

export default RoutesPage;

