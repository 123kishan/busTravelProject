import React from 'react';

const Gallery = () => {
  const galleryImages = [
    { id: 1, category: "Interior", alt: "Luxury Sleeper Coach Interior", filename: "interior-1.jpg" },
    { id: 2, category: "Exterior", alt: "Modern Double-Decker Bus", filename: "exterior-1.jpg" },
    { id: 3, category: "Interior", alt: "Night Travel Experience", filename: "interior-2.jpg" },
    { id: 4, category: "Interior", alt: "Comfortable Seating", filename: "interior-3.jpg" },
    { id: 5, category: "Exterior", alt: "Luxury Coach Exterior", filename: "exterior-2.jpg" },
    { id: 6, category: "Exterior", alt: "Well-Maintained Fleet", filename: "exterior-3.jpg" }
  ];

  return (
    <div id="gallery" className="pt-24 pb-16">
      <div className="max-w-7xl mx-auto px-4">
        <h1 className="text-5xl font-bold text-center mb-6">Gallery</h1>
        <p className="text-center text-gray-600 mb-12 text-lg">
          Take a look at our modern fleet and comfortable amenities
        </p>
        <div className="grid md:grid-cols-3 gap-6">
          {galleryImages.map(img => (
            <div key={img.id} className="relative group overflow-hidden rounded-xl shadow-lg">
              <img
                src={`/images/gallery/${img.filename}`}
                alt={img.alt}
                className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-500"
                onError={(e) => {
                  e.target.onerror = null;
                  e.target.src = 'data:image/svg+xml,%3Csvg xmlns="http://www.w3.org/2000/svg" width="800" height="600"%3E%3Crect fill="%231E40AF" width="800" height="600"/%3E%3Ctext fill="white" font-family="Arial" font-size="24" x="50%25" y="50%25" text-anchor="middle" dominant-baseline="middle"%3EBus Image%3C/text%3E%3C/svg%3E';
                }}
              />
              <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-50 transition-all flex items-center justify-center">
                <span className="text-white opacity-0 group-hover:opacity-100 transition-all font-semibold text-lg">
                  {img.category}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Gallery;