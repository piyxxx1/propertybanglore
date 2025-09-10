import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import HomePage from './pages/HomePage';
import AboutPage from './pages/AboutPage';
import PropertiesPage from './pages/PropertiesPage';
import PostPropertyPage from './pages/PostPropertyPage';
import PropertyDetailsPage from './pages/PropertyDetailsPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/property/:id" element={<PropertyDetailsPage />} />
        <Route path="/properties" element={<PropertiesPage />} />
        <Route path="/post-property" element={<PostPropertyPage />} />
      </Routes>
    </Router>
  );
}

export default App;