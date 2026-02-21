import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';

const Contact = () => {
  return (
    <section className="py-20 bg-gray-50" id="contact">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-primary mb-4">Get a Free Quote</h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Ready to move your cargo? Contact us today for a customized logistics solution and a competitive quote.
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto">
          {/* Contact Info */}
          <div className="lg:w-1/3 bg-primary text-white p-8 rounded-2xl shadow-xl">
            <h3 className="text-2xl font-bold mb-6">Contact Information</h3>
            <p className="text-gray-300 mb-8">
              Fill up the form and our Team will get back to you within 24 hours.
            </p>

            <div className="space-y-6">
              <div className="flex items-start space-x-4">
                <Phone className="text-accent mt-1" size={20} />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-gray-300">+91 98765 43210</p>
                  <p className="text-gray-300">+91 12345 67890</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <Mail className="text-accent mt-1" size={20} />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-gray-300">info@rosyfortunelogistics.com</p>
                  <p className="text-gray-300">support@rosyfortunelogistics.com</p>
                </div>
              </div>
              <div className="flex items-start space-x-4">
                <MapPin className="text-accent mt-1" size={20} />
                <div>
                  <p className="font-medium">Head Office</p>
                  <p className="text-gray-300">
                    123, Logistics Park, <br />
                    Mumbai - Pune Highway, <br />
                    Navi Mumbai, Maharashtra 410206
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:w-2/3 bg-white p-8 rounded-2xl shadow-lg">
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Full Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                  <input
                    type="email"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                    placeholder="+91 98765 43210"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Service Type</label>
                  <select className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all bg-white">
                    <option>Road Freight</option>
                    <option>Ocean Freight</option>
                    <option>Air Freight</option>
                    <option>Warehousing</option>
                    <option>Other</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg border border-gray-300 focus:border-accent focus:ring-2 focus:ring-accent/20 outline-none transition-all"
                  placeholder="Tell us about your shipment details..."
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full bg-accent text-white font-bold py-4 rounded-lg hover:bg-accent-hover transition-colors shadow-lg flex items-center justify-center"
              >
                Send Message <Send size={18} className="ml-2" />
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
