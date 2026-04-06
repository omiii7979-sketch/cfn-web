import React from 'react';
import { Mail, MessageCircle, Navigation, Camera } from 'lucide-react';
import '../Home.css';

export default function FooterSection() {
  return (
    <footer className="footer-section">
      <div className="footer-content">
        <div className="footer-brand">
          <h2>JobFinder</h2>
          <p>Find your next big opportunity with us. We connect talent with the best companies.</p>
          <div className="social-links">
             <Mail size={20} />
             <MessageCircle size={20} />
             <Navigation size={20} />
             <Camera size={20} />
          </div>
        </div>
        <div className="footer-links">
          <div>
             <h4>Quick Links</h4>
             <ul>
               <li>Home</li>
               <li>Jobs</li>
               <li>Companies</li>
               <li>Pricing</li>
             </ul>
          </div>
          <div>
             <h4>Resources</h4>
             <ul>
               <li>Blog</li>
               <li>Help Center</li>
               <li>Guidelines</li>
               <li>Contact Us</li>
             </ul>
          </div>
          <div>
             <h4>Newsletter</h4>
             <p>Subscribe to our newsletter for latest updates.</p>
             <div className="newsletter-input">
               <input type="email" placeholder="Enter your email" />
               <button>Subscribe</button>
             </div>
          </div>
        </div>
      </div>
      <div className="footer-bottom">
        <p>&copy; 2026 JobFinder. All rights reserved.</p>
        <div className="bottom-links">
           <span>Terms of Service</span>
           <span>Privacy Policy</span>
        </div>
      </div>
    </footer>
  );
}
