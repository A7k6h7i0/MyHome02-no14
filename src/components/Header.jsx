import React from 'react';
import './Header.css';

const Header = () => {
  return (
    <header className="header">
      <div className="container flex items-center justify-between">
        <div className="logo flex items-center gap-4">
          <div className="logo-icon">M</div>
          <span className="logo-text">MyHome</span>
        </div>
        <nav className="nav flex items-center gap-8">
          <ul className="flex items-center gap-8">
            <li><a href="#elementor" className="hover-lift">Elementor</a></li>
            <li><a href="#listings" className="hover-lift">Listings</a></li>
            <li><a href="#features" className="hover-lift">Premium Features</a></li>
            <li><a href="#idx" className="hover-lift">IDX/MLS</a></li>
          </ul>
          <button className="btn btn-primary btn-sm">Buy MyHome</button>
        </nav>
      </div>
    </header>
  );
};
export default Header;
