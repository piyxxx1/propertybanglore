import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, Phone, Mail } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Top bar */}
      <div className="bg-purple-900 text-white py-1">
        <div className="container mx-auto px-4">
          {/* Desktop view */}
          <div className="hidden md:flex justify-between items-center text-sm">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-1">
                <Phone className="w-4 h-4" />
                <span>+91 89510 09430</span>
              </div>
              <div className="flex items-center space-x-1">
                <Mail className="w-4 h-4" />
                <span>info@nimmametro.com</span>
              </div>
            </div>
            <div className="text-sm">
              Bangalore's Trusted Property Partner
            </div>
          </div>
          
          {/* Mobile view */}
          <div className="md:hidden">
            <div className="flex flex-col space-y-2 text-center">
              <div className="flex items-center justify-center space-x-1">
                <Phone className="w-4 h-4" />
                <span className="text-sm">+91 89510 09430</span>
              </div>
              <div className="flex items-center justify-center space-x-1">
                <Mail className="w-4 h-4" />
                <span className="text-sm">info@nimmametro.com</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main header */}
      <div className="container mx-auto px-4 py-2">
        <div className="flex justify-between items-center">
          <div className="flex items-center">
            <img 
              src="/logo.jpeg" 
              alt="NIMMAMETRO Logo" 
              className="h-12 w-auto"
            />
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center space-x-6">
            <Link to="/" className="text-gray-700 hover:text-purple-900 font-medium transition-colors">
              Home
            </Link>
            <Link to="/properties?type=buy" className="text-gray-700 hover:text-purple-900 font-medium transition-colors">
              Buy
            </Link>
            <Link to="/properties?type=rent" className="text-gray-700 hover:text-purple-900 font-medium transition-colors">
              Rent
            </Link>
            <Link to="/about" className="text-gray-700 hover:text-purple-900 font-medium transition-colors">
              About
            </Link>
            <Link to="/post-property" className="bg-purple-900 text-white px-4 py-2 rounded-lg hover:bg-purple-800 transition-colors text-sm">
              Post Property Free
            </Link>
          </nav>

          {/* Mobile Navigation */}
          <div className="md:hidden flex items-center space-x-3">
            <Link to="/post-property" className="bg-purple-900 text-white px-3 py-2 rounded-lg hover:bg-purple-800 transition-colors text-xs">
              Post Property Free
            </Link>
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-2 pb-2 border-t pt-2">
            <div className="flex flex-col space-y-3">
              <Link to="/" className="text-gray-700 hover:text-purple-900 font-medium">
                Home
              </Link>
              <Link to="/properties?type=buy" className="text-gray-700 hover:text-purple-900 font-medium">
                Buy
              </Link>
              <Link to="/properties?type=rent" className="text-gray-700 hover:text-purple-900 font-medium">
                Rent
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-purple-900 font-medium">
                About
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;