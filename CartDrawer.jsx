import React, { useState } from 'react';
import { X, Plus, Minus, Trash2, ShoppingBag, ArrowRight } from 'lucide-react';

export default function CartDrawer({ isOpen, onClose }) {
  // Sample initial cart items
  const [cartItems, setCartItems] = useState([
    {
      id: 1,
      name: 'Minimalist Oxford Shirt',
      size: 'L',
      price: 85,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1602810318383-e386cc2a3ccf?q=80&w=300&auto=format&fit=crop'
    },
    {
      id: 3,
      name: 'Urban Streetwear Runner',
      size: '42',
      price: 145,
      quantity: 1,
      image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=300&auto=format&fit=crop'
    }
  ]);

  // Quantity update handler
  const updateQty = (id, delta) => {
    setCartItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  // Remove item handler
  const removeItem = (id) => {
    setCartItems((prev) => prev.filter((item) => item.id !== id));
  };

  // Subtotal calculation
  const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-hidden">
      {/* Dark Backdrop Overlay */}
      <div 
        onClick={onClose} 
        className="fixed inset-0 bg-neutral-950/50 backdrop-blur-xs transition-opacity"
      />

      {/* Slide-over Panel (Yeh 2 divs miss ho gaye thay) */}
      <div className="fixed inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white shadow-2xl flex flex-col justify-between">
          
          {/* Drawer Header */}
          <div className="px-6 py-5 border-b border-neutral-200 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <ShoppingBag className="w-5 h-5 text-neutral-900" />
              <h2 className="text-base font-bold text-neutral-900">
                Shopping Bag ({cartItems.reduce((sum, i) => sum + i.quantity, 0)})
              </h2>
            </div>
            <button 
              onClick={onClose} 
              className="p-2 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
            {cartItems.length === 0 ? (
              <div className="text-center py-20 space-y-3">
                <p className="text-sm font-medium text-neutral-500">Your bag is currently empty.</p>
                <button 
                  onClick={onClose}
                  className="text-xs font-bold underline text-neutral-900 hover:opacity-75"
                >
                  Continue Shopping
                </button>
              </div>
            ) : (
              cartItems.map((item) => (
                <div key={item.id} className="flex gap-4 pb-6 border-b border-neutral-100">
                  {/* Product Thumbnail */}
                  <img 
                    src={item.image} 
                    alt={item.name} 
                    className="w-20 h-24 object-cover rounded-xl bg-neutral-100 shrink-0"
                  />

                  {/* Item Details */}
                  <div className="flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex justify-between items-start gap-2">
                        <h3 className="text-sm font-bold text-neutral-900 leading-snug">
                          {item.name}
                        </h3>
                        <button 
                          onClick={() => removeItem(item.id)}
                          className="text-neutral-400 hover:text-red-600 transition"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                      <p className="text-xs text-neutral-500 mt-0.5">Size: {item.size}</p>
                    </div>

                    <div className="flex items-center justify-between mt-3">
                      {/* Quantity Controls */}
                      <div className="flex items-center border border-neutral-200 rounded-lg">
                        <button 
                          onClick={() => updateQty(item.id, -1)}
                          className="p-1.5 text-neutral-600 hover:text-neutral-900"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-bold text-neutral-900">
                          {item.quantity}
                        </span>
                        <button 
                          onClick={() => updateQty(item.id, 1)}
                          className="p-1.5 text-neutral-600 hover:text-neutral-900"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      {/* Price */}
                      <span className="text-sm font-extrabold text-neutral-900">
                        ${(item.price * item.quantity).toFixed(2)}
                      </span>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Drawer Footer (Subtotal & Checkout) */}
          {cartItems.length > 0 && (
            <div className="border-t border-neutral-200 px-6 py-6 bg-neutral-50 space-y-4">
              <div className="flex items-center justify-between text-sm">
                <span className="text-neutral-500 font-medium">Subtotal</span>
                <span className="text-lg font-extrabold text-neutral-900">${subtotal.toFixed(2)}</span>
              </div>
              <p className="text-[11px] text-neutral-400">
                Shipping and taxes calculated at checkout.
              </p>
              <button className="w-full bg-neutral-900 text-white font-semibold py-3.5 rounded-xl text-xs hover:bg-neutral-800 transition flex items-center justify-center gap-2 shadow-md">
                Proceed to Checkout
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}

        </div>
      </div>
    </div>
  );
}