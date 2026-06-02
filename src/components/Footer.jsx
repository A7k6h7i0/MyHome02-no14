import React from 'react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content flex justify-between items-center">
          <div className="footer-logo flex items-center gap-4">
             <div className="logo-icon">M</div>
             <span className="logo-text">MyHome</span>
          </div>
          <ul className="footer-links flex items-center gap-8">
            <li><a href="#" className="hover-lift">Privacy Policy</a></li>
            <li><a href="#" className="hover-lift">Terms of Service</a></li>
            <li><a href="#" className="hover-lift">Contact Support</a></li>
          </ul>
        </div>
        <div className="footer-bottom flex justify-between items-center">
           <p>&copy; {new Date().getFullYear()} MyHome Theme Clone. Developed for demo purposes.</p>
           <div className="social-links flex items-center gap-4">
             <a href="#" className="hover-lift">FB</a>
             <a href="#" className="hover-lift">TW</a>
             <a href="#" className="hover-lift">IG</a>
           </div>
        </div>
      </div>
    </footer>
  );
};
export default Footer;
