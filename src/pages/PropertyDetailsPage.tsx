import React, { useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { 
  MapPin, 
  Bed, 
  Bath, 
  Square, 
  Car, 
  Phone, 
  MessageCircle, 
  Share2, 
  Heart, 
  ArrowLeft,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

const PropertyDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isLiked, setIsLiked] = useState(false);

  // Sample property data for ID 1
  const property = {
    id: 1,
    title: 'Luxury 3 BHK Apartment in Whitefield',
    location: 'Whitefield, Bangalore',
    price: '₹1.2 Cr',
    pricePerSqft: '₹8,276 per sq ft',
    images: [
      'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=1200',
      'https://images.pexels.com/photos/2462015/pexels-photo-2462015.jpeg?auto=compress&cs=tinysrgb&w=1200'
    ],
    bedrooms: 3,
    bathrooms: 2,
    balconies: 2,
    area: '1450 sq ft',
    carpetArea: '1200 sq ft',
    type: 'Apartment',
    propertyType: 'buy',
    status: 'approved',
    featured: true,
    age: '2 years',
    floor: '5th floor',
    totalFloors: '12 floors',
    facing: 'East',
    furnishing: 'Semi Furnished',
    parking: 2,
    securityDeposit: '₹50,000',
    maintenance: '₹3,000',
    description: 'This stunning 3 BHK apartment in Whitefield offers the perfect blend of luxury and comfort. Located in a prime residential area, this property features modern amenities and excellent connectivity to IT hubs and educational institutions.',
    amenities: [
      'Swimming Pool',
      'Gymnasium',
      'Parking',
      'Security',
      'Lift',
      'Power Backup',
      'Water Supply',
      'Garden',
      'Club House',
      'Playground',
      'Shopping Center',
      'School Nearby'
    ],
    owner: {
      name: 'Rajesh Kumar',
      phone: '+91 98765 43210',
      email: 'rajesh.kumar@email.com',
      type: 'Owner'
    },
    postedDate: '2024-01-15',
    views: 1250,
    likes: 89
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + property.images.length) % property.images.length);
  };

  const handleShareClick = async () => {
    const shareData = {
      title: property.title,
      text: `Check out this ${property.propertyType === 'rent' ? 'rental' : 'sale'} property: ${property.title} in ${property.location} for ${property.price}`,
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else {
        await navigator.clipboard.writeText(window.location.href);
        alert('Property link copied to clipboard!');
      }
    } catch (err) {
      console.error('Error sharing:', err);
    }
  };

  const handleWhatsAppClick = (e: React.MouseEvent) => {
    e.preventDefault();
    const message = `Hi, I'm interested in this property: ${property.title} - ${property.location} for ${property.price}`;
    const whatsappUrl = `https://wa.me/919876543210?text=${encodeURIComponent(message)}`;
    window.open(whatsappUrl, '_blank');
  };

  const handleCallClick = (e: React.MouseEvent) => {
    e.preventDefault();
    window.location.href = `tel:${property.owner.phone}`;
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Breadcrumb */}
        <div className="bg-gray-50 py-4">
          <div className="container mx-auto px-4">
            <div className="flex items-center space-x-2 text-sm">
              <Link to="/" className="text-purple-900 hover:underline">Home</Link>
              <span className="text-gray-400">/</span>
              <Link to="/properties" className="text-purple-900 hover:underline">Properties</Link>
              <span className="text-gray-400">/</span>
              <span className="text-gray-600">Property Details</span>
            </div>
          </div>
        </div>

        <div className="container mx-auto px-4 py-8">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Image Gallery */}
              <div className="relative mb-8">
                <div className="relative h-96 rounded-lg overflow-hidden">
                  <img
                    src={property.images[currentImageIndex]}
                    alt={property.title}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Navigation Arrows */}
                  <button
                    onClick={prevImage}
                    className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full transition-all"
                  >
                    <ChevronLeft className="w-6 h-6" />
                  </button>
                  <button
                    onClick={nextImage}
                    className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-white bg-opacity-80 hover:bg-opacity-100 p-2 rounded-full transition-all"
                  >
                    <ChevronRight className="w-6 h-6" />
                  </button>

                  {/* Image Counter */}
                  <div className="absolute bottom-4 right-4 bg-black bg-opacity-60 text-white px-3 py-1 rounded-full text-sm">
                    {currentImageIndex + 1} / {property.images.length}
                  </div>

                  {/* Featured Badge */}
                  {property.featured && (
                    <div className="absolute top-4 right-4">
                      <span className="bg-yellow-500 text-white px-3 py-1 rounded-full text-sm font-semibold">
                        Featured
                      </span>
                    </div>
                  )}
                </div>

                {/* Thumbnail Gallery */}
                <div className="flex space-x-2 mt-4 overflow-x-auto">
                  {property.images.map((image, index) => (
                    <button
                      key={index}
                      onClick={() => setCurrentImageIndex(index)}
                      className={`flex-shrink-0 w-20 h-16 rounded-lg overflow-hidden border-2 ${
                        index === currentImageIndex ? 'border-purple-500' : 'border-gray-300'
                      }`}
                    >
                      <img
                        src={image}
                        alt={`${property.title} ${index + 1}`}
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>
              </div>

              {/* Property Details */}
              <div className="space-y-8">
                {/* Basic Info */}
                <div>
                  <h1 className="text-3xl font-bold text-gray-800 mb-4">{property.title}</h1>
                  <div className="flex items-center text-gray-600 mb-4">
                    <MapPin className="w-5 h-5 mr-2" />
                    <span>{property.location}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-4xl font-bold text-black">{property.price}</span>
                      <p className="text-gray-600">{property.pricePerSqft}</p>
                    </div>
                    <div className="flex items-center space-x-4">
                      <button
                        onClick={() => setIsLiked(!isLiked)}
                        className={`p-2 rounded-full transition-colors ${
                          isLiked ? 'bg-red-500 text-white' : 'bg-gray-200 text-gray-600 hover:bg-gray-300'
                        }`}
                      >
                        <Heart className="w-6 h-6" />
                      </button>
                      <button
                        onClick={handleShareClick}
                        className="bg-yellow-500 hover:bg-yellow-600 text-white p-2 rounded-full transition-colors"
                      >
                        <Share2 className="w-6 h-6" />
                      </button>
                    </div>
                  </div>
                </div>

                {/* Property Specifications */}
                <div className="bg-gray-50 rounded-lg p-6">
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Property Specifications</h2>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                    <div className="text-center">
                      <Bed className="w-8 h-8 text-purple-900 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Bedrooms</p>
                      <p className="font-semibold">{property.bedrooms}</p>
                    </div>
                    <div className="text-center">
                      <Bath className="w-8 h-8 text-purple-900 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Bathrooms</p>
                      <p className="font-semibold">{property.bathrooms}</p>
                    </div>
                    <div className="text-center">
                      <Square className="w-8 h-8 text-purple-900 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Area</p>
                      <p className="font-semibold">{property.area}</p>
                    </div>
                    <div className="text-center">
                      <Car className="w-8 h-8 text-purple-900 mx-auto mb-2" />
                      <p className="text-sm text-gray-600">Parking</p>
                      <p className="font-semibold">{property.parking}</p>
                    </div>
                  </div>
                </div>

                {/* Additional Details */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Additional Details</h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Property Type:</span>
                        <span className="font-semibold">{property.type}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Age:</span>
                        <span className="font-semibold">{property.age}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Floor:</span>
                        <span className="font-semibold">{property.floor} of {property.totalFloors}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Facing:</span>
                        <span className="font-semibold">{property.facing}</span>
                      </div>
                    </div>
                    <div className="space-y-4">
                      <div className="flex justify-between">
                        <span className="text-gray-600">Furnishing:</span>
                        <span className="font-semibold">{property.furnishing}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Balconies:</span>
                        <span className="font-semibold">{property.balconies}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Carpet Area:</span>
                        <span className="font-semibold">{property.carpetArea}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-gray-600">Posted:</span>
                        <span className="font-semibold">{new Date(property.postedDate).toLocaleDateString()}</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-4">Description</h2>
                  <p className="text-gray-600 leading-relaxed">{property.description}</p>
                </div>

                {/* Amenities */}
                <div>
                  <h2 className="text-2xl font-bold text-gray-800 mb-6">Amenities</h2>
                  <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                    {property.amenities.map((amenity, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                        <span className="text-gray-600">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Sidebar */}
            <div className="lg:col-span-1">
              <div className="sticky top-8 space-y-6">
                {/* Contact Card */}
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Contact Owner</h3>
                  <div className="space-y-4">
                    <div>
                      <p className="text-sm text-gray-600">Owner</p>
                      <p className="font-semibold">{property.owner.name}</p>
                      <p className="text-sm text-gray-600">{property.owner.type}</p>
                    </div>
                    
                    <div className="space-y-3">
                      <button
                        onClick={handleCallClick}
                        className="w-full bg-blue-500 hover:bg-blue-600 text-white py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                      >
                        <Phone className="w-5 h-5" />
                        <span>Call Now</span>
                      </button>
                      
                      <button
                        onClick={handleWhatsAppClick}
                        className="w-full bg-green-500 hover:bg-green-600 text-white py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                      >
                        <MessageCircle className="w-5 h-5" />
                        <span>WhatsApp</span>
                      </button>
                    </div>
                  </div>
                </div>

                {/* Property Stats */}
                <div className="bg-white border border-gray-200 rounded-lg p-6 shadow-sm">
                  <h3 className="text-xl font-bold text-gray-800 mb-4">Property Stats</h3>
                  <div className="space-y-4">
                    <div className="flex justify-between">
                      <span className="text-gray-600">Views:</span>
                      <span className="font-semibold">{property.views.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Likes:</span>
                      <span className="font-semibold">{property.likes}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Posted:</span>
                      <span className="font-semibold">{new Date(property.postedDate).toLocaleDateString()}</span>
                    </div>
                  </div>
                </div>

                {/* Back to Properties */}
                <Link
                  to="/properties"
                  className="w-full bg-gray-100 hover:bg-gray-200 text-gray-800 py-3 px-4 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2"
                >
                  <ArrowLeft className="w-5 h-5" />
                  <span>Back to Properties</span>
        </Link>
      </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default PropertyDetailsPage;
