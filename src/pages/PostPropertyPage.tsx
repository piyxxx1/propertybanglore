import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { MapPin, Home, IndianRupee, Camera, FileText, User, Phone, Mail, X, Users, Shield, Clock, Lock, Video } from 'lucide-react';

const PostPropertyPage = () => {
  const navigate = useNavigate();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [isLoading, setIsLoading] = useState(true);

  // Check authentication status
  useEffect(() => {
    // Check if user is logged in (you can implement your own auth logic here)
    const checkAuth = () => {
      // For now, we'll check localStorage for a simple auth token
      // In a real app, you'd check with your backend
      const authToken = localStorage.getItem('authToken');
      const userData = localStorage.getItem('userData');
      
      if (authToken && userData) {
        setIsAuthenticated(true);
      } else {
        setIsAuthenticated(false);
      }
      setIsLoading(false);
    };

    checkAuth();
  }, []);

  const [formData, setFormData] = useState({
    // Property Details
    propertyType: '',
    propertySubType: '',
    title: '',
    description: '',
    price: '',
    priceType: 'total',
    area: '',
    areaUnit: 'sqft',
    bedrooms: '',
    bathrooms: '',
    balconies: '',
    parking: '',
    furnishing: '',
    facing: '',
    floor: '',
    totalFloors: '',
    age: '',
    
    // Location Details
    address: '',
    locality: '',
    city: 'Bangalore',
    pincode: '',
    landmark: '',
    
    // Amenities
    amenities: [] as string[],
    
    // Owner Details
    ownerName: '',
    ownerPhone: '',
    ownerEmail: '',
    ownerType: 'owner',
    
    // Additional Details
    availability: 'immediate',
    preferredTenants: '',
    maintenance: '',
    securityDeposit: '',
    
    // Images and Videos
    images: [] as File[],
    videos: [] as File[]
  });

  const [currentStep, setCurrentStep] = useState(1);
  const totalSteps = 4;

  const propertyTypes = [
    { value: 'residential', label: 'Residential' },
    { value: 'commercial', label: 'Commercial' },
    { value: 'plot', label: 'Plot/Land' },
    { value: 'pg', label: 'PG (Paying Guest)' }
  ];

  const residentialSubTypes = [
    'Apartment/Flat',
    'Independent House/Villa',
    'Builder Floor',
    'Penthouse',
    'Studio Apartment',
    'Service Apartment'
  ];

  const commercialSubTypes = [
    'Office Space',
    'Shop/Showroom',
    'Warehouse/Godown',
    'Industrial Building',
    'Restaurant/Cafe',
    'Hotel/Guest House'
  ];

  const plotSubTypes = [
    'Residential Plot',
    'Commercial Plot',
    'Industrial Plot',
    'Agricultural Land',
    'Farm House'
  ];

  const pgSubTypes = [
    'Boys PG',
    'Girls PG',
    'Co-ed PG',
    'Family PG',
    'Working Professional PG',
    'Student PG'
  ];

  const amenitiesList = [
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
    'School Nearby',
    'Hospital Nearby',
    'Metro Station',
    'Bus Stop'
  ];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleAmenityToggle = (amenity: string) => {
    setFormData(prev => ({
      ...prev,
      amenities: prev.amenities.includes(amenity)
        ? prev.amenities.filter(a => a !== amenity)
        : [...prev.amenities, amenity]
    }));
  };

  const handleMediaUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = Array.from(e.target.files || []);
    const imageFiles: File[] = [];
    const videoFiles: File[] = [];
    
    files.forEach(file => {
      if (file.type.startsWith('image/')) {
        imageFiles.push(file);
      } else if (file.type.startsWith('video/')) {
        videoFiles.push(file);
      }
    });
    
    setFormData(prev => ({
      ...prev,
      images: [...prev.images, ...imageFiles],
      videos: [...prev.videos, ...videoFiles]
    }));
  };

  const removeImage = (index: number) => {
    setFormData(prev => ({
      ...prev,
      images: prev.images.filter((_, i) => i !== index)
    }));
  };

  const removeVideo = (index: number) => {
    setFormData(prev => ({
      ...prev,
      videos: prev.videos.filter((_, i) => i !== index)
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validate that at least one image is uploaded
    if (formData.images.length === 0) {
      alert('Please upload at least one property image before submitting.');
      return;
    }
    
    console.log('Property submitted:', formData);
    alert('Property submitted successfully!');
  };

  const validateCurrentStep = () => {
    switch (currentStep) {
      case 1: // Property Details
        const requiredFields = ['propertyType', 'propertySubType', 'title', 'description', 'price', 'area'];
        const missingFields = requiredFields.filter(field => !formData[field as keyof typeof formData]);
        
        if (missingFields.length > 0) {
          alert(`Please fill in all required fields: ${missingFields.join(', ')}`);
          return false;
        }
        return true;
      
      case 2: // Location & Amenities
        if (!formData.address || !formData.locality) {
          alert('Please fill in the required location fields: Address and Locality');
          return false;
        }
        return true;
      
      case 3: // Owner Details
        if (!formData.ownerName || !formData.ownerPhone || !formData.ownerEmail) {
          alert('Please fill in all required owner details: Name, Phone, and Email');
          return false;
        }
        return true;
      
      default:
        return true;
    }
  };

  const nextStep = () => {
    if (validateCurrentStep() && currentStep < totalSteps) {
      setCurrentStep(currentStep + 1);
    }
  };

  const prevStep = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const getSubTypes = () => {
    switch (formData.propertyType) {
      case 'residential':
        return residentialSubTypes;
      case 'commercial':
        return commercialSubTypes;
      case 'plot':
        return plotSubTypes;
      case 'pg':
        return pgSubTypes;
      default:
        return [];
    }
  };

  // Show loading state
  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-900 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading...</p>
        </div>
      </div>
    );
  }

  // Show login prompt if not authenticated
  if (!isAuthenticated) {
    return (
      <div className="min-h-screen">
        <Header />
        <main className="py-12 md:py-20">
          <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="bg-white rounded-lg shadow-lg border border-gray-200 p-8 text-center">
              <div className="mb-6">
                <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-purple-100 mb-4">
                  <Lock className="h-8 w-8 text-purple-900" />
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                  Login Required
                </h1>
                <p className="text-gray-600 mb-6">
                  You need to be logged in to post a property. Please sign in or create an account to continue.
                </p>
              </div>
              
              <div className="space-y-4">
                <button
                  onClick={() => navigate('/login')}
                  className="w-full bg-purple-900 text-white py-3 px-6 rounded-lg hover:bg-purple-800 transition-colors font-medium text-sm md:text-base"
                >
                  Login / Sign Up
                </button>
                
                <button
                  onClick={() => navigate('/')}
                  className="w-full bg-gray-100 text-gray-700 py-3 px-6 rounded-lg hover:bg-gray-200 transition-colors font-medium text-sm md:text-base"
                >
                  Back to Home
                </button>
              </div>
              
              <div className="mt-8 pt-6 border-t border-gray-200">
                <p className="text-sm text-gray-500">
                  Don't have an account? Sign up is quick and easy!
                </p>
              </div>
            </div>
          </div>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-12 md:py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-3xl md:text-5xl font-bold mb-4 md:mb-6">Post Your Property Free</h1>
            <p className="text-lg md:text-xl max-w-3xl mx-auto px-4">
              List your property with us and reach thousands of potential buyers and tenants. 
              Our platform makes it easy to showcase your property to the right audience.
            </p>
          </div>
        </section>

        {/* Post Property Free Form */}
        <section className="py-8 md:py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            {/* Progress Steps */}
            <div className="flex justify-center mb-8 md:mb-12">
              <div className="flex items-center space-x-2 md:space-x-4">
                <div className={`flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full text-white font-semibold text-sm md:text-base ${
                  currentStep >= 1 ? 'bg-purple-900' : 'bg-gray-300'
                }`}>
                  1
                </div>
                <div className={`w-8 md:w-16 h-1 ${currentStep >= 2 ? 'bg-purple-900' : 'bg-gray-300'}`}></div>
                <div className={`flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full text-white font-semibold text-sm md:text-base ${
                  currentStep >= 2 ? 'bg-purple-900' : 'bg-gray-300'
                }`}>
                  2
                </div>
                <div className={`w-8 md:w-16 h-1 ${currentStep >= 3 ? 'bg-purple-900' : 'bg-gray-300'}`}></div>
                <div className={`flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full text-white font-semibold text-sm md:text-base ${
                  currentStep >= 3 ? 'bg-purple-900' : 'bg-gray-300'
                }`}>
                  3
                </div>
                <div className={`w-8 md:w-16 h-1 ${currentStep >= 4 ? 'bg-purple-900' : 'bg-gray-300'}`}></div>
                <div className={`flex items-center justify-center w-8 h-8 md:w-10 md:h-10 rounded-full text-white font-semibold text-sm md:text-base ${
                  currentStep >= 4 ? 'bg-purple-900' : 'bg-gray-300'
                }`}>
                  4
                </div>
              </div>
            </div>

            <div className="text-center mb-6 md:mb-8">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-2">
                {currentStep === 1 && 'Property Details'}
                {currentStep === 2 && 'Location & Amenities'}
                {currentStep === 3 && 'Owner Information'}
                {currentStep === 4 && 'Review & Submit'}
              </h2>
              <p className="text-gray-600 text-sm md:text-base">
                Step {currentStep} of {totalSteps}
              </p>
            </div>

            <div className="max-w-4xl mx-auto bg-white rounded-lg shadow-lg p-4 md:p-8">
              <form onSubmit={handleSubmit}>
                {/* Step 1: Property Details */}
                {currentStep === 1 && (
                  <div className="space-y-4 md:space-y-6">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6 flex items-center">
                      <Home className="w-5 h-5 md:w-6 md:h-6 mr-2 text-purple-900" />
                      Property Details
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Property Type *
                        </label>
                        <select
                          name="propertyType"
                          required
                          value={formData.propertyType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          <option value="">Select Property Type</option>
                          {propertyTypes.map((type) => (
                            <option key={type.value} value={type.value}>
                              {type.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Property Sub Type *
                        </label>
                        <select
                          name="propertySubType"
                          required
                          value={formData.propertySubType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          <option value="">Select Sub Type</option>
                          {getSubTypes().map((subType) => (
                            <option key={subType} value={subType}>
                              {subType}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Property Title *
                      </label>
                      <input
                        type="text"
                        name="title"
                        required
                        value={formData.title}
                        onChange={handleInputChange}
                        placeholder="e.g., Spacious 3 BHK Apartment in Whitefield"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Description *
                      </label>
                      <textarea
                        name="description"
                        required
                        rows={4}
                        value={formData.description}
                        onChange={handleInputChange}
                        placeholder="Describe your property in detail..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Price *
                        </label>
                        <div className="relative">
                          <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                          <input
                            type="number"
                            name="price"
                            required
                            value={formData.price}
                            onChange={handleInputChange}
                            placeholder="Enter price"
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Price Type
                        </label>
                        <select
                          name="priceType"
                          value={formData.priceType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          <option value="total">Total Price</option>
                          <option value="per_sqft">Per Sq Ft</option>
                          <option value="monthly_rent">Monthly Rent</option>
                        </select>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Security Deposit
                        </label>
                        <div className="relative">
                          <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                          <input
                            type="number"
                            name="securityDeposit"
                            value={formData.securityDeposit}
                            onChange={handleInputChange}
                            placeholder="Enter security deposit amount"
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Maintenance Charges
                        </label>
                        <div className="relative">
                          <IndianRupee className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                          <input
                            type="number"
                            name="maintenance"
                            value={formData.maintenance}
                            onChange={handleInputChange}
                            placeholder="Enter maintenance charges"
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Area *
                        </label>
                        <div className="flex">
                          <input
                            type="number"
                            name="area"
                            required
                            value={formData.area}
                            onChange={handleInputChange}
                            placeholder="Enter area"
                            className="flex-1 px-4 py-3 border border-gray-300 rounded-l-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                          <select
                            name="areaUnit"
                            value={formData.areaUnit}
                            onChange={handleInputChange}
                            className="px-4 py-3 border border-l-0 border-gray-300 rounded-r-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          >
                            <option value="sqft">Sq Ft</option>
                            <option value="sqm">Sq M</option>
                            <option value="acre">Acre</option>
                          </select>
                        </div>
                      </div>

                      {formData.propertyType !== 'commercial' && formData.propertyType !== 'plot' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Bedrooms
                        </label>
                        <select
                          name="bedrooms"
                          value={formData.bedrooms}
                          onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          <option value="">Select</option>
                          <option value="0">0</option>
                          <option value="1">1</option>
                          <option value="2">2</option>
                          <option value="3">3</option>
                          <option value="4">4</option>
                          <option value="5+">5+</option>
                        </select>
                      </div>
                      )}

                      {formData.propertyType !== 'plot' && (
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Bathrooms
                        </label>
                        <select
                          name="bathrooms"
                          value={formData.bathrooms}
                          onChange={handleInputChange}
                            className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          <option value="">Select</option>
                          <option value="1">1</option>
                          <option value="2">2</option>
                          <option value="3">3</option>
                          <option value="4">4</option>
                          <option value="5+">5+</option>
                        </select>
                      </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 2: Location & Amenities */}
                {currentStep === 2 && (
                  <div className="space-y-4 md:space-y-6">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6 flex items-center">
                      <MapPin className="w-5 h-5 md:w-6 md:h-6 mr-2 text-purple-900" />
                      Location & Amenities
                    </h3>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Address *
                      </label>
                      <textarea
                        name="address"
                        required
                        rows={3}
                        value={formData.address}
                        onChange={handleInputChange}
                        placeholder="Enter complete address"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 md:gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Locality *
                        </label>
                        <input
                          type="text"
                          name="locality"
                          required
                          value={formData.locality}
                          onChange={handleInputChange}
                          placeholder="e.g., Whitefield"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          City
                        </label>
                        <input
                          type="text"
                          name="city"
                          value={formData.city}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Pincode
                        </label>
                        <input
                          type="text"
                          name="pincode"
                          value={formData.pincode}
                          onChange={handleInputChange}
                          placeholder="e.g., 560066"
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Landmark
                      </label>
                      <input
                        type="text"
                        name="landmark"
                        value={formData.landmark}
                        onChange={handleInputChange}
                        placeholder="e.g., Near ITPL"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                      />
                    </div>

                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-4">
                        Amenities
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
                        {amenitiesList.map((amenity) => (
                          <label key={amenity} className="flex items-center space-x-2 cursor-pointer">
                            <input
                              type="checkbox"
                              checked={formData.amenities.includes(amenity)}
                              onChange={() => handleAmenityToggle(amenity)}
                              className="w-4 h-4 text-purple-600 border-gray-300 rounded focus:ring-purple-500"
                            />
                            <span className="text-sm text-gray-700">{amenity}</span>
                          </label>
                        ))}
                      </div>
                    </div>
                  </div>
                )}

                {/* Step 3: Owner Information */}
                {currentStep === 3 && (
                  <div className="space-y-4 md:space-y-6">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6 flex items-center">
                      <User className="w-5 h-5 md:w-6 md:h-6 mr-2 text-purple-900" />
                      Owner Information
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Owner Name *
                        </label>
                        <div className="relative">
                          <User className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                          <input
                            type="text"
                            name="ownerName"
                            required
                            value={formData.ownerName}
                            onChange={handleInputChange}
                            placeholder="Enter owner name"
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Phone Number *
                        </label>
                        <div className="relative">
                          <Phone className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                          <input
                            type="tel"
                            name="ownerPhone"
                            required
                            value={formData.ownerPhone}
                            onChange={handleInputChange}
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                            placeholder="+91 89510 09430"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Email Address *
                        </label>
                        <div className="relative">
                          <Mail className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                          <input
                            type="email"
                            name="ownerEmail"
                            required
                            value={formData.ownerEmail}
                            onChange={handleInputChange}
                            placeholder="Enter email address"
                            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2">
                          Owner Type
                        </label>
                        <select
                          name="ownerType"
                          value={formData.ownerType}
                          onChange={handleInputChange}
                          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                        >
                          <option value="owner">Owner</option>
                          <option value="agent">Agent</option>
                          <option value="builder">Builder</option>
                        </select>
                      </div>
                    </div>

                    {/* Combined Media Upload Section */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Property Media *
                      </label>
                      <div className={`border-2 border-dashed rounded-lg p-6 text-center ${
                        formData.images.length === 0 
                          ? 'border-red-300 bg-red-50' 
                          : 'border-gray-300'
                      }`}>
                        <div className="flex justify-center space-x-4 mb-3">
                          <Camera className={`w-10 h-10 ${
                            formData.images.length === 0 ? 'text-red-400' : 'text-gray-400'
                          }`} />
                          <Video className="w-10 h-10 text-gray-400" />
                        </div>
                        <p className={`mb-4 text-sm ${
                          formData.images.length === 0 ? 'text-red-600 font-medium' : 'text-gray-600'
                        }`}>
                          {formData.images.length === 0 
                            ? 'Upload property images & videos (Required - At least 1 image)' 
                            : `Upload property media (${formData.images.length} image(s), ${formData.videos.length} video(s))`
                          }
                        </p>
                        <input
                          type="file"
                          multiple
                          accept="image/*,video/*"
                          onChange={handleMediaUpload}
                          className="hidden"
                          id="media-upload"
                          required
                        />
                        <label
                          htmlFor="media-upload"
                          className={`px-4 py-2 rounded-lg cursor-pointer transition-colors text-sm ${
                            formData.images.length === 0
                              ? 'bg-red-600 hover:bg-red-700 text-white'
                              : 'bg-purple-900 hover:bg-purple-800 text-white'
                          }`}
                        >
                          {formData.images.length === 0 ? 'Choose Images & Videos (Required)' : 'Add More Media'}
                        </label>
                      </div>
                      
                      {/* Images Preview */}
                      {formData.images.length > 0 && (
                        <div className="mt-4">
                          <h5 className="text-sm font-medium text-gray-700 mb-2">Images ({formData.images.length})</h5>
                          <div className="grid grid-cols-2 md:grid-cols-4 gap-2 md:gap-4">
                            {formData.images.map((image, index) => (
                              <div key={`img-${index}`} className="relative">
                                <img
                                  src={URL.createObjectURL(image)}
                                  alt={`Property ${index + 1}`}
                                  className="w-full h-24 object-cover rounded-lg"
                                />
                                <button
                                  type="button"
                                  onClick={() => removeImage(index)}
                                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Videos Preview */}
                      {formData.videos.length > 0 && (
                        <div className="mt-4">
                          <h5 className="text-sm font-medium text-gray-700 mb-2">Videos ({formData.videos.length})</h5>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            {formData.videos.map((video, index) => (
                              <div key={`vid-${index}`} className="relative">
                                <video
                                  src={URL.createObjectURL(video)}
                                  className="w-full h-32 object-cover rounded-lg"
                                  controls
                                />
                                <button
                                  type="button"
                                  onClick={() => removeVideo(index)}
                                  className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center hover:bg-red-600"
                                >
                                  <X className="w-4 h-4" />
                                </button>
                                <p className="text-xs text-gray-500 mt-1 truncate">{video.name}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Step 4: Review & Submit */}
                {currentStep === 4 && (
                  <div className="space-y-4 md:space-y-6">
                    <h3 className="text-xl md:text-2xl font-bold text-gray-800 mb-4 md:mb-6 flex items-center">
                      <FileText className="w-5 h-5 md:w-6 md:h-6 mr-2 text-purple-900" />
                      Review & Submit
                    </h3>

                    <div className="bg-gray-50 p-6 rounded-lg">
                      <h4 className="text-lg font-semibold text-gray-800 mb-4">Property Summary</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="font-medium">Title:</span> {formData.title}
                        </div>
                        <div>
                          <span className="font-medium">Type:</span> {formData.propertyType} - {formData.propertySubType}
                        </div>
                        <div>
                          <span className="font-medium">Price:</span> ₹{formData.price} ({formData.priceType})
                        </div>
                        <div>
                          <span className="font-medium">Area:</span> {formData.area} {formData.areaUnit}
                        </div>
                        {formData.securityDeposit && (
                          <div>
                            <span className="font-medium">Security Deposit:</span> ₹{formData.securityDeposit}
                          </div>
                        )}
                        {formData.maintenance && (
                          <div>
                            <span className="font-medium">Maintenance:</span> ₹{formData.maintenance}
                          </div>
                        )}
                        <div>
                          <span className="font-medium">Location:</span> {formData.locality}, {formData.city}
                        </div>
                        <div>
                          <span className="font-medium">Owner:</span> {formData.ownerName}
                        </div>
                        <div>
                          <span className="font-medium">Images:</span> {formData.images.length} image(s) uploaded
                        </div>
                        {formData.videos.length > 0 && (
                          <div>
                            <span className="font-medium">Videos:</span> {formData.videos.length} video(s) uploaded
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="bg-purple-50 p-4 rounded-lg">
                      <p className="text-purple-800 text-sm">
                        <strong>Note:</strong> Your property will be reviewed by our team before being published. 
                        You will receive a confirmation email once it's approved.
                      </p>
                    </div>
                  </div>
                )}

                {/* Navigation Buttons */}
                <div className="flex flex-col sm:flex-row justify-between gap-4 mt-6 md:mt-8 pt-6 border-t">
                  <button
                    type="button"
                    onClick={prevStep}
                    disabled={currentStep === 1}
                    className={`px-4 md:px-6 py-3 rounded-lg font-semibold transition-colors text-sm md:text-base ${
                      currentStep === 1
                        ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                        : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    }`}
                  >
                    Previous
                  </button>

                  {currentStep < totalSteps ? (
                    <button
                      type="button"
                      onClick={nextStep}
                      className="bg-purple-900 hover:bg-purple-800 text-white px-4 md:px-6 py-3 rounded-lg font-semibold transition-colors text-sm md:text-base"
                    >
                      Next
                    </button>
                  ) : (
                    <button
                      type="submit"
                      className="bg-green-600 hover:bg-green-700 text-white px-6 md:px-8 py-3 rounded-lg font-semibold transition-colors text-sm md:text-base"
                    >
                      Submit Property
                    </button>
                  )}
                </div>
              </form>
            </div>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="py-12 md:py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-2xl md:text-3xl font-bold text-gray-800 mb-4">
                Why List Your Property With Us?
              </h2>
              <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
                We provide the best platform to showcase your property to potential buyers and tenants
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 md:gap-8">
              <div className="text-center p-6">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="w-8 h-8 text-purple-900" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Wide Reach</h3>
                <p className="text-gray-600">
                  Your property will be visible to thousands of potential buyers and tenants across Bangalore.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Shield className="w-8 h-8 text-purple-900" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Verified Listings</h3>
                <p className="text-gray-600">
                  All properties are verified and approved, ensuring quality and authenticity for our users.
                </p>
              </div>

              <div className="text-center p-6">
                <div className="bg-purple-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Clock className="w-8 h-8 text-purple-900" />
                </div>
                <h3 className="text-xl font-semibold text-gray-800 mb-3">Quick Listing</h3>
                <p className="text-gray-600">
                  Get your property listed within 24 hours of submission with our fast approval process.
                </p>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default PostPropertyPage;
