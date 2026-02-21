import React from 'react';
import { Link } from 'react-router-dom';
import { Truck, Facebook, Twitter, Linkedin, Instagram, ChevronRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-primary text-white pt-16 pb-8">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Company Info */}
          <div>
            <Link to="/" className="flex items-center space-x-2 text-white font-bold text-2xl mb-6">
              <div className="bg-accent p-2 rounded-lg text-white">
                <Truck size={24} />
              </div>
              <span>Rosy Fortune<span className="text-accent">Logistics</span></span>
            </Link>
            <p className="text-gray-400 mb-6 leading-relaxed">
              Your reliable partner for seamless logistics solutions. We connect businesses globally with efficiency and trust.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent transition-colors">
                <Linkedin size={20} />
              </a>
              <a href="#" className="bg-white/10 p-2 rounded-full hover:bg-accent transition-colors">
                <Instagram size={20} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-bold mb-6">Quick Links</h3>
            <ul className="space-y-3">
              {['Home', 'About Us', 'Services', 'Contact', 'Track Shipment', 'Careers'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-gray-400 hover:text-accent transition-colors flex items-center">
                    <ChevronRight size={16} className="mr-2" /> {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h3 className="text-xl font-bold mb-6">Our Services</h3>
            <ul className="space-y-3">
              {['Road Freight', 'Ocean Freight', 'Air Freight', 'Warehousing', 'Supply Chain', 'Packaging'].map((item) => (
                <li key={item}>
                  <Link to="#" className="text-gray-400 hover:text-accent transition-colors flex items-center">
                    <ChevronRight size={16} className="mr-2" /> {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-bold mb-6">Newsletter</h3>
            <p className="text-gray-400 mb-4">Subscribe to get the latest news and updates.</p>
            <form className="flex flex-col space-y-3">
              <input
                type="email"
                placeholder="Your Email Address"
                className="bg-white/10 border border-white/20 rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-accent"
              />
              <button className="bg-accent text-white font-bold py-3 rounded-lg hover:bg-accent-hover transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-gray-500 text-sm">
          <p>&copy; {new Date().getFullYear()} Rosy Fortune Logistics. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
