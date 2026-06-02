import React from 'react';
import { Search, ClipboardList, LineChart, Sparkles, Home, Rocket } from 'lucide-react';
import './Features.css';

const featuresData = [
  { title: "Advanced Search", icon: <Search size={32} strokeWidth={1.5} />, desc: "Powerful property search with custom filters and real-time results mapping." },
  { title: "Property Fields", icon: <ClipboardList size={32} strokeWidth={1.5} />, desc: "Define and connect dynamic property fields to Elementor seamlessly." },
  { title: "SEO Optimized", icon: <LineChart size={32} strokeWidth={1.5} />, desc: "Maximize your organic traffic efficiently with our built-in SEO tools." },
  { title: "Premium Design", icon: <Sparkles size={32} strokeWidth={1.5} />, desc: "Beautifully crafted modern aesthetics with glassmorphism and smooth animations." },
  { title: "IDX/MLS Ready", icon: <Home size={32} strokeWidth={1.5} />, desc: "Integrate easily with leading IDX providers for live property syncing." },
  { title: "1-Click Demo", icon: <Rocket size={32} strokeWidth={1.5} />, desc: "Import our premium demos with a single click to jumpstart your site." }
];

const Features = () => {
  return (
    <section className="features section" id="features">
      <div className="container">
        <div className="text-center features-header">
          <h2 className="section-title">Premium Features</h2>
          <p className="section-subtitle">Everything you need to build a successful real estate website that converts visitors into leads.</p>
        </div>
        <div className="features-grid">
          {featuresData.map((f, i) => (
            <div key={i} className="feature-card glass hover-lift">
              <div className="feature-icon">{f.icon}</div>
              <h3 className="feature-title">{f.title}</h3>
              <p className="feature-desc">{f.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
export default Features;
