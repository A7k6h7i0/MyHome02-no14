import React from 'react';
import './Testimonials.css';

const testimonialsData = [
  { name: "Sarah Jenkins", role: "Real Estate Agent", text: "MyHome has completely transformed how I showcase properties. The IDX integration is flawless and the design is truly premium.", avatar: "https://randomuser.me/api/portraits/women/44.jpg" },
  { name: "David Chen", role: "Property Developer", text: "The customization options and custom fields allowed us to build a bespoke directory that perfectly fits our luxury portfolio.", avatar: "https://randomuser.me/api/portraits/men/32.jpg" },
  { name: "Emma Thompson", role: "Brokerage Owner", text: "We've seen a 40% increase in lead conversion since switching to this theme. The SEO tools and responsive design are unmatched.", avatar: "https://randomuser.me/api/portraits/women/68.jpg" }
];

const Testimonials = () => {
  return (
    <section className="testimonials section">
      <div className="container">
        <div className="text-center testimonials-header">
          <h2 className="section-title">Trusted by Professionals</h2>
          <p className="section-subtitle">See what top agents and developers are saying about MyHome.</p>
        </div>
        <div className="testimonials-grid flex flex-responsive justify-between gap-8">
          {testimonialsData.map((t, i) => (
            <div key={i} className="testimonial-card glass hover-lift flex flex-col justify-between">
              <div className="testimonial-content">
                <span className="quote-icon">"</span>
                <p>{t.text}</p>
              </div>
              <div className="testimonial-author flex items-center gap-4">
                <img src={t.avatar} alt={t.name} className="author-avatar" />
                <div>
                  <h4 className="author-name">{t.name}</h4>
                  <p className="author-role">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Testimonials;
