import React, { useState } from 'react';
import { ShoppingBag, Search, User, X } from 'lucide-react';

export default function Navbar({ cartCount = 2, searchQuery = '', onSearchChange }) {
  const [activeLabel, setActiveLabel] = useState('Home');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [localSearch, setLocalSearch] = useState(searchQuery);

  const navLinks = [
    { label: 'Home', href: '#home' },
    { label: 'Shop', href: '#shop' },
    { label: 'Collections', href: '#collections' },
    { label: 'About', href: '#footer' },
    { label: 'Journal', href: '#footer' },
  ];

  const handleInputChange = (e) => {
    const val = e.target.value;
    setLocalSearch(val);
    if (onSearchChange) onSearchChange(val);
  };

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    const shopSection = document.getElementById('shop');
    if (shopSection) {
      shopSection.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleCloseSearch = () => {
    setIsSearchOpen(false);
    setLocalSearch('');
    if (onSearchChange) onSearchChange('');
  };

  return (
    <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-md border-b border-neutral-200/80 transition-all">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand Logo */}
        <a
          href="#home"
          onClick={(e) => {
            e.preventDefault();
            setActiveLabel('Home');
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="text-2xl font-black tracking-widest uppercase text-neutral-900 hover:opacity-80 transition"
        >
          AURA<span className="text-neutral-400 font-light ml-1">OUTFITTERS</span>
        </a>

        {/* Center Navigation Links */}
        <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
          {navLinks.map((link) => {
            const isActive = activeLabel === link.label;
            return (
              <a
                key={link.label}
                href={link.href}
                onClick={(e) => {
                  setActiveLabel(link.label);
                  if (link.href === '#home') {
                    e.preventDefault();
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }
                }}
                className={
                  isActive
                    ? 'text-neutral-900 font-semibold border-b-2 border-neutral-900 pb-1 transition'
                    : 'hover:text-neutral-900 transition'
                }
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        {/* Right Icons / Actions */}
        <div className="flex items-center gap-4">
          <button
            type="button"
            onClick={() => setIsSearchOpen((prev) => !prev)}
            className={`p-2 rounded-full transition ${
              isSearchOpen
                ? 'bg-neutral-900 text-white'
                : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100'
            }`}
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          
          <button className="p-2 text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 rounded-full transition" aria-label="Account">
            <User className="w-5 h-5" />
          </button>

          <button className="relative p-2 text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 rounded-full transition" aria-label="Cart">
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-neutral-900 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </div>

      {/* Expandable Search Bar */}
      {isSearchOpen && (
        <div className="border-t border-neutral-200/80 bg-white/95 backdrop-blur-md">
          <form
            onSubmit={handleSearchSubmit}
            className="max-w-3xl mx-auto px-6 py-3 flex items-center gap-3"
          >
            <Search className="w-4 h-4 text-neutral-400 shrink-0" />
            <input
              type="text"
              value={localSearch}
              onChange={handleInputChange}
              placeholder="Search shirts, pants, shoes, outerwear..."
              autoFocus
              className="w-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
            />
            {localSearch && (
              <button
                type="button"
                onClick={() => {
                  setLocalSearch('');
                  if (onSearchChange) onSearchChange('');
                }}
                className="text-xs text-neutral-400 hover:text-neutral-700 transition"
              >
                Clear
              </button>
            )}
            <button
              type="button"
              onClick={handleCloseSearch}
              className="p-1.5 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-100 rounded-full transition"
              aria-label="Close Search"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </header>
  );
}