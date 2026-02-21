import React from 'react';
import { Truck, Ship, Plane, Package, ArrowRight } from 'lucide-react';

const Services = () => {
  const services = [
    {
      icon: <Truck size={48} className="text-accent" />,
      title: 'Road Freight',
      description: 'Reliable nationwide trucking services for full truckload (FTL) and less-than-truckload (LTL) shipments.',
      image: 'https://images.unsplash.com/photo-1635774152029-17bf0a3e1cb4?auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: <Ship size={48} className="text-accent" />,
      title: 'Ocean Freight',
      description: 'Cost-effective sea cargo solutions for international trade, including FCL and LCL options.',
      image: 'https://images.unsplash.com/photo-1755428827884-d75ff68d2a77?auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: <Plane size={48} className="text-accent" />,
      title: 'Air Freight',
      description: 'Express air cargo services for time-sensitive shipments to major global destinations.',
      image: 'https://images.unsplash.com/photo-1739863305982-f7354315b2bd?auto=format&fit=crop&w=800&q=80',
    },
    {
      icon: <Package size={48} className="text-accent" />,
      title: 'Warehousing',
      description: 'Secure storage and distribution centers equipped with modern inventory management systems.',
      image: 'https://images.unsplash.com/photo-1768796373360-95d80c5830fb?auto=format&fit=crop&w=800&q=80',
    },
  ];

  return (
    <section className="py-20 bg-gray-50" id="services">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Logistics Solutions</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Comprehensive supply chain solutions tailored to your business needs. We handle everything from pickup to final delivery.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {services.map((service, index) => (
            <div key={index} className="bg-white rounded-xl shadow-lg overflow-hidden hover:shadow-xl transition-shadow group">
              <div className="h-48 overflow-hidden">
                <img
                  src={service.image}
                  alt={service.title}
                  className="w-full h-full object-cover transform group-hover:scale-110 transition-transform duration-500"
                />
              </div>
              <div className="p-6">
                <div className="mb-4">{service.icon}</div>
                <h3 className="text-xl font-bold text-primary mb-2">{service.title}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">
                  {service.description}
                </p>
                <a href="#" className="text-accent font-semibold flex items-center hover:text-accent-hover transition-colors">
                  Learn More <ArrowRight size={16} className="ml-1" />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
