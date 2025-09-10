import React from 'react';
import { Link } from 'react-router-dom';
import { MapPin, Bed, Bath, Square, Heart, Phone, Eye, MessageCircle } from 'lucide-react';

interface Property {
  id: number;
  title: string;
  location: string;
  price: string;
  image: string;
  bedrooms: number;
  bathrooms: number;
  area: string;
  type: string;
  status: 'approved' | 'pending';
  featured?: boolean;
  propertyType?: 'buy' | 'rent';
}

interface PropertyCardProps {
  property: Property;
}

const PropertyCard: React.FC<PropertyCardProps> = ({ property }) => {
  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const message = `Hi! I'm interested in this property:
    
🏠 *${property.title}*
📍 Location: ${property.location}
💰 Price: ${property.price}
🏠 Type: ${property.type}
🛏️ Bedrooms: ${property.bedrooms}
🚿 Bathrooms: ${property.bathrooms}
📐 Area: ${property.area}
${property.propertyType === 'rent' ? '🏠 Property Type: For Rent' : '🏠 Property Type: For Sale'}

Please provide more details about this property.`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.link/g7cmec?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
  };

  const handleCallClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    // Open phone dialer with the contact number
    window.open('tel:+918951009430', '_self');
  };

  return (
    <div className="block">
      <div className="bg-white rounded-lg shadow-lg overflow-hidden hover:shadow-xl transition-shadow duration-300 group cursor-pointer">
      <div className="relative">
        <img
          src={property.image}
          alt={property.title}
          className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-4 left-4">
          <span className="bg-green-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
            {property.status === 'approved' ? 'Verified' : 'Pending'}
          </span>
        </div>
        {property.featured && (
          <div className="absolute top-4 right-4">
            <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
              Featured
            </span>
          </div>
        )}
        <button className="absolute top-4 right-4 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full transition-all">
          <Heart className="w-4 h-4 text-gray-600 hover:text-red-500" />
        </button>
      </div>

      <div className="p-6">
        <div className="flex justify-between items-start mb-2">
          <h3 className="text-lg font-semibold text-gray-800 line-clamp-2">
            {property.title}
          </h3>
          <span className="text-sm bg-blue-100 text-blue-800 px-2 py-1 rounded">
            {property.type}
          </span>
        </div>

        <div className="flex items-center text-gray-600 mb-3">
          <MapPin className="w-4 h-4 mr-1" />
          <span className="text-sm">{property.location}</span>
        </div>

        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center space-x-4 text-sm text-gray-600">
            <div className="flex items-center">
              <Bed className="w-4 h-4 mr-1" />
              <span>{property.bedrooms} Bed</span>
            </div>
            <div className="flex items-center">
              <Bath className="w-4 h-4 mr-1" />
              <span>{property.bathrooms} Bath</span>
            </div>
            <div className="flex items-center">
              <Square className="w-4 h-4 mr-1" />
              <span>{property.area}</span>
            </div>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div>
            <span className="text-2xl font-bold text-blue-900">{property.price}</span>
          </div>
          <div className="flex space-x-2">
            <Link to={`/property/${property.id}`} className="bg-blue-100 hover:bg-blue-200 text-blue-900 p-2 rounded-lg transition-colors" title="View Details">
              <Eye className="w-4 h-4" />
            </Link>
            <button 
              onClick={handleWhatsAppClick}
              className="bg-green-500 hover:bg-green-600 text-white p-2 rounded-lg transition-colors"
              title="Contact via WhatsApp"
            >
              <MessageCircle className="w-4 h-4" />
            </button>
            <button 
              onClick={handleCallClick}
              className="bg-blue-500 hover:bg-blue-600 text-white p-2 rounded-lg transition-colors"
              title="Call Now"
            >
              <Phone className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>
      </div>
    </div>
  );
};

export default PropertyCard;