import React from 'react';
import { PHOTOGRAPHER_PROFILE } from '../data/photos';
import { Category } from '../types';

interface HeroProps {
  activeCategory: Category;
  onSelectCategory: (category: Category) => void;
  onSeeWorkClick?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  activeCategory,
  onSelectCategory,
}) => {
  const categories: { id: Category; label: string }[] = [
    { id: 'architecture', label: 'Architecture' },
    { id: 'children', label: 'Children' },
    { id: 'culture-tradition', label: 'Culture and Tradition' },
    { id: 'documentary', label: 'Documentary' },
    { id: 'landscape', label: 'Landscape' },
    { id: 'mariyamman-festival', label: 'Festival' },
    { id: 'people', label: 'People' },
    { id: 'toda', label: 'Toda Community' },
  ];

  return (
    <section className="pt-8 sm:pt-12 md:pt-16 pb-8 sm:pb-12 md:pb-14 flex flex-col items-center justify-center text-center px-4 sm:px-6 max-w-3xl mx-auto select-none">
      {/* Circular Avatar */}
      <div className="mb-5 sm:mb-6 group">
        <div className="w-28 h-28 sm:w-36 sm:h-36 md:w-40 md:h-40 rounded-full overflow-hidden bg-neutral-200 dark:bg-neutral-800 shadow-[0_8px_30px_rgba(0,0,0,0.06)] dark:shadow-[0_8px_30px_rgba(0,0,0,0.3)] ring-4 ring-white/60 dark:ring-neutral-800/60 transition-transform duration-300">
          <img
            src={PHOTOGRAPHER_PROFILE.avatarUrl}
            alt={PHOTOGRAPHER_PROFILE.name}
            referrerPolicy="no-referrer"
            onError={(e) => {
              const target = e.currentTarget;
              if (!target.dataset.triedFallback1) {
                target.dataset.triedFallback1 = 'true';
                target.src = 'https://drive.google.com/thumbnail?id=1bkUITl0EvJ_Sm35LgGuM-crrT2vJzdka&sz=w800';
              } else if (!target.dataset.triedFallback2) {
                target.dataset.triedFallback2 = 'true';
                target.src = 'https://lh3.googleusercontent.com/u/0/d/1bkUITl0EvJ_Sm35LgGuM-crrT2vJzdka=w800';
              }
            }}
            className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
          />
        </div>
      </div>

      {/* Headline */}
      <div className="space-y-1 sm:space-y-1.5 mb-5 sm:mb-6">
        <h1
          id="hero-heading"
          className="text-2xl sm:text-3xl md:text-4xl font-extrabold tracking-tight text-black font-display"
        >
          Hi, I'm {PHOTOGRAPHER_PROFILE.name}
        </h1>
        <p
          id="hero-subheading"
          className="text-xs sm:text-sm font-medium text-neutral-500 tracking-wide font-sans max-w-md mx-auto"
        >
          {PHOTOGRAPHER_PROFILE.role}
        </p>
      </div>

      {/* Photographer Introduction */}
      <div
        id="hero-introduction"
        className="max-w-2xl mx-auto mb-7 sm:mb-8 px-1 sm:px-2 text-left space-y-3 text-xs sm:text-[13.5px] leading-relaxed text-neutral-600 font-sans select-text"
      >
        <p>
          I am Sushmita Dutta, an Indigenous filmmaker and photographer based in Jamshedpur, Jharkhand. I hold a Diploma in Professional Photography from Light and Life Academy, Ooty (2024), and have over eight years of experience working with rural and Indigenous communities across Jharkhand, Bihar, Madhya Pradesh, and Odisha. My practice is rooted in field research, oral histories, and consent-sensitive visual storytelling, developed through my work with women’s collectives, SHGs, village organisations, and civil society groups during my nearly nine-year tenure at PRADAN (2014–2023) and as co-founder of Shodhvahini Media Collective since 2023.
        </p>
        <p>
          My documentary work centres on Indigenous memory and identity.{' '}
          <em className="italic text-black font-medium">Godna: Pierced into the Identity</em> (2024) received 2nd Best Documentary at the Jharkhand International Film Festival 2025 and 3rd Best Indigenous Film at the Vindhya International Film Festival, with official selections at the Dharti Aaba Tribal Film Festival, Baripada National Indigenous Film Festival, and Tata Samudaay National Film Festival. Its participatory evolved version,{' '}
          <em className="italic text-black font-medium">Chinhari: The Ink of Identity</em> (2026), co-directed with Atul Jiwan Purty, won Best Film in the Community Filmmakers category at the Tata Samvaad / Samudaay Ke Saath National Film Festival 2026 and was officially selected for F5IFF 2026 (Kolkata) and Aranyak 2026 – Jharkhand Forest Film Festival.
        </p>
        <p>
          I work in English, Hindi, Bengali, and Santhali, and use DaVinci Resolve, Premiere Pro, Lightroom, and the Adobe Creative Suite to translate lived experiences into visual narratives.
        </p>
      </div>

      {/* Editorial Portfolio Prompt */}
      <div
        id="hero-portfolio-prompt"
        className="flex items-center justify-center gap-3 sm:gap-4 mb-4 sm:mb-5 px-2"
      >
        <span className="hidden sm:block h-px w-8 bg-black/20" aria-hidden="true" />
        <p className="font-serif italic text-xl sm:text-2xl text-black tracking-wide leading-snug">
          Explore my portfolio to see my work
        </p>
        <span className="hidden sm:block h-px w-8 bg-black/20" aria-hidden="true" />
      </div>

      {/* Category Filter row */}
      <div
        id="hero-category-nav"
        className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3.5 mb-6 sm:mb-8 px-2 max-w-3xl"
      >
        {categories.map((cat, index) => {
          const isActive = activeCategory === cat.id;
          
          // Pastel color palette matching the uploaded screenshot
          const colorStyles = [
            'bg-[#8ca9ff] hover:bg-[#7c9cf9]', // Periwinkle blue (Dropdown style)
            'bg-[#fde3fd] hover:bg-[#fad3fa]', // Soft pastel lilac (Food style)
            'bg-[#fed7d0] hover:bg-[#fdc5bc]', // Soft pastel peach (Mobile style)
            'bg-[#d6f5e3] hover:bg-[#c3f0d4]', // Soft pastel mint
            'bg-[#8ca9ff] hover:bg-[#7c9cf9]', // Periwinkle blue
            'bg-[#fed7d0] hover:bg-[#fdc5bc]', // Soft pastel peach
            'bg-[#fde3fd] hover:bg-[#fad3fa]', // Soft pastel lilac
            'bg-[#d6f5e3] hover:bg-[#c3f0d4]', // Soft pastel mint
          ];

          const bgClass = colorStyles[index % colorStyles.length];

          return (
            <button
              key={cat.id}
              onClick={() => onSelectCategory(isActive ? 'all' : cat.id)}
              id={`filter-nav-${cat.id}`}
              className={`px-4 sm:px-5 py-2 sm:py-2.5 rounded-2xl text-xs sm:text-sm font-semibold text-black transition-all duration-200 cursor-pointer active:scale-95 touch-manipulation select-none ${bgClass} ${
                isActive
                  ? 'ring-2 ring-black ring-offset-2 ring-offset-white scale-105 shadow-md'
                  : 'shadow-sm hover:shadow hover:scale-[1.03]'
              }`}
            >
              {cat.label}
            </button>
          );
        })}
      </div>
    </section>
  );
};
