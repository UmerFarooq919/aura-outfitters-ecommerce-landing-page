import React, { useState } from 'react';
import Navbar from './Navbar';
import HeroBanner from './HeroBanner';
import StoreLayout from './StoreLayout';
import CategorySpotlight from './CategorySpotlight';
import Footer from './Footer';
import CartDrawer from './CartDrawer';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900 selection:bg-neutral-900 selection:text-white">
      
      {/* Navbar mein onCartClick pass karein */}
      <Navbar cartCount={2} onCartClick={() => setIsCartOpen(true)} />
      
      <HeroBanner />
      <StoreLayout />
      <CategorySpotlight />
      <Footer />

      {/* Slide-over Cart Drawer */}
      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />

    </div>
  );
}

export default App;