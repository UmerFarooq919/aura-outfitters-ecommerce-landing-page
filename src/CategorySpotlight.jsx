import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function CategorySpotlight() {
  return (
    <section id="collections" className="bg-neutral-50 py-8 md:py-12 scroll-mt-16 md:scroll-mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Header */}
        <div className="text-center max-w-xl mx-auto mb-8 md:mb-10">
          <span className="text-[11px] sm:text-xs font-bold uppercase tracking-widest text-neutral-400 bg-neutral-200/60 px-3 py-1 rounded-full">
            Curated Spaces
          </span>
          <h2 className="text-xl sm:text-2xl md:text-3xl font-bold text-neutral-900 mt-3">
            Category Spotlights
          </h2>
          <p className="text-xs md:text-sm text-neutral-500 mt-2">
            Explore our signature lines crafted with precision and designed for the modern wardrobe.
          </p>
        </div>

        {/* Two-Column Spotlight Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-8">
          
          {/* Spotlight Banner 1: Outerwear */}
          <div className="relative overflow-hidden rounded-2xl min-h-[280px] sm:min-h-[340px] md:min-h-[400px] flex items-end p-6 sm:p-8 md:p-10 group shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=1000&auto=format&fit=crop" 
              alt="Tailored Outerwear" 
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/30 to-transparent"></div>
            <div className="relative z-10 text-white space-y-2.5 sm:space-y-3">
              <span className="text-[10px] uppercase font-bold tracking-widest bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                Winter Edit
              </span>
              <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                Tailored Outerwear & Layers
              </h3>
              <p className="text-xs text-neutral-300 max-w-sm">
                Structured coats and heavy jackets built to defy the elements in absolute style.
              </p>
              <a 
                href="#shop" 
                className="inline-flex items-center gap-2 text-xs font-semibold pt-1.5 text-white hover:text-neutral-300 transition-colors"
              >
                Shop Outerwear <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Spotlight Banner 2: Footwear & Accessories */}
          <div className="relative overflow-hidden rounded-2xl min-h-[280px] sm:min-h-[340px] md:min-h-[400px] flex items-end p-6 sm:p-8 md:p-10 group shadow-sm">
            <img 
              src="https://images.unsplash.com/photo-1491553895911-0055eca6402d?q=80&w=1000&auto=format&fit=crop" 
              alt="Minimalist Footwear" 
              className="absolute inset-0 w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-neutral-950/85 via-neutral-950/30 to-transparent"></div>
            <div className="relative z-10 text-white space-y-2.5 sm:space-y-3">
              <span className="text-[10px] uppercase font-bold tracking-widest bg-white/20 backdrop-blur-md px-3 py-1 rounded-full">
                Footwear & Acc.
              </span>
              <h3 className="text-xl sm:text-2xl font-bold leading-snug">
                Minimalist Footwear & Details
              </h3>
              <p className="text-xs text-neutral-300 max-w-sm">
                Complete your everyday silhouette with premium leather sneakers and subtle accessories.
              </p>
              <a 
                href="#shop" 
                className="inline-flex items-center gap-2 text-xs font-semibold pt-1.5 text-white hover:text-neutral-300 transition-colors"
              >
                Explore Footwear <ArrowRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}