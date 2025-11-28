import React from "react";

const Hero: React.FC = () => {
  return (
    // 🎨 Enhanced Graphic Container: 
    // Using a deep gradient for a premium look. Consider replacing 'from-red-600'
    // with an image overlay for a professional aesthetic.
    <div className="w-full bg-gradient-to-br from-red-600 to-red-800 text-white py-32 text-center relative overflow-hidden shadow-2xl">
      
      {/* 🖼️ Optional: Add a Subtle Pattern Graphic */}
      <div className="absolute inset-0 opacity-10 bg-[url('/pattern.svg')] pointer-events-none"></div>

      <div className="relative z-10 max-w-4xl mx-auto px-4">
        
        {/* 🚀 Animated Heading */}
        <h2 
          className="text-6xl sm:text-7xl font-extrabold mb-4 animate-fadeInUp"
          style={{ animationDelay: '0ms' }}
        >
          Big Savings on Your <span className="text-orange-300">Favorite Food!</span>
        </h2>
        
        {/* 🚀 Animated Subheading */}
        <p 
          className="text-xl sm:text-2xl mt-4 font-light animate-fadeInUp"
          style={{ animationDelay: '200ms' }}
        >
          Grab exclusive discounts from **top restaurants** near you today.
        </p>
        
        {/* 🚀 Animated Button with Interactive Hover Effect */}
        <button 
          className="mt-10 bg-white text-red-600 px-10 py-3 rounded-full font-bold text-lg 
                     shadow-lg transition duration-300 ease-in-out 
                     hover:bg-orange-400 hover:text-white hover:shadow-xl hover:-translate-y-0.5 
                     animate-fadeInUp"
          style={{ animationDelay: '400ms' }}
        >
          Explore Offers
        </button>
      </div>
    </div>
  );
};

export default Hero;