import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: 'About Us', path: '/about' },
    { name: 'Post Property', path: '/post-property' }
  ];

  const propertyTypes = [
    'Apartments',
    'Villas',
    'Independent Houses',
    'Commercial Spaces',
    'Plots & Land',
    'Luxury Properties'
  ];

  const locations = [
    'Whitefield',
    'Electronic City',
    'Sarjapur',
    'HSR Layout',
    'Koramangala',
    'Indiranagar'
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div>
            <div className="flex items-center mb-6">
              <img 
                src="/logo.jpeg" 
                alt="NIMMAMETRO Logo" 
                className="h-12 w-auto"
              />
            </div>
            <p className="text-gray-300 mb-6 leading-relaxed">
              Your trusted partner in finding the perfect property in Bangalore. 
              We specialize in premium residential and commercial properties.
            </p>
            <div className="flex space-x-4">
              <a href="https://facebook.com/nimmametro" target="_blank" rel="noopener noreferrer" className="bg-blue-600 hover:bg-blue-700 p-2 rounded-full transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="https://twitter.com/nimmametro" target="_blank" rel="noopener noreferrer" className="bg-blue-400 hover:bg-blue-500 p-2 rounded-full transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="https://instagram.com/nimmametro" target="_blank" rel="noopener noreferrer" className="bg-pink-600 hover:bg-pink-700 p-2 rounded-full transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="https://linkedin.com/company/nimmametro" target="_blank" rel="noopener noreferrer" className="bg-blue-800 hover:bg-blue-900 p-2 rounded-full transition-colors">
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {quickLinks.map((link, index) => (
                <li key={index}>
                  {link.path.startsWith('#') ? (
                    <a href={link.path} className="text-gray-300 hover:text-white transition-colors">
                      {link.name}
                    </a>
                  ) : (
                    <Link to={link.path} className="text-gray-300 hover:text-white transition-colors">
                      {link.name}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Property Types */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Property Types</h4>
            <ul className="space-y-3">
              {propertyTypes.map((type, index) => (
                <li key={index}>
                  <a href="#" className="text-gray-300 hover:text-white transition-colors">
                    {type}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-6">Contact Info</h4>
            <div className="space-y-4">
              <div className="flex items-start space-x-3">
                <MapPin className="w-5 h-5 text-blue-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">123 MG Road</p>
                  <p className="text-gray-300">Bangalore, Karnataka 560001</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="w-5 h-5 text-green-400 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">+91 89510 09430</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="w-5 h-5 text-red-400 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">info@nimmametro.com</p>
                  <p className="text-gray-300">sales@nimmametro.com</p>
                </div>
              </div>
            </div>

            <div className="mt-6">
              <h5 className="font-semibold mb-3">Popular Locations</h5>
              <div className="flex flex-wrap gap-2">
                {locations.map((location, index) => (
                  <span
                    key={index}
                    className="bg-gray-800 text-gray-300 px-3 py-1 rounded-full text-sm hover:bg-gray-700 cursor-pointer transition-colors"
                  >
                    {location}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-between items-center">
            <p className="text-gray-400 text-sm">
              © 2024 NIMMAMETRO. All rights reserved.
            </p>
            <div className="flex space-x-6 mt-4 md:mt-0">
              <a href="/privacy-policy" className="text-gray-400 hover:text-white text-sm transition-colors">
                Privacy Policy
              </a>
              <a href="/terms-of-service" className="text-gray-400 hover:text-white text-sm transition-colors">
                Terms of Service
              </a>
              <a href="/cookie-policy" className="text-gray-400 hover:text-white text-sm transition-colors">
                Cookie Policy
              </a>
            </div>
          </div>
          
          {/* Watermark */}
          <div className="text-center mt-6 pt-4 border-t border-gray-800">
            <p className="text-gray-500 text-xs">
              Made with ❤️ by <a href="https://www.qikkspace.com" target="_blank" rel="noopener noreferrer" className="text-blue-400 font-medium hover:text-blue-300 transition-colors">Qikk Space</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;