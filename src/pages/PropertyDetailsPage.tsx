import { useParams, Link } from 'react-router-dom';
import Header from '../components/Header';
import Footer from '../components/Footer';

const PropertyDetailsPage = () => {
  const { id } = useParams<{ id: string }>();
  
  console.log('PropertyDetailsPage rendered with id:', id);
  
  // Simple test return first
  return (
    <div className="min-h-screen">
      <Header />
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl font-bold text-gray-800 mb-4">Property Details Page</h1>
        <p className="text-xl text-gray-600 mb-8">ID: {id || 'No ID'}</p>
        <Link to="/properties" className="bg-purple-900 text-white px-6 py-3 rounded-lg hover:bg-purple-800 transition-colors">
          Back to Properties
        </Link>
      </div>
      <Footer />
    </div>
  );
};

export default PropertyDetailsPage;
