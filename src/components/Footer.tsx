import React from 'react';
import { Link } from 'react-router-dom';
import { Phone, Mail, MapPin, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = () => {
  const quickLinks = [
    { name: 'Home', path: '/' },
    { name: 'Properties', path: '/properties' },
    { name: 'About Us', path: '/about' },
    { name: 'Post Property Free', path: '/post-property' }
  ];

  const propertyTypes = [
    'Apartments',
    'Villas',
    'Independent Houses',
    'Commercial Spaces',
    'Plots & Land',
    'Luxury Properties'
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
              <a href="https://linkedin.com/company/nimmametro" target="_blank" rel="noopener noreferrer" className="bg-blue-700 hover:bg-blue-800 p-2 rounded-full transition-colors">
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
                <MapPin className="w-5 h-5 text-purple-400 mt-1 flex-shrink-0" />
                <div>
                  <p className="text-gray-300">212/A, 3rd Floor, 1st Main Rd</p>
                  <p className="text-gray-300">Domlur, Stage 2, Domluru</p>
                  <p className="text-gray-300">Bengaluru, Karnataka 560071</p>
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

          </div>
        </div>

        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="text-center">
            <p className="text-gray-400 text-sm">
              © 2024 NIMMAMETRO. All rights reserved.
            </p>
          </div>
          
          {/* Watermark */}
          <div className="text-center mt-6 pt-4 border-t border-gray-800">
            <p className="text-gray-500 text-xs">
              Made with ❤️ by <a href="https://www.qikkspace.com" target="_blank" rel="noopener noreferrer" className="text-purple-400 font-medium hover:text-blue-300 transition-colors">Qikk Space</a>
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;