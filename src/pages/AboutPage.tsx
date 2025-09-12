import React from 'react';
import Header from '../components/Header';
import Footer from '../components/Footer';
import { MapPin, Users, Home, CheckCircle, Star, Building, Phone, Mail, Award } from 'lucide-react';

const AboutPage = () => {
  const services = [
    'Buy / Sell / Rent Properties',
    'Property Discovery & Site Visits',
    'Local Agent Support',
    'Document Assistance & Deal Closure',
    'Rental Property Management',
    'Tech Tools for Agents'
  ];

  const locations = [
    'Whitefield',
    'Yelahanka',
    'Rajajinagar',
    'Indiranagar',
    'HSR Layout',
    'Jayanagar'
  ];

  const whyChooseUs = [
    'One Agent per Pin Code – No confusion. No duplicate calls.',
    'Hyperlocal Expertise – Our agents know their areas inside-out.',
    'Verified Listings – No spam, no fake properties.',
    'Offline + Online Support – Tech-powered, human-backed.',
    'Complete Transparency – Real prices, real people, real deals.'
  ];

  return (
    <div className="min-h-screen">
      <Header />
      <main>
        {/* Hero Section */}
        <section className="bg-gradient-to-r from-purple-900 to-purple-700 text-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">🚀 About Us</h1>
            <p className="text-xl max-w-4xl mx-auto leading-relaxed">
              Nimmametro.com is Bangalore's first hyperlocal PropTech platform, built to solve real estate challenges pin code by pin code. We connect buyers, sellers, renters, and agents through a powerful mix of technology, local expertise, and personalized service.
            </p>
          </div>
        </section>

        {/* Our Unique Model */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto text-center">
              <h2 className="text-4xl font-bold text-gray-800 mb-8">Our unique model?</h2>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-6 rounded-lg mb-8">
                <p className="text-2xl font-semibold text-purple-900">One Pin Code. One Agent. One PropStore.</p>
              </div>
              <p className="text-lg text-gray-600 leading-relaxed">
                Every neighborhood in Bangalore has its own Nimmametro PropStore — a dedicated, local real estate hub led by a trusted area expert. This makes real estate more efficient, transparent, and reliable for everyone.
              </p>
            </div>
          </div>
        </section>

        {/* What is a PropStore */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">🧱 What is a Nimmametro PropStore?</h2>
              <p className="text-lg text-gray-600 mb-8 text-center">
                A PropStore is a local real estate hub that serves a specific pin code. It's not just a listing page — it's a full-service property solution powered by:
              </p>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                  <Users className="w-12 h-12 text-purple-900 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-800 mb-2">One verified local agent</h3>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                  <Home className="w-12 h-12 text-purple-900 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-800 mb-2">Curated listings (buy, sell, rent)</h3>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                  <MapPin className="w-12 h-12 text-purple-900 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-800 mb-2">On-ground support (site visits, negotiation, legal help)</h3>
                </div>
                <div className="bg-white p-6 rounded-lg shadow-md text-center">
                  <Phone className="w-12 h-12 text-purple-900 mx-auto mb-4" />
                  <h3 className="font-semibold text-gray-800 mb-2">Tech tools for fast, easy communication</h3>
                </div>
              </div>

              <div className="bg-purple-100 p-6 rounded-lg text-center">
                <h3 className="text-xl font-semibold text-purple-900 mb-2">End-to-end transaction management</h3>
                <p className="text-gray-700">
                  Whether you're buying your first flat or selling your family home, your PropStore Agent is with you — from search to signature.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Why Choose Nimmametro */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">🌟 Why Choose Nimmametro?</h2>
              <div className="space-y-4">
                {whyChooseUs.map((item, index) => (
                  <div key={index} className="flex items-start space-x-3">
                    <CheckCircle className="w-6 h-6 text-green-500 mt-1 flex-shrink-0" />
                    <p className="text-lg text-gray-700">{item}</p>
                  </div>
                ))}
              </div>
              <div className="mt-8 text-center">
                <p className="text-xl font-semibold text-purple-900">
                  We're not just building a real estate portal — we're building trust in every neighborhood.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Where We Operate */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">📍 Where We Operate</h2>
              <p className="text-lg text-gray-600 mb-8 text-center">
                We currently serve 140+ pin codes across Bangalore, with active PropStores and agents in:
              </p>
              
              <div className="grid md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
                {locations.map((location, index) => (
                  <div key={index} className="bg-white p-4 rounded-lg shadow-md text-center">
                    <MapPin className="w-6 h-6 text-purple-900 mx-auto mb-2" />
                    <p className="font-semibold text-gray-800">{location}</p>
                  </div>
                ))}
              </div>
              
              <p className="text-center text-lg text-purple-900 font-semibold">
                📈 New PropStores are being added every month as we grow across the city.
              </p>
            </div>
          </div>
        </section>

        {/* Founder's Message */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">👤 Founder's Message</h2>
              <div className="bg-purple-50 border-l-4 border-purple-500 p-8 rounded-lg">
                <blockquote className="text-lg text-gray-700 italic mb-6">
                  "Real estate is local. We built Nimmametro to bring back trust, simplicity, and local expertise into every property transaction. Our PropStores are not just about listings — they're about ownership and accountability at the neighborhood level."
                </blockquote>
                <div className="text-right">
                  <p className="font-semibold text-purple-900">— Mr. Beerappa Vagguru, Founder & CEO</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Our Services */}
        <section className="py-16 bg-gray-50">
          <div className="container mx-auto px-4">
            <div className="max-w-4xl mx-auto">
              <h2 className="text-4xl font-bold text-gray-800 mb-8 text-center">🛠️ Our Services</h2>
              <div className="grid md:grid-cols-2 gap-4">
                {services.map((service, index) => (
                  <div key={index} className="flex items-center space-x-3 bg-white p-4 rounded-lg shadow-md">
                    <CheckCircle className="w-6 h-6 text-green-500 flex-shrink-0" />
                    <p className="text-gray-700">{service}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Tagline */}
        <section className="py-16 bg-purple-900 text-white">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-4xl font-bold mb-4">🏘️ Nimmametro.com</h2>
            <p className="text-2xl font-semibold mb-4">"One City. Many Pin Codes. One Trusted PropStore in Each."</p>
            <div className="flex flex-col sm:flex-row justify-center items-center space-y-4 sm:space-y-0 sm:space-x-8 mt-8">
              <div className="flex items-center space-x-2 whitespace-nowrap">
                <Phone className="w-6 h-6" />
                <span>+91 89510 09430</span>
              </div>
              <div className="flex items-center space-x-2 whitespace-nowrap">
                <Mail className="w-6 h-6" />
                <span>info@nimmametro.com</span>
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