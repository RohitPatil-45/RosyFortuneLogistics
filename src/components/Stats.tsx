import React from 'react';

const Stats = () => {
  const stats = [
    { number: '10+', label: 'Years Experience' },
    { number: '5000+', label: 'Shipments Delivered' },
    { number: '120+', label: 'Cities Covered' },
    { number: '500+', label: 'Happy Clients' },
  ];

  return (
    <section className="bg-primary py-16 text-white relative overflow-hidden">
      {/* Decorative Background Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
        <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-accent rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center divide-y md:divide-y-0 md:divide-x divide-white/10">
          {stats.map((stat, index) => (
            <div key={index} className="p-4 animate-fade-in">
              <div className="text-4xl md:text-5xl font-extrabold text-accent mb-2 font-sans tracking-tight">
                {stat.number}
              </div>
              <div className="text-gray-300 font-medium text-lg uppercase tracking-wide">
                {stat.label}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
