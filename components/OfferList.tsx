import React from "react";
import OfferCard from "./OfferCard";

// 📝 Data updated to include Swiggy, Zomato, and EatClub offers
const offers = [
  { title: "Swiggy First Order", discount: "50%" },      // ⬅️ NEW PLATFORM
  { title: "Zomato Gold Discount", discount: "25%" },    // ⬅️ NEW PLATFORM
  { title: "EatClub Any 2nd Dish", discount: "FREE" },   // ⬅️ NEW PLATFORM
  { title: "Dominos Special Combo", discount: "40%" },
  { title: "KFC Bucket Deal", discount: "30%" },
  { title: "Burger King Meal Offer", discount: "35%" },
];

// 📝 1. Define the props interface
interface ListProps {
  className?: string; // Allows passing a className string, which is optional
}

// 🔄 2. Update the component to accept and destructure the prop
const OfferList: React.FC<ListProps> = ({ className }) => {
  return (
    // 🎨 3. Apply the minimal padding and the passed-in className
    <div className={`pt-4 pb-4 ${className || ''}`}>
      
      {/* 💥 Graphic Title Accent (Centered) */}
      <h2 className="text-4xl font-extrabold text-gray-800 mb-8 w-full text-center">
        <span className="border-b-4 border-red-500 inline-block pb-1">
          🔥 Hot Offers Just For You
        </span>
      </h2>
      
      {/* 🍽️ Card List Layout with Animation (Centered) */}
      <div className="flex gap-8 flex-wrap justify-center">
        {offers.map((offer, index) => (
          <div
            key={index}
            className="animate-fadeInUp"
            style={{ animationDelay: `${index * 150}ms` }} 
          >
            <OfferCard
              title={offer.title}
              discount={offer.discount}
              // Note: If OfferCard was updated to accept the 'items' prop, 
              // you would add it here: items={offer.items}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default OfferList;