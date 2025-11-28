import React from "react";
import RestaurantCard from "./RestaurantCard";

// 📝 Define the props interface
interface ListProps {
  className?: string; // Allows passing a className string, which is optional
}

const restaurants = [
  { name: "Swiggy", rating: "4.7", image: "/images/swiggy-logo.jpg" },
  { name: "Zomato", rating: "4.6", image: "/images/Zomato_Logo.jpg" },
  { name: "EatClub", rating: "4.4", image: "/images/eatclub-logo.jpg" },
  
];



// 🔄 Update the component to accept and destructure the prop
const RestaurantList: React.FC<ListProps> = ({ className }) => {
  return (
    // 🎨 Apply the minimal vertical padding and the passed-in className
    <div className={`pt-4 pb-4 ${className || ''}`}>
      
      {/* 💥 Graphic Title Accent (Centered) */}
      <h2 className="text-4xl font-extrabold text-gray-800 mb-8 w-full text-center">
        <span className="border-b-4 border-red-500 inline-block pb-1">
          Top Restaurants Near You
        </span>
      </h2>
      
      {/* 🍽️ Card List Layout with Animation (Centered - Removed md:justify-start) */}
      <div className="flex gap-8 flex-wrap justify-center">
        {restaurants.map((res, index) => (
          <div
            key={index}
            // 🚀 Applies the staggered entrance animation
            className="animate-fadeInUp"
            style={{ animationDelay: `${index * 150}ms` }} 
          >
            <RestaurantCard
              name={res.name}
              rating={res.rating}
              image={res.image}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default RestaurantList;