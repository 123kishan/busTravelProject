import React from 'react';
import { CheckCircle } from 'lucide-react';

const AboutPage = () => (
  <div className="pt-24 pb-16">
    <div className="max-w-7xl mx-auto px-4">
      <h1 className="text-5xl font-bold text-center mb-12">About Waraich Travels</h1>
      <div className="grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold mb-4">Your Trusted Travel Partner</h2>
          <p className="text-gray-700 mb-4">
            Established in 2025, Waraich Travels is your reliable partner for comfortable and safe bus travel between Chandigarh and Jammu. We are committed to providing premium bus services with a focus on passenger safety, comfort, and punctuality.
          </p>
          <p className="text-gray-700 mb-4">
            Our modern AC Sleeper/Chair 2x1 buses are equipped with GPS tracking, CCTV cameras, and comfortable seating to ensure a pleasant journey. We serve multiple pickup points across Chandigarh, Panchkula, and Mohali for your convenience.
          </p>
          <div className="grid grid-cols-3 gap-4 mt-8">
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">2025</div>
              <div className="text-gray-600">Established</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">Daily</div>
              <div className="text-gray-600">Service</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-blue-600">24/7</div>
              <div className="text-gray-600">Support</div>
            </div>
          </div>
        </div>
        <div className="bg-gradient-to-br from-blue-100 to-blue-200 rounded-xl p-8">
          <h3 className="text-2xl font-bold mb-4">Our Mission</h3>
          <p className="text-gray-700 mb-2 italic font-semibold text-blue-800">
            "Your Journey, Our Pride"
          </p>
          <p className="text-gray-700 mb-6">
            To provide safe, comfortable, and reliable bus transportation services between Chandigarh and Jammu, ensuring every passenger reaches their destination safely and on time.
          </p>
          <h3 className="text-2xl font-bold mb-4">Why Choose Us?</h3>
          <ul className="space-y-3">
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
              <span>AC Sleeper/Chair 2x1 buses with comfortable seating</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
              <span>GPS tracking and CCTV for passenger safety</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
              <span>24/7 customer support at +91 9041862286</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
              <span>Punctual departures and arrivals</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
              <span>Multiple pickup points across Chandigarh-Panchkula-Mohali</span>
            </li>
            <li className="flex items-start">
              <CheckCircle className="h-6 w-6 text-green-500 mr-3 flex-shrink-0" />
              <span>Parcel service available</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  </div>
);

export default AboutPage;