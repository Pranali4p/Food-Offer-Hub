import React from 'react';
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';

// This component is a Server Component by default, ideal for routing pages.
const RestaurantsPage: React.FC = () => {
  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8 text-center">
        
        <h1 className="text-5xl font-extrabold text-gray-900 mb-4">
          All Restaurant Directory
        </h1>
        <p className="text-xl text-gray-600 mb-10">
          Find thousands of restaurants and delivery spots available near you.
        </p>

        {/* Placeholder for a client component, like a detailed filterable list
          <RestaurantListClient /> 
        */}
        <div className="p-10 border-2 border-dashed border-gray-300 rounded-xl bg-white shadow-inner">
            <p className="text-gray-500 font-medium">
                [Feature Placeholder: Filterable Restaurant Listing Component goes here]
            </p>
            <div className="h-40 flex items-center justify-center mt-4">
                {/* [Image of restaurant search interface] */}
            </div>
        </div>

      </main>
      <Footer />
    </div>
  );
};

export default RestaurantsPage;