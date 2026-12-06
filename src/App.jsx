import React, { useState } from 'react';
import Navbar from './Navbar';
import HeroBanner from './HeroBanner';
import StoreLayout from './StoreLayout';
import CategorySpotlight from './CategorySpotlight';
import Footer from './Footer';
import CartDrawer from './CartDrawer';

function App() {
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartCount, setCartCount] = useState(2);

  const handleOpenCart = () => setIsCartOpen(true);
  const handleCloseCart = () => setIsCartOpen(false);

  return (
    <div className="min-h-screen bg-white font-sans text-neutral-900 selection:bg-neutral-900 selection:text-white">
      <Navbar cartCount={cartCount} onCartClick={handleOpenCart} />

      <HeroBanner />
      <StoreLayout onOpenCart={handleOpenCart} onAddItem={() => setCartCount((prev) => prev + 1)} />
      <CategorySpotlight />
      <Footer />

      <CartDrawer isOpen={isCartOpen} onClose={handleCloseCart} />
    </div>
  );
}

export default App;