import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { Award, Users, Home, TrendingUp, Shield, Clock } from 'lucide-react';

const AboutPage = () => {
  const stats = [
    { icon: Home, number: '500+', label: 'Properties Sold' },
    { icon: Users, number: '1000+', label: 'Happy Clients' },
    { icon: Award, number: '15+', label: 'Years Experience' },
    { icon: TrendingUp, number: '95%', label: 'Success Rate' }
  ];

  const features = [
    {
      icon: Shield,
      title: 'Verified Properties',
      description: 'All our properties are thoroughly verified and approved for your peace of mind.'
    },
    {
      icon: Users,
      title: 'Expert Team',
      description: 'Our experienced real estate professionals guide you through every step.'
    },
    {
      icon: Clock,
      title: '24/7 Support',
      description: 'Round-the-clock customer support to assist you with all your queries.'
    }
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">About NIMMAMETRO</h1>
            <p className="text-xl max-w-3xl mx-auto">
              Your trusted partner in finding the perfect property in Bangalore. 
              We specialize in premium residential and commercial properties across the city's prime locations.
            </p>
          </div>
        </section>

        {/* Stats Section */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <stat.icon className="w-8 h-8 text-blue-900" />
                  </div>
                  <div className="text-3xl font-bold text-blue-900 mb-2">{stat.number}</div>
                  <div className="text-gray-600">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* About Content */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold text-gray-800 mb-6">
                  Why Choose NIMMAMETRO?
                </h2>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  With over 15 years of experience in Bangalore's real estate market, NIMMAMETRO has established 
                  itself as a trusted name in property dealings. We understand the local market dynamics and 
                  help our clients make informed decisions.
                </p>
                <p className="text-gray-600 mb-6 leading-relaxed">
                  Our commitment to transparency, quality service, and customer satisfaction has earned us 
                  the trust of over 1000 happy clients. Whether you're buying your first home or investing 
                  in commercial property, we're here to guide you every step of the way.
                </p>
                <div className="flex flex-col sm:flex-row gap-4">
                  <button className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                    Contact Us
                  </button>
                  <button className="border border-blue-900 text-blue-900 hover:bg-blue-900 hover:text-white px-8 py-3 rounded-lg font-semibold transition-colors">
                    View Properties
                  </button>
                </div>
              </div>
              <div>
                <img
                  src="https://images.pexels.com/photos/3184291/pexels-photo-3184291.jpeg?auto=compress&cs=tinysrgb&w=800"
                  alt="Real Estate Team"
                  className="rounded-lg shadow-lg"
                />
              </div>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-4xl font-bold text-gray-800 mb-4">Our Services</h2>
              <p className="text-xl text-gray-600 max-w-2xl mx-auto">
                We provide comprehensive real estate services to meet all your property needs
              </p>
            </div>
            <div className="grid md:grid-cols-3 gap-8">
              {features.map((feature, index) => (
                <div key={index} className="text-center p-6 bg-gray-50 rounded-lg hover:shadow-lg transition-shadow">
                  <div className="bg-blue-100 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <feature.icon className="w-8 h-8 text-blue-900" />
                  </div>
                  <h3 className="text-xl font-semibold text-gray-800 mb-3">{feature.title}</h3>
                  <p className="text-gray-600">{feature.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Mission & Vision */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12">
              <div className="text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <Award className="w-10 h-10 text-blue-900" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Mission</h3>
                <p className="text-gray-600 leading-relaxed">
                  To provide exceptional real estate services that help our clients find their dream properties 
                  while maintaining the highest standards of integrity, transparency, and customer satisfaction.
                </p>
              </div>
              <div className="text-center">
                <div className="bg-blue-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto mb-6">
                  <TrendingUp className="w-10 h-10 text-blue-900" />
                </div>
                <h3 className="text-2xl font-bold text-gray-800 mb-4">Our Vision</h3>
                <p className="text-gray-600 leading-relaxed">
                  To become Bangalore's most trusted and preferred real estate partner, known for our 
                  expertise, reliability, and commitment to delivering exceptional value to our clients.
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

export default AboutPage;
