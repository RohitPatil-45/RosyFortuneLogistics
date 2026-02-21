import React from 'react';
import { Target, Eye, ShieldCheck, Users, Zap, Award, TrendingUp, Truck, CheckCircle } from 'lucide-react';
import Contact from '../components/Contact';
import Stats from '../components/Stats';

const AboutPage = () => {
  return (
    <div className="pt-16">
      {/* Hero Section */}
      <div className="relative bg-primary py-24 text-center text-white overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20">
          <img 
            src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&q=80" 
            alt="Logistics Warehouse" 
            className="w-full h-full object-cover"
          />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">About Rosy Fortune Logistics</h1>
          <p className="text-xl text-gray-300 max-w-2xl mx-auto">
            Building trust through reliable, efficient, and innovative logistics solutions since 2010.
          </p>
        </div>
      </div>

      {/* Company Overview */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="flex flex-col lg:flex-row items-center gap-12">
            <div className="lg:w-1/2">
              <img
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&q=80"
                alt="Corporate Team"
                className="rounded-2xl shadow-2xl w-full object-cover h-[400px]"
              />
            </div>
            <div className="lg:w-1/2">
              <h4 className="text-accent font-bold uppercase tracking-wider mb-2">Who We Are</h4>
              <h2 className="text-3xl md:text-4xl font-bold text-primary mb-6">
                Driving Excellence in <br /> Indian Logistics
              </h2>
              <p className="text-gray-600 mb-6 leading-relaxed">
                Rosy Fortune Logistics is a premier logistics and supply chain management company headquartered in Mumbai, India. Founded with a vision to simplify transportation for businesses, we have grown into a trusted partner for over 500 companies across the nation.
              </p>
              <p className="text-gray-600 mb-6 leading-relaxed">
                We combine industry expertise with cutting-edge technology to deliver seamless logistics solutions. Whether it's road transport, warehousing, or cold chain logistics, our team is dedicated to ensuring your goods move safely and efficiently.
              </p>
              <div className="grid grid-cols-2 gap-4">
                {['Pan-India Network', 'ISO 9001:2015 Certified', 'Modern Fleet', '24/7 Support'].map((item, index) => (
                  <div key={index} className="flex items-center space-x-2">
                    <CheckCircle className="text-accent flex-shrink-0" size={20} />
                    <span className="text-gray-700 font-medium">{item}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="py-20 bg-gray-50">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-2xl shadow-lg border-l-4 border-accent">
              <div className="bg-accent/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Target className="text-accent" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Mission</h3>
              <p className="text-gray-600 leading-relaxed">
                To provide reliable, innovative, and cost-effective logistics solutions that empower businesses to reach their full potential. We strive to exceed customer expectations through operational excellence and a commitment to safety.
              </p>
            </div>
            <div className="bg-white p-10 rounded-2xl shadow-lg border-l-4 border-primary">
              <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-6">
                <Eye className="text-primary" size={32} />
              </div>
              <h3 className="text-2xl font-bold text-primary mb-4">Our Vision</h3>
              <p className="text-gray-600 leading-relaxed">
                To be India's most trusted and preferred logistics partner, known for our integrity, technological leadership, and sustainable practices that contribute to the nation's growth.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 bg-primary text-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Core Values</h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              These principles guide every decision we make and every shipment we handle.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: ShieldCheck, title: 'Integrity', desc: 'We conduct business with the highest ethical standards and transparency.' },
              { icon: Users, title: 'Customer Focus', desc: 'Your success is our priority. We go the extra mile to serve you.' },
              { icon: Zap, title: 'Innovation', desc: 'We embrace technology to improve efficiency and service quality.' },
              { icon: Award, title: 'Excellence', desc: 'We are committed to delivering the best in everything we do.' },
            ].map((value, index) => (
              <div key={index} className="bg-white/5 p-8 rounded-xl backdrop-blur-sm border border-white/10 hover:bg-white/10 transition-colors">
                <value.icon className="text-accent mb-6" size={40} />
                <h3 className="text-xl font-bold mb-3">{value.title}</h3>
                <p className="text-gray-400 text-sm leading-relaxed">{value.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Stats Section Reuse */}
      <Stats />

      {/* Our Journey */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Our Growth Journey</h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              From humble beginnings to a nationwide network, here is our story.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto">
            {[
              { year: '2010', title: 'Inception', desc: 'Started operations in Mumbai with a fleet of 2 trucks.' },
              { year: '2012', title: 'First Warehouse', desc: 'Opened our first 10,000 sq. ft. warehouse in Bhiwandi.' },
              { year: '2015', title: 'Regional Expansion', desc: 'Expanded services to Gujarat and Karnataka.' },
              { year: '2018', title: 'Cold Chain Launch', desc: 'Introduced temperature-controlled logistics for pharma and food.' },
              { year: '2020', title: 'Tech Integration', desc: 'Launched real-time tracking app for clients.' },
              { year: '2023', title: 'National Presence', desc: 'Reached 100+ cities with a fleet of 150+ vehicles.' },
            ].map((milestone, index) => (
              <div key={index} className="flex gap-6 mb-8 last:mb-0 group">
                <div className="flex flex-col items-center">
                  <div className="w-12 h-12 rounded-full bg-accent text-white flex items-center justify-center font-bold shadow-lg z-10 group-hover:scale-110 transition-transform">
                    <TrendingUp size={20} />
                  </div>
                  {index !== 5 && <div className="w-0.5 h-full bg-gray-200 mt-2"></div>}
                </div>
                <div className="pb-8 pt-2">
                  <span className="text-accent font-bold text-lg block mb-1">{milestone.year}</span>
                  <h3 className="text-xl font-bold text-primary mb-2">{milestone.title}</h3>
                  <p className="text-gray-600">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <Contact />
    </div>
  );
};

export default AboutPage;
