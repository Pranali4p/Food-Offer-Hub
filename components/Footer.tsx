// Footer.tsx
import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="w-full bg-gradient-to-r from-gray-900 to-gray-800 text-white pt-12 pb-6 mt-16 shadow-2xl">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Section: Links & Contact */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-10 text-left border-b border-gray-700 pb-8">
          
          <div>
            <h3 className="text-lg font-bold mb-3 text-orange-400">Company</h3>
            <ul className="space-y-2">
              <li className="transition duration-300 hover:text-orange-400 cursor-pointer">About Us</li>
              <li className="transition duration-300 hover:text-orange-400 cursor-pointer">Careers</li>
              <li className="transition duration-300 hover:text-orange-400 cursor-pointer">Blog</li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-bold mb-3 text-orange-400">Support</h3>
            <ul className="space-y-2">
              <li className="transition duration-300 hover:text-orange-400 cursor-pointer">Help Center</li>
              <li className="transition duration-300 hover:text-orange-400 cursor-pointer">Contact</li>
              <li className="transition duration-300 hover:text-orange-400 cursor-pointer">Terms & Privacy</li>
            </ul>
          </div>

          <div className="col-span-2 md:col-span-1">
             <h3 className="text-lg font-bold mb-3 text-orange-400">Follow Us</h3>
             {/* Social Icons (Placeholders) */}
             <div className="flex space-x-4">
                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center transition duration-300 hover:bg-orange-500 cursor-pointer">F</div>
                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center transition duration-300 hover:bg-orange-500 cursor-pointer">T</div>
                <div className="w-8 h-8 rounded-full bg-gray-700 flex items-center justify-center transition duration-300 hover:bg-orange-500 cursor-pointer">I</div>
             </div>
          </div>

        </div>

        {/* Bottom Section: Copyright */}
        <div className="text-center text-gray-500 text-sm">
          <p>© {new Date().getFullYear()} Food Offer Hub. All rights reserved.</p>
          <p className="mt-1">Built with Next.js and Tailwind CSS.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;