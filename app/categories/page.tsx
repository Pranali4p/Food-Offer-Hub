import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

// Mock data for categories
const categories = [
    { name: 'Pizza', icon: '🍕', description: 'The cheesy classics and modern twists.' },
    { name: 'Indian', icon: '🌶️', description: 'Curries, biryanis, and tandoori delights.' },
    { name: 'Sushi', icon: '🍣', description: 'Fresh rolls and traditional Japanese cuisine.' },
    { name: 'Desserts', icon: '🍰', description: 'Sweet treats for every craving.' },
    { name: 'Burgers', icon: '🍔', description: 'Gourmet patties and quick-serve favorites.' },
    { name: 'Healthy', icon: '🥗', description: 'Salads, bowls, and low-carb options.' },
];

const CategoriesPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        
        <div className="text-center mb-10">
            <h1 className="text-5xl font-extrabold text-gray-900 mb-2">
                Browse by Cuisine
            </h1>
            <p className="text-xl text-red-600 font-medium">
              Discover your next favorite meal through categories.
            </p>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
            {categories.map((cat, index) => (
                <div 
                    key={index} 
                    className="bg-white rounded-xl p-6 text-center shadow-lg transition duration-300 hover:shadow-xl hover:scale-[1.02] cursor-pointer border border-gray-100"
                >
                    <span className="text-6xl block mb-2">{cat.icon}</span>
                    <h2 className="text-xl font-bold text-gray-800">{cat.name}</h2>
                    <p className="text-sm text-gray-500 mt-1">{cat.description}</p>
                </div>
            ))}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default CategoriesPage;