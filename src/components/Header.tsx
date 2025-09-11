import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X, User, LogOut } from 'lucide-react';

const Header = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userData, setUserData] = useState<any>(null);

  // Check authentication status
  useEffect(() => {
    const checkAuth = () => {
      const authToken = localStorage.getItem('authToken');
      const userDataStr = localStorage.getItem('userData');
      
      if (authToken && userDataStr) {
        setIsAuthenticated(true);
        setUserData(JSON.parse(userDataStr));
      } else {
        setIsAuthenticated(false);
        setUserData(null);
      }
    };

    checkAuth();
    
    // Listen for storage changes (when user logs in/out in another tab)
    window.addEventListener('storage', checkAuth);
    return () => window.removeEventListener('storage', checkAuth);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setIsAuthenticated(false);
    setUserData(null);
    setIsMenuOpen(false);
  };

  return (
    <header className="bg-white shadow-lg sticky top-0 z-50">
      {/* Main header */}
      <div className="container mx-auto px-4 py-2">
        <div className="flex items-center">
          {/* Left side - Mobile: Menu + Logo, Desktop: Logo */}
          <div className="flex items-center space-x-3 md:w-auto">
            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden"
            >
              {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
            {/* Mobile Logo - Attached to menu button */}
            <img 
              src="/logo.jpeg" 
              alt="NIMMAMETRO Logo" 
              className="h-12 w-auto md:hidden"
            />
            {/* Desktop Logo */}
            <img 
              src="/logo.jpeg" 
              alt="NIMMAMETRO Logo" 
              className="h-12 w-auto hidden md:block"
            />
          </div>

          {/* Right side - Equal width container */}
          <div className="flex justify-end flex-1 md:ml-auto">
            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-6">
              <Link to="/" className="text-gray-700 hover:text-purple-900 font-medium transition-colors">
                Home
              </Link>
              <Link to="/properties?type=buy" className="text-gray-700 hover:text-purple-900 font-medium transition-colors">
                Buy
              </Link>
              <Link to="/properties?type=rent" className="text-gray-700 hover:text-purple-900 font-medium transition-colors">
                Rent
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-purple-900 font-medium transition-colors">
                About
              </Link>
              
              {/* Authentication Section */}
              <div className="flex items-center space-x-3">
                {isAuthenticated ? (
                  <>
                    <div className="flex items-center space-x-2 text-gray-700">
                      <User className="w-4 h-4" />
                      <span className="text-sm">Hi, {userData?.name || 'User'}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-1 text-gray-700 hover:text-purple-900 font-medium transition-colors"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </>
                ) : (
                  <Link to="/login" className="flex items-center space-x-1 text-gray-700 hover:text-purple-900 font-medium transition-colors">
                    <User className="w-4 h-4" />
                    <span>Login/Signup</span>
                  </Link>
                )}
                <Link to="/post-property" className="bg-purple-900 text-white px-4 py-2 rounded-lg hover:bg-purple-800 transition-colors text-sm">
                  Post Property Free
                </Link>
              </div>
            </nav>

            {/* Mobile Navigation - Right side */}
            <div className="md:hidden">
              <Link to="/post-property" className="bg-purple-900 text-white px-3 py-2 rounded-lg hover:bg-purple-800 transition-colors text-xs">
                Post Property Free
              </Link>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <nav className="md:hidden mt-2 pb-2 border-t pt-2">
            <div className="flex flex-col space-y-3">
              <Link to="/" className="text-gray-700 hover:text-purple-900 font-medium">
                Home
              </Link>
              <Link to="/properties?type=buy" className="text-gray-700 hover:text-purple-900 font-medium">
                Buy
              </Link>
              <Link to="/properties?type=rent" className="text-gray-700 hover:text-purple-900 font-medium">
                Rent
              </Link>
              <Link to="/about" className="text-gray-700 hover:text-purple-900 font-medium">
                About
              </Link>
              
              {/* Mobile Authentication Section */}
              <div className="border-t pt-3 mt-3">
                {isAuthenticated ? (
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2 text-gray-700">
                      <User className="w-4 h-4" />
                      <span>Hi, {userData?.name || 'User'}</span>
                    </div>
                    <button
                      onClick={handleLogout}
                      className="flex items-center space-x-2 text-gray-700 hover:text-purple-900 font-medium"
                    >
                      <LogOut className="w-4 h-4" />
                      <span>Logout</span>
                    </button>
                  </div>
                ) : (
                  <Link to="/login" className="flex items-center space-x-2 text-gray-700 hover:text-purple-900 font-medium">
                    <User className="w-4 h-4" />
                    <span>Login/Signup</span>
                  </Link>
                )}
              </div>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
};

export default Header;