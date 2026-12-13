import React, { useState } from 'react';
import { ArrowRight, SlidersHorizontal, ShoppingBag } from 'lucide-react';

const SAMPLE_PRODUCTS = [
  {
    id: 1,
    name: 'Heavyweight Boxy Tee',
    category: 'Shirts',
    price: '$45',
    image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 2,
    name: 'Relaxed Pleated Trousers',
    category: 'Pants',
    price: '$88',
    image: 'https://images.unsplash.com/photo-1594633312681-425c7b97ccd1?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 3,
    name: 'Court Runner Sneakers',
    category: 'Shoes',
    price: '$120',
    image: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 4,
    name: 'Structured Wool Overshirt',
    category: 'Outerwear',
    price: '$135',
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 5,
    name: 'Minimalist Leather Cap',
    category: 'Accessories',
    price: '$38',
    image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?q=80&w=800&auto=format&fit=crop',
  },
  {
    id: 6,
    name: 'Brushed Fleece Hoodie',
    category: 'New Arrivals',
    price: '$78',
    image: 'https://images.unsplash.com/photo-1556821840-3a63f95609a7?q=80&w=800&auto=format&fit=crop',
  },
];

export default function StoreLayout() {
  const [selectedCategory, setSelectedCategory] = useState('All Collections');

  const categories = [
    { name: 'All Collections', count: 48 },
    { name: 'Shirts', count: 24 },
    { name: 'Pants', count: 18 },
    { name: 'Shoes', count: 12 },
    { name: 'Accessories', count: 16 },
    { name: 'Outerwear', count: 10 },
    { name: 'New Arrivals', count: 8 },
    { name: 'Best Sellers', count: 12 },
  ];

  const filteredProducts =
    selectedCategory === 'All Collections' || selectedCategory === 'Best Sellers'
      ? SAMPLE_PRODUCTS
      : SAMPLE_PRODUCTS.filter((item) => item.category === selectedCategory);

  return (
    <section id="shop" className="bg-neutral-50 py-8 md:py-12 scroll-mt-16 md:scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6 lg:gap-8">
          
          {/* ================= LEFT SIDEBAR (Desktop) / HORIZONTAL PILLS (Mobile) ================= */}
          <aside className="lg:col-span-1 space-y-6 lg:space-y-8">
            
            {/* Categories Menu */}
            <div className="bg-white p-4 sm:p-6 rounded-2xl border border-neutral-200/80 shadow-sm">
              <div className="flex items-center justify-between pb-3 mb-3 lg:pb-4 lg:mb-4 border-b border-neutral-100">
                <h3 className="font-bold text-neutral-900 uppercase text-xs tracking-wider flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-neutral-500" />
                  Categories
                </h3>
              </div>

              {/* Mobile & Tablet: Horizontal Scroll Pills | Desktop (lg+): Vertical List */}
              <ul className="flex lg:flex-col gap-2 lg:gap-1.5 overflow-x-auto pb-1 lg:pb-0">
                {categories.map((cat) => (
                  <li key={cat.name} className="shrink-0 lg:shrink">
                    <button
                      onClick={() => setSelectedCategory(cat.name)}
                      className={`w-full flex items-center justify-between gap-2 px-3.5 py-2 rounded-full lg:rounded-lg text-xs sm:text-sm font-medium transition-all whitespace-nowrap ${
                        selectedCategory === cat.name
                          ? 'bg-neutral-900 text-white shadow-sm'
                          : 'bg-neutral-100 lg:bg-transparent text-neutral-600 hover:bg-neutral-200/70 lg:hover:bg-neutral-100 hover:text-neutral-900'
                      }`}
                    >
                      <span>{cat.name}</span>
                      <span className={`text-xs ${selectedCategory === cat.name ? 'text-neutral-300' : 'text-neutral-400'}`}>
                        ({cat.count})
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>

            {/* Promo Card (Sirf Desktop Sidebar par dikhega taake mobile par products foran nazar aayein) */}
            <div className="hidden lg:flex relative overflow-hidden rounded-2xl bg-neutral-900 text-white p-6 min-h-[320px] flex-col justify-end shadow-md">
              <img
                src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?q=80&w=800&auto=format&fit=crop"
                alt="Timeless Style Promo"
                className="absolute inset-0 w-full h-full object-cover opacity-50"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-neutral-950 via-neutral-950/40 to-transparent"></div>

              <div className="relative z-10 space-y-3">
                <span className="text-[10px] uppercase font-bold tracking-widest text-neutral-300 bg-white/20 px-2.5 py-1 rounded-full backdrop-blur-md inline-block">
                  Featured Look
                </span>
                <h4 className="text-xl font-bold leading-snug">
                  Timeless Style,<br />Modern Living.
                </h4>
                <p className="text-xs text-neutral-300">
                  Elevate your everyday outfit with modern luxury pieces.
                </p>
                <a
                  href="#collections"
                  className="inline-flex items-center gap-2 text-xs font-semibold text-white hover:text-neutral-300 transition-colors pt-2"
                >
                  Explore Now <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>

          </aside>

          {/* ================= RIGHT MAIN AREA ================= */}
          <main className="lg:col-span-3">
            <div className="bg-white p-4 sm:p-6 md:p-8 rounded-2xl border border-neutral-200/80 shadow-sm">
              <div className="flex items-center justify-between pb-4 sm:pb-6 mb-4 sm:mb-6 border-b border-neutral-100">
                <div>
                  <p className="text-[11px] sm:text-xs uppercase tracking-wider text-neutral-400 font-semibold">
                    Storefront
                  </p>
                  <h2 className="text-lg sm:text-xl font-bold text-neutral-900 mt-0.5">
                    {selectedCategory}
                  </h2>
                </div>
                <span className="text-xs text-neutral-500">
                  {filteredProducts.length} items
                </span>
              </div>

              {filteredProducts.length > 0 ? (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4 sm:gap-6">
                  {filteredProducts.map((product) => (
                    <div
                      key={product.id}
                      className="group rounded-xl border border-neutral-200/80 overflow-hidden bg-neutral-50/40 hover:shadow-md transition"
                    >
                      <div className="aspect-[4/5] overflow-hidden bg-neutral-100">
                        <img
                          src={product.image}
                          alt={product.name}
                          className="w-full h-full object-cover group-hover:scale-105 transition duration-300"
                        />
                      </div>
                      <div className="p-3.5 sm:p-4 flex items-center justify-between gap-3 bg-white">
                        <div className="min-w-0">
                          <p className="text-[11px] uppercase tracking-wider text-neutral-400">
                            {product.category}
                          </p>
                          <h3 className="text-sm font-semibold text-neutral-900 mt-0.5 truncate">
                            {product.name}
                          </h3>
                          <p className="text-sm font-bold text-neutral-800 mt-1">
                            {product.price}
                          </p>
                        </div>
                        <button
                          type="button"
                          aria-label={`Add ${product.name} to bag`}
                          className="p-2.5 rounded-xl bg-neutral-900 text-white hover:bg-neutral-800 transition shrink-0"
                        >
                          <ShoppingBag className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 sm:py-16 text-center text-sm text-neutral-500">
                  No items found in {selectedCategory}.
                </div>
              )}
            </div>
          </main>

        </div>
      </div>
    </section>
  );
}