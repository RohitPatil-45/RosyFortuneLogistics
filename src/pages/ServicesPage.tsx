import React from 'react';
import { Truck, Ship, Plane, Package, ArrowRight, CheckCircle, Thermometer, Network } from 'lucide-react';
import Contact from '../components/Contact';

const ServicesPage = () => {
  const services = [
    {
      id: 'road-freight',
      title: 'Road Freight Services',
      icon: <Truck className="text-accent" size={40} />,
      description: 'Our extensive road network covers every corner of India. We offer reliable Full Truck Load (FTL) and Less than Truck Load (LTL) services with real-time tracking.',
      features: [
        'Nationwide Coverage (100+ Cities)',
        'GPS-Enabled Fleet for Real-Time Tracking',
        'Express Delivery Options',
        'Specialized Fleet for ODC (Over Dimensional Cargo)'
      ],
      industries: ['Manufacturing', 'Retail', 'Construction', 'Automotive'],
      image: 'https://images.unsplash.com/photo-1601584115197-04ecc0da31d7?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'ocean-freight',
      title: 'Ocean Freight Solutions',
      icon: <Ship className="text-accent" size={40} />,
      description: 'Connect your business to global markets with our cost-effective ocean freight services. We handle FCL, LCL, and project cargo with expertise in customs clearance.',
      features: [
        'FCL (Full Container Load) & LCL (Less than Container Load)',
        'Door-to-Door International Shipping',
        'Customs Brokerage & Documentation',
        'Port-to-Port Connectivity'
      ],
      industries: ['Import/Export', 'Textiles', 'Heavy Machinery', 'Commodities'],
      image: 'https://images.unsplash.com/photo-1494412651409-ae1c40159242?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'air-freight',
      title: 'Air Cargo Services',
      icon: <Plane className="text-accent" size={40} />,
      description: 'When time is critical, our air freight solutions ensure your cargo reaches its destination fast. We partner with leading airlines for priority handling.',
      features: [
        'Express & Priority Shipping',
        'Charter Services for Urgent Cargo',
        'Door-to-Airport & Door-to-Door',
        'Dangerous Goods Handling'
      ],
      industries: ['Pharmaceuticals', 'Electronics', 'Perishables', 'Fashion'],
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800' // Placeholder, need better plane image
    },
    {
      id: 'warehousing',
      title: 'Warehousing & Distribution',
      icon: <Package className="text-accent" size={40} />,
      description: 'Optimize your inventory with our modern warehousing solutions. We offer secure storage, order fulfillment, and distribution services across key hubs.',
      features: [
        'Strategic Locations near Ports & Highways',
        'WMS (Warehouse Management System) Integration',
        'Pick & Pack Services',
        '24/7 Security & Surveillance'
      ],
      industries: ['E-commerce', 'FMCG', 'Consumer Electronics', 'Retail'],
      image: 'https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'cold-chain',
      title: 'Cold Chain Logistics',
      icon: <Thermometer className="text-accent" size={40} />,
      description: 'Maintain the integrity of your temperature-sensitive products with our advanced cold chain infrastructure. We ensure strict temperature control from pickup to delivery.',
      features: [
        'Refrigerated Trucks (Reefers)',
        'Temperature-Controlled Warehousing',
        'Data Loggers for Temperature Monitoring',
        'Compliance with Food & Pharma Safety Standards'
      ],
      industries: ['Food & Beverage', 'Pharmaceuticals', 'Biotech', 'Agriculture'],
      image: 'https://images.unsplash.com/photo-1621955964441-c173e01c135b?auto=format&fit=crop&q=80&w=800'
    },
    {
      id: 'supply-chain',
      title: 'Supply Chain Consulting',
      icon: <Network className="text-accent" size={40} />,
      description: 'Transform your supply chain into a competitive advantage. Our experts analyze your operations to reduce costs, improve efficiency, and enhance visibility.',
      features: [
        'Network Optimization',
        'Inventory Planning',
        'Vendor Management',
        'Process Re-engineering'
      ],
      industries: ['All Industries', 'Startups', 'Enterprise'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=800'
    }
  ];

  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="relative bg-primary py-24 text-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1578575437130-527eed3abbec?auto=format&fit=crop&q=80&w=1600" 
            alt="Logistics Operations" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">Our Services</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            End-to-end logistics solutions designed to drive your business growth.
          </p>
        </div>
      </div>

      {/* Services List */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="space-y-24">
            {services.map((service, index) => (
              <div key={service.id} className={`flex flex-col ${index % 2 === 1 ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12`}>
                {/* Image Side */}
                <div className="lg:w-1/2 w-full">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl group h-[400px]">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-8">
                      <p className="text-white font-medium">Trusted by leaders in {service.industries.join(', ')}</p>
                    </div>
                  </div>
                </div>

                {/* Content Side */}
                <div className="lg:w-1/2 w-full">
                  <div className="flex items-center gap-4 mb-4">
                    <div className="p-3 bg-white rounded-lg shadow-md">
                      {service.icon}
                    </div>
                    <h2 className="text-3xl font-bold text-primary">{service.title}</h2>
                  </div>
                  
                  <p className="text-gray-600 text-lg mb-8 leading-relaxed">
                    {service.description}
                  </p>

                  <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 mb-8">
                    <h4 className="font-bold text-primary mb-4 uppercase text-sm tracking-wider">Key Benefits</h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {service.features.map((feature, idx) => (
                        <div key={idx} className="flex items-start gap-2">
                          <CheckCircle className="text-accent mt-1 flex-shrink-0" size={16} />
                          <span className="text-gray-700 text-sm">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <h4 className="font-bold text-gray-500 mb-3 uppercase text-xs tracking-wider">Industries Served</h4>
                    <div className="flex flex-wrap gap-2">
                      {service.industries.map((industry, idx) => (
                        <span key={idx} className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm font-medium">
                          {industry}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-primary text-white text-center">
        <div className="container mx-auto px-4">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">Need a Customized Solution?</h2>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto mb-8">
            Our logistics experts can design a supply chain strategy tailored to your specific business requirements.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <a href="/contact" className="bg-accent hover:bg-accent-hover text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors shadow-lg inline-flex items-center justify-center">
              Request a Consultation <ArrowRight className="ml-2" size={20} />
            </a>
            <a href="tel:+919876543210" className="bg-transparent border-2 border-white hover:bg-white hover:text-primary text-white px-8 py-4 rounded-lg font-bold text-lg transition-colors inline-flex items-center justify-center">
              Call Us Now
            </a>
          </div>
        </div>
      </section>

      <Contact />
    </div>
  );
};

export default ServicesPage;
