import React from "react";
import Image from "next/image";
import Link from "next/link"; // ⬅️ REQUIRED for clickable card

interface RestaurantCardProps {
  name: string;
  rating: string;
  image: string;
}

const RestaurantCard: React.FC<RestaurantCardProps> = ({ name, rating, image }) => {
  return (
    // 🔗 Wrap the entire card in a Next.js Link
    <Link 
      href={`/offers?restaurant=${name}`} 
      passHref 
      // 🚀 Animation Added: Smooth transition and a "lift/pop" on hover.
      className="bg-white rounded-xl shadow-lg overflow-hidden w-72 transition duration-300 ease-in-out cursor-pointer hover:shadow-2xl hover:scale-[1.03]"
    >
      
      {/* 🖼️ Image Container with Aspect Ratio */}
      <div className="relative w-full h-40"> 
        <Image 
          src={image} 
          alt={name} 
          layout="fill" 
          objectFit="cover" 
          className="shadow-inner" 
        />
      </div>

      <div className="p-4">
        {/* Restaurant Name */}
        <h3 className="text-xl font-bold text-gray-800 truncate">{name}</h3>
        
        {/* Rating and Reviews Graphic */}
        <div className="flex items-center mt-1">
          <p className="text-yellow-500 text-lg mr-2">
            ⭐ {rating}
          </p>
          <span className="text-sm text-gray-500">(View Reviews)</span> 
        </div>
        
        {/* Action button acts as a visual cue inside the link */}
        <button className="w-full mt-3 bg-red-500 text-white py-2 rounded-lg font-semibold 
                           transition duration-300 hover:bg-red-600">
            View Offers
        </button>
      </div>
    </Link>
  );
};

export default RestaurantCard;