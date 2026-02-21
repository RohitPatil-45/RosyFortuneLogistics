import React from 'react';
import { Star, Quote } from 'lucide-react';

const testimonials = [
  {
    name: 'Rahul Sharma',
    role: 'CEO, TechExports India',
    image: 'https://public.youware.com/users-website-assets/prod/affa5156-eb36-424b-ac5d-52a22a664bf5/d5191034312b4b6abc4650cd6c762e3d',
    text: 'Rosy Fortune Logistics has transformed our supply chain. Their timely deliveries and professional handling are unmatched in the industry.',
    rating: 5,
  },
  {
    name: 'Anita Desai',
    role: 'Operations Head, RetailGiant',
    image: 'https://public.youware.com/users-website-assets/prod/affa5156-eb36-424b-ac5d-52a22a664bf5/99bad9e203fe4b039672a72f533e47ac',
    text: 'Reliable, efficient, and cost-effective. We have been working with them for 5 years and they never disappoint us.',
    rating: 5,
  },
  {
    name: 'Vikram Singh',
    role: 'Director, AgroFoods Ltd',
    image: 'https://public.youware.com/users-website-assets/prod/affa5156-eb36-424b-ac5d-52a22a664bf5/1f8395e2102f412b95af9c1847d94ea1',
    text: 'Their cold chain solutions are perfect for our perishable goods. Highly recommended for any business needing reliable logistics.',
    rating: 5,
  },
  {
    name: 'Rajesh Patel',
    role: 'Supply Chain Mgr, Gujarat Textiles',
    image: 'https://public.youware.com/users-website-assets/prod/affa5156-eb36-424b-ac5d-52a22a664bf5/0101402c587f43eea26e24f25fce515c',
    text: 'Excellent service for bulk cargo. The tracking system is very helpful and the staff is always responsive to our needs.',
    rating: 4,
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Trusted by Businesses</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            We take pride in delivering exceptional service. Here's what our partners have to say about their experience with Rosy Fortune Logistics.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial, index) => (
            <div 
              key={index} 
              className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow duration-300 border border-gray-100 flex flex-col"
            >
              <div className="flex items-center mb-4">
                <div className="flex text-accent">
                  {[...Array(5)].map((_, i) => (
                    <Star 
                      key={i} 
                      size={16} 
                      fill={i < testimonial.rating ? "currentColor" : "none"} 
                      className={i < testimonial.rating ? "text-accent" : "text-gray-300"}
                    />
                  ))}
                </div>
              </div>
              
              <div className="mb-6 flex-grow">
                <Quote size={24} className="text-primary/20 mb-2" />
                <p className="text-gray-600 italic text-sm leading-relaxed">"{testimonial.text}"</p>
              </div>
              
              <div className="flex items-center mt-auto pt-4 border-t border-gray-100">
                <div className="w-10 h-10 rounded-full bg-gray-200 overflow-hidden mr-3">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name} 
                    className="w-full h-full object-cover"
                  />
                </div>
                <div>
                  <p className="font-bold text-primary text-sm">{testimonial.name}</p>
                  <p className="text-xs text-gray-500">{testimonial.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
