import React from 'react';
import './Hero.css';

const Hero = () => {
  return (
    <section className="hero">
      <div className="hero-bg"></div>
      <div className="container flex flex-col items-center justify-center text-center hero-content">
        <div className="hero-badge">✨ V4 Just Released</div>
        <h1 className="hero-title">
          Real Estate WordPress Theme<br/>
          <span className="text-gradient">with IDX/MLS Integration</span>
        </h1>
        <p className="hero-subtitle">
          Premium real estate WordPress theme with advanced property search, custom fields, SEO tools, and optional IDX Broker integration. Built for agents and developers.
        </p>
        <div className="hero-actions flex items-center gap-4">
          <button className="btn btn-primary">Explore Features</button>
          <button className="btn glass">View Demo</button>
        </div>
      </div>
    </section>
  );
};
export default Hero;
