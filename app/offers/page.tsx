// app/offers/page.tsx

// 1️⃣ Import statements
import React from 'react';
import Link from 'next/link'; // ⬅️ REQUIRED for internal navigation
import Navbar from '../../components/Navbar';
import Footer from '../../components/Footer';
import OfferListClientWrapper from '../../components/OfferListClientWrapper'; // ⬅️ NEW: The wrapper must be imported

// 2️⃣ Define types and data (Can remain in a Server Component)
interface Offer {
  id: number;
  vendor: string;
  title: string;
  discount: string;
  items: string;
}

const ALL_OFFERS: Offer[] = [
  { id: 1, vendor: "Swiggy", title: "Weekend Mega Deal", discount: "60%", items: "Burgers, Pizzas" },
  { id: 2, vendor: "Swiggy", title: "New User Discount", discount: "₹150", items: "All Restaurants" },
  { id: 3, vendor: "Zomato", title: "Zomato Gold Extra 10%", discount: "10%", items: "Gold Restaurants" },
  { id: 4, vendor: "Zomato", title: "Flash Sale Tacos", discount: "50%", items: "Taco Bell" },
  { id: 5, vendor: "EatClub", title: "Buy 1 Get 1 FREE", discount: "FREE", items: "All Brands" },
  { id: 6, vendor: "Dominos", title: "Dominos Special Combo", discount: "40%", items: "Pizza & Sides" },
];

// 3️⃣ Component
interface OffersPageProps {
  searchParams: { restaurant?: string };
}

const OffersPage = ({ searchParams }: OffersPageProps) => {
  const restaurantName = searchParams?.restaurant || 'All Offers';

  const filteredOffers = ALL_OFFERS.filter(
    offer =>
      restaurantName === 'All Offers' ||
      offer.vendor.toLowerCase() === restaurantName.toLowerCase()
  );

  return (
    <div className="min-h-screen bg-gray-50">
      <Navbar />
      <main className="max-w-7xl mx-auto py-12 px-4 sm:px-6 lg:px-8">
        
        {/* 💥 Dynamic Title and Graphic Accent */}
        <div className="text-center mb-10">
            <h1 className="text-5xl font-extrabold text-gray-900 mb-2">
                {restaurantName === 'All Offers' ? '🚀 All Exclusive Deals' : `${restaurantName.toUpperCase()} Deals!`}
            </h1>
            <p className="text-xl text-red-600 font-medium">
              We found {filteredOffers.length} offers just for you.
            </p>
        </div>
        
        {filteredOffers.length > 0 ? (
          // 🍽️ Grid Layout for Offers with Staggered Animation
          <OfferListClientWrapper offers={filteredOffers} />
        ) : (
          // No Offers State (Graphic Placeholder)
          <div className="text-center py-20 bg-white rounded-lg shadow-xl border border-gray-200">
            <h2 className="text-3xl font-bold text-gray-500">
              💔 No current offers for {restaurantName}.
            </h2>
            
            {/* 💥 CORRECTED: Use Link for internal navigation */}
            <Link 
              href="/" 
              className="mt-6 bg-red-500 text-white px-6 py-2 rounded-full transition hover:bg-red-600 shadow-md inline-block"
            >
              Browse All Restaurants
            </Link>
          </div>
        )}
      </main>
      <Footer />
    </div>
  );
};

export default OffersPage;