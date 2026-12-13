import React, { useState } from 'react';
import { ShoppingBag, Search, User, X, Menu } from 'lucide-react';

export default function Navbar({ cartCount = 2, searchQuery = '', onSearchChange }) {
  const [activeLabel, setActiveLabel] = useState('Home');
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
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

  const handleNavClick = (e, link) => {
    setActiveLabel(link.label);
    setIsMobileMenuOpen(false);
    if (link.href === '#home') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderNavLinks = (isMobile = false) =>
    navLinks.map((link) => {
      const isActive = activeLabel === link.label;
      return (
        <a
          key={link.label}
          href={link.href}
          onClick={(e) => handleNavClick(e, link)}
          className={
            isMobile
              ? `block py-2.5 px-3 rounded-lg text-sm font-medium transition ${
                  isActive
                    ? 'bg-neutral-900 text-white'
                    : 'text-neutral-700 hover:bg-neutral-100'
                }`
              : isActive
              ? 'text-neutral-900 font-semibold border-b-2 border-neutral-900 pb-1 transition whitespace-nowrap'
              : 'hover:text-neutral-900 transition whitespace-nowrap'
          }
        >
          {link.label}
        </a>
      );
    });

  return (
    <header className="sticky top-0 z-50 bg-white/90 backdrop-blur-md border-b border-neutral-200/80 transition-all">
      {/* Top Main Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 h-16 md:h-20 flex items-center justify-between gap-3 sm:gap-6">
        
        {/* Left: Mobile Hamburger + Brand Logo */}
        <div className="flex items-center gap-2 sm:gap-3 min-w-0">
          <button
            type="button"
            onClick={() => setIsMobileMenuOpen((prev) => !prev)}
            className="md:hidden p-2 -ml-2 text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 rounded-full transition"
            aria-label="Toggle Menu"
          >
            {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>

          <a
            href="#home"
            onClick={(e) => {
              e.preventDefault();
              setActiveLabel('Home');
              setIsMobileMenuOpen(false);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="text-lg sm:text-xl md:text-2xl font-black tracking-widest uppercase text-neutral-900 hover:opacity-80 transition truncate"
          >
            AURA<span className="text-neutral-400 font-light ml-1">OUTFITTERS</span>
          </a>
        </div>

        {/* Center Area (Desktop Only): Normal mein Nav Links, Search Open mein Search Bar */}
        {!isSearchOpen ? (
          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-neutral-600">
            {renderNavLinks(false)}
          </nav>
        ) : (
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex flex-1 max-w-xl mx-auto items-center gap-2.5 bg-neutral-100/90 border border-neutral-200 rounded-full px-4 py-2 transition-all"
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
              className="p-1 text-neutral-500 hover:text-neutral-900 hover:bg-neutral-200/70 rounded-full transition"
              aria-label="Close Search"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        )}

        {/* Right Icons / Actions */}
        <div className="flex items-center gap-1 sm:gap-3 shrink-0">
          <button
            type="button"
            onClick={() => (isSearchOpen ? handleCloseSearch() : setIsSearchOpen(true))}
            className={`p-2 rounded-full transition ${
              isSearchOpen
                ? 'bg-neutral-900 text-white'
                : 'text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100'
            }`}
            aria-label="Search"
          >
            <Search className="w-5 h-5" />
          </button>
          
          <button
            className="p-2 text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 rounded-full transition"
            aria-label="Account"
          >
            <User className="w-5 h-5" />
          </button>

          <button
            className="relative p-2 text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 rounded-full transition"
            aria-label="Cart"
          >
            <ShoppingBag className="w-5 h-5" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 bg-neutral-900 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center">
                {cartCount}
              </span>
            )}
          </button>
        </div>

      </div>

      {/* Mobile Search Bar (Choti screens par full-width neeche khulega) */}
      {isSearchOpen && (
        <div className="md:hidden border-t border-neutral-200/80 bg-white px-4 py-2.5">
          <form
            onSubmit={handleSearchSubmit}
            className="flex items-center gap-2 bg-neutral-100 border border-neutral-200 rounded-full px-3.5 py-2"
          >
            <Search className="w-4 h-4 text-neutral-400 shrink-0" />
            <input
              type="text"
              value={localSearch}
              onChange={handleInputChange}
              placeholder="Search products..."
              autoFocus
              className="w-full bg-transparent text-sm text-neutral-900 placeholder:text-neutral-400 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleCloseSearch}
              className="p-1 text-neutral-500 hover:text-neutral-900 rounded-full"
              aria-label="Close Search"
            >
              <X className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}

      {/* Desktop Bottom Nav Row (Sirf jab Search open ho) */}
      {isSearchOpen && (
        <div className="hidden md:block border-t border-neutral-200/80 bg-white/95 backdrop-blur-md">
          <nav className="max-w-7xl mx-auto px-6 py-3 flex items-center justify-center gap-8 text-sm font-medium text-neutral-600">
            {renderNavLinks(false)}
          </nav>
        </div>
      )}

      {/* Mobile Dropdown Menu Drawer */}
      {isMobileMenuOpen && (
        <nav className="md:hidden border-t border-neutral-200/80 bg-white px-4 py-3 space-y-1 shadow-lg">
          {renderNavLinks(true)}
        </nav>
      )}
    </header>
  );
}