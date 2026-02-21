import React from 'react';
import Contact from '../components/Contact';

const ContactPage = () => {
  return (
    <>
      <div className="bg-primary py-20 text-center text-white">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Contact Us</h1>
        <p className="text-xl text-gray-300">Get in touch for quotes, support, and inquiries</p>
      </div>
      <Contact />
    </>
  );
};

export default ContactPage;
