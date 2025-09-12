import React, { useState } from 'react';
import PropertyCard from './PropertyCard';
import PropertyFilters from './PropertyFilters';

const PropertyListing = () => {
  const [filteredProperties, setFilteredProperties] = useState([]);
  const [currentType, setCurrentType] = useState<'buy' | 'rent'>('buy');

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
    }
  ];

  // Add propertyType to buy properties
  const buyPropertiesWithType = buyProperties.map(property => ({
    ...property,
    propertyType: 'buy'
  }));

  // Get current properties based on type
  const currentProperties = currentType === 'rent' ? rentProperties : buyPropertiesWithType;

  const handleFilterChange = (filters: any) => {
    // Filter logic would go here
    console.log('Filters changed:', filters);
  };

  return (
    <section id="properties" className="py-6 md:py-8 bg-gray-50">
      <div className="w-full px-4">
        <div className="text-center mb-6 md:mb-8">
          
          {/* Type Toggle Slider */}
          <div className="flex justify-center mb-16 md:mb-8 px-4">
            <div className="relative bg-gray-100 rounded-xl p-1 shadow-inner w-56 md:w-72 lg:w-80">
              <div 
                className={`absolute top-1 h-12 md:h-14 rounded-lg shadow-md transition-all duration-500 ease-out ${
                  currentType === 'buy' ? 'bg-purple-900' : 'bg-white'
                }`}
                style={{
                  width: 'calc(50% - 2px)',
                  left: '2px',
                  transform: currentType === 'buy' ? 'translateX(0)' : 'translateX(calc(100% + 2px))'
                }}
              ></div>
              <div className="relative flex w-full">
                <button
                  onClick={() => setCurrentType('buy')}
                  className={`flex-1 py-4 md:py-5 rounded-lg font-semibold text-base md:text-lg transition-all duration-300 z-10 ${
                    currentType === 'buy'
                      ? 'text-white'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Buy
                </button>
                <button
                  onClick={() => setCurrentType('rent')}
                  className={`flex-1 py-4 md:py-5 rounded-lg font-semibold text-base md:text-lg transition-all duration-300 z-10 ${
                    currentType === 'rent'
                      ? 'text-purple-900'
                      : 'text-gray-500 hover:text-gray-700'
                  }`}
                >
                  Rent
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10">
          <PropertyFilters onFilterChange={handleFilterChange} currentType={currentType} />
        </div>

        <div className="mt-6 md:mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8">
          {currentProperties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="text-center mt-8 md:mt-12">
          <button className="bg-purple-900 hover:bg-purple-800 text-white px-6 md:px-8 py-2.5 md:py-3 rounded-lg font-semibold transition-colors text-sm md:text-base">
            View All Properties
          </button>
        </div>
      </div>
    </section>
  );
};

export default PropertyListing;