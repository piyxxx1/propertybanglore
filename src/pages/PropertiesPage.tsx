import React, { useState, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import PropertyCard from '../components/PropertyCard';
import PropertyFilters from '../components/PropertyFilters';

const PropertiesPage = () => {
  const [searchParams] = useSearchParams();
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [currentType, setCurrentType] = useState('buy');

  // Get type from URL parameters
  useEffect(() => {
    const type = searchParams.get('type') || 'buy';
    setCurrentType(type);
  }, [searchParams]);

  // Sample property data - Buy properties
  const buyProperties = [
    {
      id: 1,
      title: 'Luxury 3 BHK Apartment in Whitefield',
      location: 'Whitefield, Bangalore',
      price: '₹1.2 Cr',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 3,
      bathrooms: 2,
      area: '1450 sq ft',
      type: 'Apartment',
      status: 'approved' as const,
      featured: true
    },
    {
      id: 2,
      title: 'Independent Villa with Garden',
      location: 'Sarjapur, Bangalore',
      price: '₹2.5 Cr',
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 4,
      bathrooms: 3,
      area: '2200 sq ft',
      type: 'Villa',
      status: 'approved' as const
    },
    {
      id: 3,
      title: 'Modern 2 BHK in HSR Layout',
      location: 'HSR Layout, Bangalore',
      price: '₹85 L',
      image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 2,
      bathrooms: 2,
      area: '1200 sq ft',
      type: 'Apartment',
      status: 'approved' as const
    },
    {
      id: 4,
      title: 'Commercial Space in Electronic City',
      location: 'Electronic City, Bangalore',
      price: '₹75 L',
      image: 'https://images.pexels.com/photos/2462015/pexels-photo-2462015.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 0,
      bathrooms: 2,
      area: '800 sq ft',
      type: 'Commercial',
      status: 'approved' as const
    },
    {
      id: 5,
      title: 'Spacious 4 BHK Penthouse',
      location: 'Koramangala, Bangalore',
      price: '₹3.2 Cr',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 4,
      bathrooms: 4,
      area: '2800 sq ft',
      type: 'Apartment',
      status: 'approved' as const,
      featured: true
    },
    {
      id: 6,
      title: 'Plot for Sale in Hebbal',
      location: 'Hebbal, Bangalore',
      price: '₹45 L',
      image: 'https://images.pexels.com/photos/1115804/pexels-photo-1115804.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 0,
      bathrooms: 0,
      area: '1200 sq ft',
      type: 'Plot/Land',
      status: 'approved' as const
    },
    {
      id: 7,
      title: 'Premium 2 BHK in Indiranagar',
      location: 'Indiranagar, Bangalore',
      price: '₹1.8 Cr',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 2,
      bathrooms: 2,
      area: '1300 sq ft',
      type: 'Apartment',
      status: 'approved' as const
    },
    {
      id: 8,
      title: 'Luxury Villa in JP Nagar',
      location: 'JP Nagar, Bangalore',
      price: '₹4.5 Cr',
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 5,
      bathrooms: 4,
      area: '3200 sq ft',
      type: 'Villa',
      status: 'approved' as const,
      featured: true
    },
    {
      id: 9,
      title: 'Modern Office Space in MG Road',
      location: 'MG Road, Bangalore',
      price: '₹1.2 Cr',
      image: 'https://images.pexels.com/photos/2462015/pexels-photo-2462015.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 0,
      bathrooms: 3,
      area: '1500 sq ft',
      type: 'Commercial',
      status: 'approved' as const
    }
  ];

  // Rent properties data
  const rentProperties = [
    {
      id: 101,
      title: 'Furnished 2 BHK Apartment for Rent',
      location: 'Whitefield, Bangalore',
      price: '₹25,000/month',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 2,
      bathrooms: 2,
      area: '1200 sq ft',
      type: 'Apartment',
      status: 'approved' as const,
      featured: true,
      propertyType: 'rent'
    },
    {
      id: 102,
      title: 'Spacious 3 BHK Villa for Rent',
      location: 'Sarjapur, Bangalore',
      price: '₹45,000/month',
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 3,
      bathrooms: 3,
      area: '1800 sq ft',
      type: 'Villa',
      status: 'approved' as const,
      propertyType: 'rent'
    },
    {
      id: 103,
      title: 'Modern 1 BHK in HSR Layout',
      location: 'HSR Layout, Bangalore',
      price: '₹18,000/month',
      image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 1,
      bathrooms: 1,
      area: '800 sq ft',
      type: 'Apartment',
      status: 'approved' as const,
      propertyType: 'rent'
    },
    {
      id: 104,
      title: 'Office Space for Rent in Electronic City',
      location: 'Electronic City, Bangalore',
      price: '₹35,000/month',
      image: 'https://images.pexels.com/photos/2462015/pexels-photo-2462015.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 0,
      bathrooms: 2,
      area: '1000 sq ft',
      type: 'Commercial',
      status: 'approved' as const,
      propertyType: 'rent'
    },
    {
      id: 105,
      title: 'Luxury 4 BHK Penthouse for Rent',
      location: 'Koramangala, Bangalore',
      price: '₹80,000/month',
      image: 'https://images.pexels.com/photos/1571460/pexels-photo-1571460.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 4,
      bathrooms: 4,
      area: '2500 sq ft',
      type: 'Apartment',
      status: 'approved' as const,
      featured: true,
      propertyType: 'rent'
    },
    {
      id: 106,
      title: 'Furnished 2 BHK in Indiranagar',
      location: 'Indiranagar, Bangalore',
      price: '₹32,000/month',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 2,
      bathrooms: 2,
      area: '1100 sq ft',
      type: 'Apartment',
      status: 'approved' as const,
      propertyType: 'rent'
    },
    {
      id: 107,
      title: 'Independent House for Rent in JP Nagar',
      location: 'JP Nagar, Bangalore',
      price: '₹55,000/month',
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 3,
      bathrooms: 3,
      area: '2000 sq ft',
      type: 'Independent House',
      status: 'approved' as const,
      propertyType: 'rent'
    },
    {
      id: 108,
      title: 'Retail Shop for Rent in MG Road',
      location: 'MG Road, Bangalore',
      price: '₹28,000/month',
      image: 'https://images.pexels.com/photos/2462015/pexels-photo-2462015.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 0,
      bathrooms: 1,
      area: '600 sq ft',
      type: 'Commercial',
      status: 'approved' as const,
      propertyType: 'rent'
    },
    {
      id: 109,
      title: 'Semi-Furnished 3 BHK in Marathahalli',
      location: 'Marathahalli, Bangalore',
      price: '₹38,000/month',
      image: 'https://images.pexels.com/photos/1029599/pexels-photo-1029599.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 3,
      bathrooms: 2,
      area: '1400 sq ft',
      type: 'Apartment',
      status: 'approved' as const,
      propertyType: 'rent'
    },
    {
      id: 110,
      title: 'Furnished 1 BHK in Bellandur',
      location: 'Bellandur, Bangalore',
      price: '₹22,000/month',
      image: 'https://images.pexels.com/photos/1396122/pexels-photo-1396122.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 1,
      bathrooms: 1,
      area: '750 sq ft',
      type: 'Apartment',
      status: 'approved' as const,
      propertyType: 'rent'
    },
    {
      id: 111,
      title: 'Villa with Garden for Rent in Hebbal',
      location: 'Hebbal, Bangalore',
      price: '₹65,000/month',
      image: 'https://images.pexels.com/photos/1643383/pexels-photo-1643383.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 4,
      bathrooms: 3,
      area: '2200 sq ft',
      type: 'Villa',
      status: 'approved' as const,
      featured: true,
      propertyType: 'rent'
    },
    {
      id: 112,
      title: 'Co-working Space for Rent',
      location: 'HSR Layout, Bangalore',
      price: '₹15,000/month',
      image: 'https://images.pexels.com/photos/2462015/pexels-photo-2462015.jpeg?auto=compress&cs=tinysrgb&w=800',
      bedrooms: 0,
      bathrooms: 2,
      area: '500 sq ft',
      type: 'Commercial',
      status: 'approved' as const,
      propertyType: 'rent'
    }
  ];

  // Add propertyType to buy properties
  const buyPropertiesWithType = buyProperties.map(property => ({
    ...property,
    propertyType: 'buy'
  }));

  // Combine all properties
  const allProperties = [...buyPropertiesWithType, ...rentProperties];

  // Filter properties based on current type
  const displayProperties = currentType === 'rent' ? rentProperties : buyPropertiesWithType;

  const handleFilterChange = (filters: any) => {
    // Filter logic would go here
    console.log('Filters changed:', filters);
  };

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-8 sm:py-12 md:py-16 lg:py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-2 sm:mb-4 md:mb-6">
              {currentType === 'rent' ? 'Find Your Perfect Rental Property' : 'Find Your Dream Property'}
            </h1>
            <p className="text-sm sm:text-base md:text-lg lg:text-xl max-w-3xl mx-auto">
              {currentType === 'rent' 
                ? 'Discover premium rental properties in Bangalore\'s most sought-after locations. From furnished apartments to commercial spaces, find your ideal rental home.'
                : 'Discover premium properties in Bangalore\'s most sought-after locations. From luxury apartments to commercial spaces, we have everything you need.'
              }
            </p>
          </div>
        </section>

        {/* Properties Section */}
        <section className="py-6 sm:py-10 md:py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="text-center mb-6 sm:mb-10 md:mb-16">
              <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold text-gray-800 mb-2 sm:mb-3 md:mb-4">
                {currentType === 'rent' ? 'Rental Properties' : 'Properties for Sale'}
              </h2>
              <p className="text-sm sm:text-base md:text-lg lg:text-xl text-gray-600 max-w-2xl mx-auto">
                {currentType === 'rent' 
                  ? 'Browse through our extensive collection of verified rental properties'
                  : 'Browse through our extensive collection of verified properties for sale'
                }
              </p>
            </div>

            <PropertyFilters onFilterChange={handleFilterChange} currentType={currentType} />

            <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {displayProperties.map((property) => (
                <PropertyCard key={property.id} property={property} />
              ))}
            </div>

            <div className="text-center mt-12">
              <button className="bg-purple-900 hover:bg-purple-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Load More {currentType === 'rent' ? 'Rental' : ''} Properties
              </button>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold text-gray-800 mb-6">
              Can't Find What You're Looking For?
            </h2>
            <p className="text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
              {currentType === 'rent' 
                ? 'Our expert team can help you find the perfect rental property that meets your specific requirements.'
                : 'Our expert team can help you find the perfect property that meets your specific requirements.'
              }
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button className="bg-purple-900 hover:bg-purple-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                Contact Our Experts
              </button>
              <button className="border border-purple-900 text-purple-900 hover:bg-purple-900 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                {currentType === 'rent' ? 'Post Your Rental Requirement' : 'Post Your Requirement'}
              </button>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PropertiesPage;
