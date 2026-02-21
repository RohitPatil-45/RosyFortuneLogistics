import React from 'react';
import { Clock, MapPin, ShieldCheck, Wallet, Headphones, TrendingUp } from 'lucide-react';

const WhyChooseUs = () => {
  const features = [
    {
      icon: <Clock size={32} className="text-white" />,
      title: 'On-Time Delivery',
      description: 'We value your time. Our optimized routes and efficient fleet management ensure your cargo arrives exactly when promised.',
    },
    {
      icon: <MapPin size={32} className="text-white" />,
      title: 'Nationwide Network',
      description: 'From metro cities to remote locations, our extensive network covers every corner of India with seamless connectivity.',
    },
    {
      icon: <ShieldCheck size={32} className="text-white" />,
      title: 'Secure Cargo Handling',
      description: 'Your goods are safe with us. We use advanced tracking and secure packaging to prevent any damage or loss during transit.',
    },
    {
      icon: <Wallet size={32} className="text-white" />,
      title: 'Competitive Pricing',
      description: 'Premium logistics services at market-leading rates. No hidden charges, just transparent and affordable pricing.',
    },
    {
      icon: <Headphones size={32} className="text-white" />,
      title: '24/7 Customer Support',
      description: 'Our dedicated support team is always available to answer your queries and provide real-time updates on your shipments.',
    },
    {
      icon: <TrendingUp size={32} className="text-white" />,
      title: 'Scalable Solutions',
      description: 'Whether you are a startup or an enterprise, our logistics solutions scale with your business growth.',
    },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h4 className="text-accent font-bold uppercase tracking-wider mb-2">Why Choose Us</h4>
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">
            The Rosy Fortune Logistics Advantage
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We don't just move goods; we deliver promises. Here is why hundreds of businesses trust us with their supply chain.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index} 
              className="bg-gray-50 p-8 rounded-xl hover:shadow-xl transition-all duration-300 border border-gray-100 group hover:-translate-y-1"
            >
              <div className="bg-primary w-16 h-16 rounded-lg flex items-center justify-center mb-6 group-hover:bg-accent transition-colors duration-300 shadow-lg">
                {feature.icon}
              </div>
              <h3 className="text-xl font-bold text-primary mb-3 group-hover:text-accent transition-colors">
                {feature.title}
              </h3>
              <p className="text-gray-600 leading-relaxed">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
