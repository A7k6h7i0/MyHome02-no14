import React from 'react';
import { Search } from 'lucide-react';
import './Gallery.css';

const galleryImages = [
  "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1613977257363-707ba9348227?auto=format&fit=crop&w=800&q=80",
  "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80"
];

const Gallery = () => {
  return (
    <section className="gallery-section">
      <div className="gallery-grid">
        {galleryImages.map((src, idx) => (
          <div key={idx} className="gallery-item">
            <img src={src} alt={`Premium Property ${idx + 1}`} className="gallery-img" />
            <div className="gallery-overlay">
              <span className="gallery-icon"><Search size={48} strokeWidth={1.5} /></span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
export default Gallery;
