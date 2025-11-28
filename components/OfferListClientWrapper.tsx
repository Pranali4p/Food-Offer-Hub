// components/OfferListClientWrapper.tsx
"use client"; // ⬅️ THIS IS CRUCIAL: Declares this as a Client Component

import React from 'react';
import OfferCard from './OfferCard'; // Adjust path if necessary
import { useRouter } from 'next/navigation'; // Only imported if needed for client-side navigation

interface Offer { // Re-define or import the Offer interface
  id: number;
  vendor: string;
  title: string;
  discount: string;
  items: string;
}

interface OfferListClientWrapperProps {
    offers: Offer[];
}

const OfferListClientWrapper: React.FC<OfferListClientWrapperProps> = ({ offers }) => {
    // If you need client-side navigation inside this wrapper, import useRouter here
    // const router = useRouter(); 

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
            {offers.map((offer, index) => (
              <div 
                key={offer.id} 
                className="animate-fadeInUp"
                style={{ animationDelay: `${index * 150}ms` }}
              >
                <OfferCard
                  title={offer.title}
                  discount={offer.discount}
                  items={offer.items}
                />
              </div>
            ))}
        </div>
    );
};

export default OfferListClientWrapper;