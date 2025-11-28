// OfferCard.tsx

import React from "react";

interface OfferCardProps {
  title: string;
  discount: string;
  items?: string; // ⬅️ NEW: Optional items/terms for the offer
}

const OfferCard: React.FC<OfferCardProps> = ({ title, discount, items }) => {
  return (
    // Card container remains the same, ensuring it's visually appealing
    <div className="bg-white rounded-xl shadow-2xl overflow-hidden w-72 text-center cursor-pointer 
                    transition duration-300 ease-in-out hover:shadow-red-400/50 hover:shadow-3xl hover:scale-[1.05]">

      {/* 💥 Graphic Accent: Discount Banner Strip */}
      <div className="bg-red-600 text-white py-3 px-4">
        <p className="text-2xl font-black tracking-wider animate-pulseOnce">
          {discount} OFF
        </p>
      </div>
      
      {/* Offer Details */}
      <div className="p-6">
        <h3 className="font-bold text-xl text-gray-800 mb-2">{title}</h3>
        
        {/* 📝 NEW: Displaying the items/terms for the offer */}
        {items && (
          <p className="text-sm text-gray-600 border-t border-dashed pt-2 mt-2">
            Applies to: **{items}**
          </p>
        )}
        
        <button 
          className="mt-4 w-full bg-orange-400 text-white py-2 rounded-full font-semibold
                     transition duration-200 hover:bg-orange-500 hover:shadow-md"
        >
          Claim Offer
        </button>
      </div>
    </div>
  );
};

export default OfferCard;