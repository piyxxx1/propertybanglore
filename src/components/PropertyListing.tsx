import React, { useState } from 'react';
import PropertyCard from './PropertyCard';
import PropertyFilters from './PropertyFilters';

const PropertyListing = () => {
  const [filteredProperties, setFilteredProperties] = useState([]);

  // Sample property data
  const properties = [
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

  const handleFilterChange = (filters: any) => {
    // Filter logic would go here
    console.log('Filters changed:', filters);
  };

  return (
    <section id="properties" className="py-16 bg-gray-50">
      <div className="container mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-bold text-gray-800 mb-4">
            Featured Properties
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover premium properties in Bangalore's most sought-after locations
          </p>
        </div>

        <PropertyFilters onFilterChange={handleFilterChange} />

        <div className="mt-16 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {properties.map((property) => (
            <PropertyCard key={property.id} property={property} />
          ))}
        </div>

        <div className="text-center mt-12">
          <button className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
            View All Properties
          </button>
        </div>
      </div>
    </section>
  );
};

export default PropertyListing;