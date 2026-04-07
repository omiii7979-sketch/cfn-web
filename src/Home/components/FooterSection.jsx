import React from 'react';
import { Mail, MessageCircle, Navigation, Camera } from 'lucide-react';

export default function FooterSection() {
  return (
    <footer className="bg-[#3b5998] text-white pt-15 px-10 pb-5">
      <div className="flex justify-between mx-auto mb-10 gap-10 max-md:flex-col">
        <div className="flex-1">
          <h2 className="text-white font-semibold text-2xl mb-4">JobFinder</h2>
          <p className="text-white/80 text-sm mb-5 leading-relaxed">Find your next big opportunity with us. We connect talent with the best companies.</p>
          <div className="flex gap-4">
            <Mail size={20} />
            <MessageCircle size={20} />
            <Navigation size={20} />
            <Camera size={20} />
          </div>
        </div>
        <div className="flex-2 flex justify-between">
          <div>
            <h4 className="text-white font-semibold mb-5">Quick Links</h4>
            <ul className="list-none">
              <li className="mb-2.5 text-white/80 text-sm cursor-pointer hover:text-white">Home</li>
              <li className="mb-2.5 text-white/80 text-sm cursor-pointer hover:text-white">Jobs</li>
              <li className="mb-2.5 text-white/80 text-sm cursor-pointer hover:text-white">Companies</li>
              <li className="mb-2.5 text-white/80 text-sm cursor-pointer hover:text-white">Pricing</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-5">Resources</h4>
            <ul className="list-none">
              <li className="mb-2.5 text-white/80 text-sm cursor-pointer hover:text-white">Blog</li>
              <li className="mb-2.5 text-white/80 text-sm cursor-pointer hover:text-white">Help Center</li>
              <li className="mb-2.5 text-white/80 text-sm cursor-pointer hover:text-white">Guidelines</li>
              <li className="mb-2.5 text-white/80 text-sm cursor-pointer hover:text-white">Contact Us</li>
            </ul>
          </div>
          <div>
            <h4 className="text-white font-semibold mb-5">Newsletter</h4>
            <p className="text-white/80 text-sm">Subscribe to our newsletter for latest updates.</p>
            <div className="flex mt-4">
              <input type="email" placeholder="Enter your email" className="px-4 py-2.5 border-none rounded-l-full outline-none" />
              <button className="px-5 py-2.5 bg-gray-800 text-white border-none rounded-r-full cursor-pointer">Subscribe</button>
            </div>
          </div>
        </div>
      </div>
      <div className="mx-auto pt-5 border-t border-white/20 flex justify-between text-sm text-white/80">
        <p>&copy; 2026 JobFinder. All rights reserved.</p>
        <div className="flex gap-5">
          <span>Terms of Service</span>
          <span>Privacy Policy</span>
        </div>
      </div>
    </footer>
  );
}
