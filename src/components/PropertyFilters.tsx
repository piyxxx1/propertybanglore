import React, { useState, useEffect, useRef } from 'react';
import { Search, MapPin, Home, IndianRupee, Filter, Bed, Bath, Car, Square } from 'lucide-react';
import packageData from '../../package.json';

interface FilterProps {
  onFilterChange: (filters: any) => void;
  currentType?: 'buy' | 'rent';
}

const PropertyFilters: React.FC<FilterProps> = ({ onFilterChange, currentType = 'buy' }) => {
  const [filters, setFilters] = useState({
    location: '',
    propertyType: '',
    priceRange: '',
    searchTerm: '',
    bedrooms: '',
    bathrooms: '',
    furnishing: '',
    areaRange: '',
    parking: ''
  });
  const [locationSearchTerm, setLocationSearchTerm] = useState('');
  const [showLocationDropdown, setShowLocationDropdown] = useState(false);
  const locationInputRef = useRef<HTMLInputElement>(null);

  // Sync locationSearchTerm with filters.location
  useEffect(() => {
    setLocationSearchTerm(filters.location || '');
  }, [filters.location]);

  const locations = ['All Locations', ...packageData.locations];

  const propertyTypes = [
    'All Types',
    'Apartment/Flat',
    'Independent House/Villa',
    'Builder Floor',
    'Penthouse',
    'Studio Apartment',
    'Service Apartment',
    'Office Space',
    'Shop/Showroom',
    'Warehouse/Godown',
    'Residential Plot',
    'Commercial Plot',
    'Boys PG',
    'Girls PG',
    'Co-ed PG',
    'Family PG',
    'Working Professional PG',
    'Student PG'
  ];

  const bedroomOptions = [
    'Any Bedrooms',
    '1 BHK',
    '2 BHK',
    '3 BHK',
    '4 BHK',
    '5+ BHK'
  ];

  const bathroomOptions = [
    'Any Bathrooms',
    '1 Bathroom',
    '2 Bathrooms',
    '3 Bathrooms',
    '4+ Bathrooms'
  ];

  const furnishingOptions = [
    'Any Furnishing',
    'Fully Furnished',
    'Semi Furnished',
    'Unfurnished'
  ];

  const areaRanges = [
    'Any Area',
    'Under 500 sqft',
    '500 - 1000 sqft',
    '1000 - 1500 sqft',
    '1500 - 2000 sqft',
    '2000 - 3000 sqft',
    'Above 3000 sqft'
  ];

  const parkingOptions = [
    'Any Parking',
    'No Parking',
    '1 Parking',
    '2 Parking',
    '3+ Parking'
  ];


  const buyPriceRanges = [
    'All Prices',
    'Under ₹50 Lakhs',
    '₹50L - ₹1 Cr',
    '₹1 Cr - ₹2 Cr',
    '₹2 Cr - ₹5 Cr',
    'Above ₹5 Cr'
  ];

  const rentPriceRanges = [
    'All Prices',
    'Under ₹10,000',
    '₹10,000 - ₹20,000',
    '₹20,000 - ₹30,000',
    '₹30,000 - ₹50,000',
    '₹50,000 - ₹80,000',
    '₹80,000 - ₹1,50,000',
    'Above ₹1,50,000'
  ];

  const priceRanges = currentType === 'rent' ? rentPriceRanges : buyPriceRanges;

  // Filter locations based on search term
  const filteredLocations = locations.filter(location =>
    location.toLowerCase().includes(locationSearchTerm.toLowerCase())
  );

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...filters, [key]: value };
    setFilters(newFilters);
    onFilterChange(newFilters);
  };

  const handleLocationSelect = (location: string) => {
    const newFilters = { ...filters, location };
    
    // Update both states
    setFilters(newFilters);
    setLocationSearchTerm(location);
    setShowLocationDropdown(false);
    
    // Set the input value directly
    if (locationInputRef.current) {
      locationInputRef.current.value = location;
    }
    
    // Call the parent callback
    onFilterChange(newFilters);
  };

  const handleLocationSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setLocationSearchTerm(value);
    setShowLocationDropdown(true);
  };

  const clearLocation = () => {
    const newFilters = { ...filters, location: '' };
    setLocationSearchTerm('');
    setFilters(newFilters);
    
    // Clear the input value directly
    if (locationInputRef.current) {
      locationInputRef.current.value = '';
    }
    
    onFilterChange(newFilters);
  };

  return (
    <div className="bg-white shadow-lg rounded-lg p-4 md:p-6 -mt-4 md:-mt-8 relative z-10 mx-2 md:mx-8">
      <div className="flex items-center mb-4">
        <Filter className="w-5 h-5 text-purple-900 mr-2" />
        <h3 className="text-base md:text-lg font-semibold text-gray-800">Find Your Dream Property</h3>
      </div>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3 md:gap-4">
        {/* Search Input */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            type="text"
            placeholder="Search properties..."
            className="w-full pl-10 pr-4 py-2.5 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm md:text-base"
            value={filters.searchTerm}
            onChange={(e) => handleFilterChange('searchTerm', e.target.value)}
          />
        </div>

        {/* Location Filter */}
        <div className="relative">
          <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <input
            ref={locationInputRef}
            type="text"
            placeholder="Search locations..."
            className="w-full pl-10 pr-10 py-2.5 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent text-sm md:text-base"
            defaultValue={locationSearchTerm}
            onChange={handleLocationSearchChange}
            onFocus={() => setShowLocationDropdown(true)}
            onBlur={() => setTimeout(() => setShowLocationDropdown(false), 200)}
          />
          
          {/* Clear button */}
          {locationSearchTerm && (
            <button
              type="button"
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
              onClick={clearLocation}
            >
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          )}
          
          {/* Location Dropdown */}
          {showLocationDropdown && (
            <div className="absolute z-20 w-full mt-1 bg-white border border-gray-300 rounded-lg shadow-lg max-h-60 overflow-y-auto">
              {filteredLocations.length > 0 ? (
                filteredLocations.map((location) => (
                  <button
                    key={location}
                    className="w-full px-4 py-3 text-left hover:bg-gray-100 focus:bg-gray-100 focus:outline-none"
                    onClick={() => handleLocationSelect(location)}
                  >
                    {location}
                  </button>
                ))
              ) : (
                <div className="px-4 py-3 text-gray-500">No locations found</div>
              )}
            </div>
          )}
        </div>

        {/* Property Type Filter */}
        <div className="relative">
          <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <select
            className="w-full pl-10 pr-4 py-2.5 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white text-sm md:text-base"
            value={filters.propertyType}
            onChange={(e) => handleFilterChange('propertyType', e.target.value)}
          >
            {propertyTypes.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
        </div>

        {/* Price Range Filter */}
        <div className="relative">
          <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <select
            className="w-full pl-10 pr-4 py-2.5 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white text-sm md:text-base"
            value={filters.priceRange}
            onChange={(e) => handleFilterChange('priceRange', e.target.value)}
          >
            {priceRanges.map((range) => (
              <option key={range} value={range}>
                {currentType === 'rent' ? range.replace('All Prices', 'All Rent Prices') : range}
              </option>
            ))}
          </select>
        </div>

        {/* Bedrooms Filter */}
        <div className="relative">
          <Bed className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <select
            className="w-full pl-10 pr-4 py-2.5 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white text-sm md:text-base"
            value={filters.bedrooms}
            onChange={(e) => handleFilterChange('bedrooms', e.target.value)}
          >
            {bedroomOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Bathrooms Filter */}
        <div className="relative">
          <Bath className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <select
            className="w-full pl-10 pr-4 py-2.5 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white text-sm md:text-base"
            value={filters.bathrooms}
            onChange={(e) => handleFilterChange('bathrooms', e.target.value)}
          >
            {bathroomOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Furnishing Filter */}
        <div className="relative">
          <Home className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <select
            className="w-full pl-10 pr-4 py-2.5 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white text-sm md:text-base"
            value={filters.furnishing}
            onChange={(e) => handleFilterChange('furnishing', e.target.value)}
          >
            {furnishingOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>

        {/* Area Range Filter */}
        <div className="relative">
          <Square className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <select
            className="w-full pl-10 pr-4 py-2.5 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white text-sm md:text-base"
            value={filters.areaRange}
            onChange={(e) => handleFilterChange('areaRange', e.target.value)}
          >
            {areaRanges.map((range) => (
              <option key={range} value={range}>
                {range}
              </option>
            ))}
          </select>
        </div>

        {/* Parking Filter */}
        <div className="relative">
          <Car className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-4 h-4" />
          <select
            className="w-full pl-10 pr-4 py-2.5 md:py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent appearance-none bg-white text-sm md:text-base"
            value={filters.parking}
            onChange={(e) => handleFilterChange('parking', e.target.value)}
          >
            {parkingOptions.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>


        {/* Search Button */}
        <button className="bg-purple-900 hover:bg-purple-800 text-white px-4 md:px-6 py-2.5 md:py-3 rounded-lg font-semibold transition-colors flex items-center justify-center space-x-2 col-span-full sm:col-span-2 lg:col-span-1 text-sm md:text-base">
          <Search className="w-4 h-4" />
          <span>Search</span>
        </button>
      </div>
    </div>
  );
};

export default PropertyFilters;