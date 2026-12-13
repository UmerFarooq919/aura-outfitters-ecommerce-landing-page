import React from 'react';
import { ArrowRight } from 'lucide-react';

export default function HeroBanner() {
  return (
    <section id="home" className="scroll-mt-16 md:scroll-mt-20 relative bg-neutral-100 py-6 sm:py-10 md:py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        <div className="relative overflow-hidden rounded-2xl bg-neutral-200 min-h-[360px] sm:min-h-[420px] md:min-h-[480px] flex items-center p-6 sm:p-10 md:p-16">
          
          {/* Background Image */}
          <div className="absolute inset-0 z-0">
            <img 
              src="https://images.unsplash.com/photo-1489987707025-afc232f7ea0f?q=80&w=1600&auto=format&fit=crop" 
              alt="Aura Outfitters Premium Collection" 
              className="w-full h-full object-cover object-center opacity-90"
            />
            {/* Soft Gradient Overlay (Mobile par thora dark taake white text saaf parha jaye) */}
            <div className="absolute inset-0 bg-gradient-to-r from-neutral-950/80 via-neutral-900/55 to-neutral-900/20"></div>
          </div>

          {/* Hero Content */}
          <div className="relative z-10 max-w-xl text-white">
            <span className="inline-block text-[10px] sm:text-xs font-bold uppercase tracking-widest text-neutral-300 mb-3 bg-white/10 backdrop-blur-md px-3 py-1 rounded-full border border-white/20">
              Men's & Urban Collection
            </span>

            <h1 className="text-2xl sm:text-4xl md:text-5xl font-extrabold tracking-tight leading-tight mb-3 sm:mb-4">
              Premium Essentials <br className="hidden sm:block" />for Modern Style.
            </h1>

            <p className="text-neutral-200 text-xs sm:text-sm md:text-base leading-relaxed mb-6 sm:mb-8 max-w-md">
              Discover timeless streetwear, tailored pants, custom caps, and shoes designed for comfort and everyday versatility.
            </p>

            <div className="flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="#shop"
                className="inline-flex items-center gap-2 bg-white text-neutral-900 font-semibold px-5 py-3 sm:px-6 sm:py-3.5 rounded-lg text-xs sm:text-sm hover:bg-neutral-200 transition-all shadow-md"
              >
                Shop Collection
                <ArrowRight className="w-4 h-4" />
              </a>

              <a
                href="#shop"
                className="inline-flex items-center gap-2 bg-black/40 hover:bg-black/60 text-white font-medium px-5 py-3 sm:px-6 sm:py-3.5 rounded-lg text-xs sm:text-sm backdrop-blur-sm border border-white/20 transition-all"
              >
                New Arrivals
              </a>
            </div>
          </div>

          {/* Slider Controls Indicator */}
          <div className="absolute bottom-6 right-8 hidden sm:flex items-center gap-2 z-10">
            <span className="w-8 h-1 bg-white rounded-full"></span>
            <span className="w-2 h-1 bg-white/40 rounded-full"></span>
            <span className="w-2 h-1 bg-white/40 rounded-full"></span>
          </div>

        </div>
      </div>
    </section>
  );
}