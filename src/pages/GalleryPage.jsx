import React from 'react';
import { Bus } from 'lucide-react';

// Gallery Page with Real Images
const GalleryPage = () => {
  const galleryImages = [
    {
      id: 1,
      category: "Exterior",
      alt: "Modern Double-Decker Bus",
      filename: "exterior-1.jpg",
      title: "Premium Double-Decker Fleet"
    },
    {
      id: 2,
      category: "Interior",
      alt: "Luxury Sleeper Coach Interior",
      filename: "interior-1.jpg",
      title: "Comfortable Sleeper Berths"
    },
    {
      id: 3,
      category: "Interior",
      alt: "Night Travel Experience",
      filename: "interior-2.jpg",
      title: "Ambient Night Lighting"
    },
    {
      id: 4,
      category: "Interior",
      alt: "Comfortable Seating",
      filename: "interior-3.jpg",
      title: "Spacious Seating Arrangement"
    },
    {
      id: 5,
      category: "Exterior",
      alt: "Luxury Coach Exterior",
      filename: "exterior-2.jpg",
      title: "Well-Maintained Fleet"
    },
    {
      id: 6,
      category: "Exterior",
      alt: "Modern Fleet View",
      filename: "exterior-3.jpg",
      title: "Professional Bus Service"
    }
  ];

  return (
    <div className="pt-24 pb-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-6">Gallery</h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Take a look at our modern fleet and comfortable amenities
        </p>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryImages.map(img => (
            <div
              key={img.id}
              className="relative group overflow-hidden rounded-xl shadow-lg bg-white hover:shadow-2xl transition-shadow duration-300"
            >
              <div className="overflow-hidden">
                <img
                  src={`/images/gallery/${img.filename}`}
                  alt={img.alt}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600"%3E%3Crect fill="%231E40AF" width="800" height="600"/%3E%3Ctext fill="white" font-family="Arial" font-size="24" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EBus Image%3C/text%3E%3C/svg%3E';
                  }}
                />
              </div>

              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col items-center justify-end pb-6">
                <span className="text-sm font-semibold text-blue-400 mb-2">
                  {img.category}
                </span>
                <span className="text-white text-lg font-bold px-4 text-center">
                  {img.title}
                </span>
              </div>

              {/* Category Badge */}
              <div className="absolute top-4 right-4 bg-blue-600 text-white px-3 py-1 rounded-full text-sm font-semibold shadow-lg">
                {img.category}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
export default GalleryPage;
