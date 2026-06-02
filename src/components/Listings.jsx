import React from 'react';
import './Listings.css';

const listingsData = [
  { price: "$1,250,000", title: "Modern Glass Villa", beds: 4, baths: 3, sqft: 3200, address: "123 Beverly Hills, CA 90210", img: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=800&q=80" },
  { price: "$850,000", title: "Suburban Family Home", beds: 3, baths: 2, sqft: 2400, address: "456 Oakwood Dr, Austin, TX", img: "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?auto=format&fit=crop&w=800&q=80" },
  { price: "$2,100,000", title: "Luxury Penthouse", beds: 3, baths: 4, sqft: 4100, address: "789 Skyline Blvd, New York, NY", img: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=800&q=80" },
  { price: "$1,750,000", title: "Contemporary Estate", beds: 5, baths: 4.5, sqft: 5200, address: "101 Palm Ave, Miami, FL", img: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=800&q=80" },
  { price: "$920,000", title: "Lakefront Retreat", beds: 3, baths: 3, sqft: 2800, address: "222 Waters Edge, Seattle, WA", img: "https://images.unsplash.com/photo-1600566753190-17f0baa2a6c3?auto=format&fit=crop&w=800&q=80" },
  { price: "$3,400,000", title: "Minimalist Mansion", beds: 6, baths: 6, sqft: 7500, address: "555 Summit Way, Aspen, CO", img: "https://images.unsplash.com/photo-1582268611958-ebfd161ef9cf?auto=format&fit=crop&w=800&q=80" }
];

const Listings = () => {
  return (
    <section className="listings section" id="listings">
      <div className="container">
        <div className="text-center listings-header">
          <h2 className="section-title">Featured Properties</h2>
          <p className="section-subtitle">Explore our handpicked selection of premium real estate listings available right now.</p>
        </div>
        <div className="listings-grid">
          {listingsData.map((listing, i) => (
            <div key={i} className="listing-card glass hover-lift">
              <div className="listing-img-container">
                <img src={listing.img} alt={listing.title} className="listing-img" />
                <div className="listing-price">{listing.price}</div>
                <div className="listing-overlay">
                  <button className="btn btn-primary btn-sm">View Details</button>
                </div>
              </div>
              <div className="listing-content">
                <h3 className="listing-title">{listing.title}</h3>
                <p className="listing-address">{listing.address}</p>
                <div className="listing-details flex items-center justify-between">
                  <div className="detail-item">
                    <span className="detail-value">{listing.beds}</span>
                    <span className="detail-label">Beds</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-value">{listing.baths}</span>
                    <span className="detail-label">Baths</span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-value">{listing.sqft}</span>
                    <span className="detail-label">SqFt</span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="text-center mt-12">
           <button className="btn btn-primary">View All Properties</button>
        </div>
      </div>
    </section>
  );
};
export default Listings;
