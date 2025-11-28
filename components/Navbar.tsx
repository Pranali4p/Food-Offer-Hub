"use client";
import React from "react";
// Assuming you have 'lucide-react' or similar icons installed
import { User, Menu } from 'lucide-react'; 
import Link from 'next/link'; // ⬅️ NEW: Import Link for navigation

const Navbar: React.FC = () => {
  // Define base link classes for clean code
  // We apply the 'group' class here to make the hover effect work on the inner <span>
  const linkClass = "group relative cursor-pointer transition duration-300 ease-in-out py-2 text-gray-700 hover:text-red-600";
  
  // Define the navigation items and their paths
  const navItems = [
    { name: "Home", href: "/" },
    { name: "Offers", href: "/offers" },
    { name: "Restaurants", href: "/restaurants" }, // Assuming a /restaurants page
    { name: "Categories", href: "/categories" }, // Assuming a /categories page
  ];

  return (
    // 🎨 Graphic Enhancement: Used a lighter background with a stronger shadow.
    <nav className="w-full bg-white shadow-xl sticky top-0 z-50 p-4 flex justify-between items-center px-8">
      
      {/* Logo: Always link to the homepage */}
      <Link href="/" passHref>
        <h1 className="text-3xl font-extrabold text-red-600 tracking-tight cursor-pointer">
          Food Offer Hub
        </h1>
      </Link>

      {/* Navigation Links (Desktop) */}
      <ul className="hidden md:flex gap-8 text-base font-medium">
        {navItems.map((item) => (
          <li key={item.name} className="flex items-center">
            {/* ⬅️ WRAPPED ENTIRE LI CONTENT IN LINK */}
            <Link href={item.href} passHref className={linkClass}>
              {item.name}
              {/* Animated Bottom Bar Graphic */}
              <span className="absolute bottom-0 left-0 w-full h-0.5 bg-red-500 transform scale-x-0 origin-left transition duration-300 group-hover:scale-x-100"></span>
            </Link>
          </li>
        ))}
      </ul>

      {/* CTA / Right Actions */}
      <div className="flex items-center gap-4">
        {/* 🚀 Animated CTA Button: Now an A Link inside a Link component */}
        <Link href="/signin" passHref className="hidden md:flex">
          <button className="flex items-center bg-red-600 text-white px-4 py-2 rounded-lg text-sm font-semibold 
                             transition duration-300 ease-in-out shadow-md
                             hover:bg-red-700 hover:shadow-lg hover:scale-[1.03]">
            <User size={18} className="mr-1" /> {/* Graphic: Icon */}
            Sign In
          </button>
        </Link>
        
        {/* Mobile Menu Icon (Still just a button, needs state for the menu) */}
        <button className="md:hidden text-gray-700 hover:text-red-500 transition duration-300">
          <Menu size={24} />
        </button>
      </div>
    </nav>
  );
};

export default Navbar;