import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Phone, CheckCircle, ShieldCheck, Clock } from 'lucide-react';

const Hero = () => {
  return (
    <div className="relative bg-primary min-h-screen flex items-center pt-20 overflow-hidden">
      {/* Background Image with Enhanced Gradient Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1755428827884-d75ff68d2a77?auto=format&fit=crop&w=1920&q=80"
          alt="Global Logistics"
          className="w-full h-full object-cover opacity-30"
        />
        {/* Gradient Overlay for Depth and Readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary via-primary/90 to-primary/60"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-primary via-transparent to-transparent"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10 py-20">
        <div className="max-w-4xl animate-slide-up">
          {/* Trust Badge / Top Tag */}
          <div className="inline-flex items-center space-x-2 bg-accent/10 text-accent px-4 py-2 rounded-full text-sm font-bold mb-8 border border-accent/20 backdrop-blur-md">
            <ShieldCheck size={16} />
            <span>Trusted by 500+ Businesses</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-5xl md:text-7xl font-extrabold text-white leading-tight mb-6 tracking-tight">
            Reliable Logistics & <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-accent to-orange-400">
              Cargo Solutions
            </span>{' '}
            Across India
          </h1>

          {/* Subheadline */}
          <p className="text-gray-300 text-lg md:text-2xl mb-10 max-w-2xl leading-relaxed font-light">
            Experience speed, safety, and seamless nationwide delivery with India's most trusted logistics partner. We move your business forward.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-5 mb-16">
            <Link
              to="/contact"
              className="bg-accent text-white px-8 py-4 rounded-lg font-bold text-lg hover:bg-accent-hover transition-all transform hover:-translate-y-1 shadow-lg shadow-accent/30 flex items-center justify-center group"
            >
              Get a Free Quote 
              <ArrowRight className="ml-2 group-hover:translate-x-1 transition-transform" size={20} />
            </Link>
            <a
              href="tel:+919876543210"
              className="bg-white/5 backdrop-blur-md text-white border border-white/20 px-8 py-4 rounded-lg font-bold text-lg hover:bg-white/10 transition-all flex items-center justify-center group"
            >
              <Phone className="mr-2 group-hover:rotate-12 transition-transform" size={20} />
              Call Now
            </a>
          </div>

          {/* Trust Indicators / Bottom Badges */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 border-t border-white/10 pt-8">
            <div className="flex items-center space-x-3">
              <div className="bg-accent/20 p-2 rounded-full">
                <CheckCircle className="text-accent" size={20} />
              </div>
              <div>
                <p className="text-white font-bold">On-Time Delivery</p>
                <p className="text-gray-400 text-sm">Guaranteed Service</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-accent/20 p-2 rounded-full">
                <ShieldCheck className="text-accent" size={20} />
              </div>
              <div>
                <p className="text-white font-bold">100% Safe Cargo</p>
                <p className="text-gray-400 text-sm">Insured Shipments</p>
              </div>
            </div>
            <div className="flex items-center space-x-3">
              <div className="bg-accent/20 p-2 rounded-full">
                <Clock className="text-accent" size={20} />
              </div>
              <div>
                <p className="text-white font-bold">24/7 Support</p>
                <p className="text-gray-400 text-sm">Always Available</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
