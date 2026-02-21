import React from 'react';
import { CheckCircle } from 'lucide-react';

const About = () => {
  return (
    <section className="py-20 bg-white" id="about">
      <div className="container mx-auto px-4">
        <div className="flex flex-col lg:flex-row items-center gap-12">
          {/* Image Side */}
          <div className="lg:w-1/2 relative">
            <div className="relative rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1768796371288-cdaef06ce684?auto=format&fit=crop&w=800&q=80"
                alt="Rosy Fortune Logistics Team"
                className="w-full h-full object-cover"
              />
              <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-8">
                <div className="text-white">
                  <p className="text-4xl font-bold text-accent mb-1">15+</p>
                  <p className="font-medium">Years of Excellence</p>
                </div>
              </div>
            </div>
            {/* Decorative Element */}
            <div className="absolute -z-10 top-10 -right-10 w-full h-full bg-gray-100 rounded-2xl hidden lg:block"></div>
          </div>

          {/* Content Side */}
          <div className="lg:w-1/2">
            <h4 className="text-accent font-bold uppercase tracking-wider mb-2">About Rosy Fortune Logistics</h4>
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6 leading-tight">
              Your Trusted Partner in <br />
              Supply Chain Management
            </h2>
            <p className="text-gray-600 mb-6 leading-relaxed">
              Founded in 2010, Rosy Fortune Logistics has grown from a small local transport company to a leading logistics provider in India. We specialize in providing end-to-end supply chain solutions that help businesses optimize their operations and reduce costs.
            </p>
            <p className="text-gray-600 mb-8 leading-relaxed">
              Our mission is to deliver excellence through innovation, reliability, and customer-centric services. With a dedicated team and a modern fleet, we ensure your cargo reaches its destination safely and on time.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
              {[
                'Pan-India Network',
                '24/7 Customer Support',
                'Real-time Tracking',
                'Customized Solutions',
                'Experienced Team',
                'Cost-Effective',
              ].map((item, index) => (
                <div key={index} className="flex items-center space-x-2">
                  <CheckCircle className="text-accent flex-shrink-0" size={20} />
                  <span className="text-gray-700 font-medium">{item}</span>
                </div>
              ))}
            </div>

            <button className="bg-primary text-white px-8 py-3 rounded-lg font-semibold hover:bg-primary-light transition-colors shadow-lg">
              Read Our Story
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
