import React, { useState } from 'react';
import { MapPin, ArrowRight, ExternalLink, MapPinned, X } from 'lucide-react';

const RouteCard = ({ route }) => {
  const [showStops, setShowStops] = useState(false);

  // RedBus booking URL - customize with actual route details
  const handleBookNow = () => {
    // RedBus URL format: https://www.redbus.in/bus-tickets/chandigarh-to-jammu
    const from = route.from.toLowerCase().replace(/\s+/g, '-');
    const to = route.to.toLowerCase().replace(/\s+/g, '-');
    const redbusUrl = `https://www.redbus.in/bus-tickets/${from}-to-${to}`;
    window.open(redbusUrl, '_blank', 'noopener,noreferrer');
  };

  return (
    <>
      <div className="bg-white rounded-xl shadow-lg p-6 hover:shadow-2xl transition-all transform hover:-translate-y-2">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-3">
            <MapPin className="text-blue-600" />
            <div>
              <p className="text-sm text-gray-500">From</p>
              <p className="font-bold text-lg">{route.from}</p>
            </div>
          </div>
          <ArrowRight className="text-gray-400" />
          <div className="flex items-center space-x-3">
            <MapPin className="text-red-600" />
            <div>
              <p className="text-sm text-gray-500">To</p>
              <p className="font-bold text-lg">{route.to}</p>
            </div>
          </div>
        </div>

        <div className="border-t pt-4 space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-600">Bus Type:</span>
            <span className="font-semibold">{route.busType}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-600">Timing:</span>
            <span className="font-semibold">{route.timing}</span>
          </div>
          {route.arrival && (
            <div className="flex justify-between">
              <span className="text-gray-600">Arrival:</span>
              <span className="font-semibold">{route.arrival}</span>
            </div>
          )}
          <div className="flex justify-between">
            <span className="text-gray-600">Duration:</span>
            <span className="font-semibold">{route.duration}</span>
          </div>
          <div className="flex justify-between items-center">
            <span className="text-gray-600">Fare:</span>
            <div className="text-right">
              <span className="text-xl font-bold text-blue-600">{route.fare}</span>
              {route.fareNote && (
                <p className="text-xs text-gray-500">{route.fareNote}</p>
              )}
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-4 space-y-2">
          <button
            onClick={handleBookNow}
            className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold flex items-center justify-center space-x-2"
          >
            <span>Book Now on RedBus</span>
            <ExternalLink className="h-4 w-4" />
          </button>

          {route.stops && route.stops.length > 0 && (
            <button
              onClick={() => setShowStops(true)}
              className="w-full bg-gray-100 text-gray-700 py-3 rounded-lg hover:bg-gray-200 transition-colors font-semibold flex items-center justify-center space-x-2"
            >
              <MapPinned className="h-4 w-4" />
              <span>View All Stops ({route.stops.length})</span>
            </button>
          )}
        </div>
      </div>

      {/* Stops Modal */}
      {showStops && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4" onClick={() => setShowStops(false)}>
          <div className="bg-white rounded-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden shadow-2xl" onClick={(e) => e.stopPropagation()}>
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-6 flex items-center justify-between">
              <div>
                <h3 className="text-2xl font-bold">Route Stops</h3>
                <p className="text-blue-100 mt-1">{route.from} → {route.to}</p>
              </div>
              <button
                onClick={() => setShowStops(false)}
                className="text-white hover:bg-white hover:bg-opacity-20 rounded-full p-2 transition-colors"
              >
                <X className="h-6 w-6" />
              </button>
            </div>

            {/* Stops List */}
            <div className="p-6 overflow-y-auto max-h-[calc(80vh-120px)]">
              <div className="relative">
                {/* Vertical Line */}
                <div className="absolute left-4 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-600 to-red-600"></div>

                {route.stops.map((stop, index) => (
                  <div key={index} className="relative pl-12 pb-8 last:pb-0">
                    {/* Stop Marker */}
                    <div className={`absolute left-0 w-8 h-8 rounded-full flex items-center justify-center ${index === 0
                        ? 'bg-blue-600'
                        : index === route.stops.length - 1
                          ? 'bg-red-600'
                          : 'bg-gray-400'
                      }`}>
                      <MapPin className="h-4 w-4 text-white" />
                    </div>

                    {/* Stop Info */}
                    <div className="bg-gray-50 rounded-lg p-4 hover:bg-gray-100 transition-colors">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-gray-800">{stop}</p>
                          <p className="text-sm text-gray-500">
                            {index === 0 && 'Starting Point'}
                            {index === route.stops.length - 1 && 'Final Destination'}
                            {index > 0 && index < route.stops.length - 1 && `Stop ${index}`}
                          </p>
                        </div>
                        {index === 0 && (
                          <span className="bg-blue-100 text-blue-800 text-xs font-semibold px-3 py-1 rounded-full">
                            {route.timing}
                          </span>
                        )}
                        {index === route.stops.length - 1 && route.arrival && (
                          <span className="bg-red-100 text-red-800 text-xs font-semibold px-3 py-1 rounded-full">
                            {route.arrival}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="border-t p-4 bg-gray-50">
              <button
                onClick={() => setShowStops(false)}
                className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition-colors font-semibold"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RouteCard;