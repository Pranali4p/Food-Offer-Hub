import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import OfferList from "../components/OfferList";
import RestaurantList from "../components/RestaurantList"; 
import Footer from "../components/Footer";

const HomePage: React.FC = () => {
  return (
    // Full Page Background with Animation and Graphic
    <div className="min-h-screen relative overflow-hidden bg-gray-50">
      
      {/* Animated Background Layer */}
      <div 
        className="absolute inset-0 z-0 opacity-10" 
        style={{ 
          backgroundImage: 'linear-gradient(225deg, #fce3e3 0%, #f7f9fa 50%, #fce3e3 100%)',
          backgroundSize: '200% 200%',
          animation: 'backgroundPan 30s linear infinite alternate',
        }}
      />
      
      <Navbar />

      {/* Main Content Container: Centered Layout (max-w-7xl mx-auto) */}
      <main className="relative z-10 max-w-7xl mx-auto pb-20">
        
        {/* Hero Section */}
        <Hero /> 
        
        <div className="px-4 sm:px-6 lg:px-8">
            
            {/* Hot Offers Section */}
            <OfferList className="pt-4 pb-4" /> 
            
            {/* 💥 Minimal Separator Graphic */}
            <div className="flex justify-center my-8">
                <hr className="w-1/2 border-t-2 border-dashed border-red-300" />
            </div>
            
            {/* Top Restaurants Section */}
            <RestaurantList className="pt-4 pb-4" /> 
            
            {/* 💥 Minimal Separator Graphic */}
            <div className="flex justify-center my-8">
                <hr className="w-1/2 border-t-2 border-dashed border-red-300" />
            </div>

           
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default HomePage;