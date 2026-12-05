import React, { useEffect, useState, useRef } from 'react';
import { Photo } from '../types';
import { X, ChevronLeft, ChevronRight, ZoomIn, ZoomOut } from 'lucide-react';
import { DriveImage } from './DriveImage';

interface LightboxModalProps {
  photo: Photo | null;
  allPhotos: Photo[];
  onClose: () => void;
  onSelectPhoto: (photo: Photo) => void;
  onInquirePrint?: (photoTitle: string) => void;
}

export const LightboxModal: React.FC<LightboxModalProps> = ({
  photo,
  allPhotos,
  onClose,
  onSelectPhoto,
}) => {
  const [isZoomed, setIsZoomed] = useState(false);
  const touchStartX = useRef<number | null>(null);
  const touchStartY = useRef<number | null>(null);
  const touchEndX = useRef<number | null>(null);
  const touchEndY = useRef<number | null>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!photo) return;
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') handlePrev();
      if (e.key === 'ArrowRight') handleNext();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [photo, allPhotos]);

  if (!photo) return null;

  const currentIndex = allPhotos.findIndex((p) => p.id === photo.id);
  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + allPhotos.length) % allPhotos.length;
    onSelectPhoto(allPhotos[prevIndex]);
    setIsZoomed(false);
  };
  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % allPhotos.length;
    onSelectPhoto(allPhotos[nextIndex]);
    setIsZoomed(false);
  };

  // Touch swipe gesture handlers
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.targetTouches[0].clientX;
    touchStartY.current = e.targetTouches[0].clientY;
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    touchEndX.current = e.targetTouches[0].clientX;
    touchEndY.current = e.targetTouches[0].clientY;
  };

  const handleTouchEnd = () => {
    if (!touchStartX.current || !touchEndX.current || !touchStartY.current || !touchEndY.current) return;
    const diffX = touchStartX.current - touchEndX.current;
    const diffY = touchStartY.current - touchEndY.current;
    const minSwipeDistance = 45;

    // Check if horizontal swipe is dominant
    if (Math.abs(diffX) > Math.abs(diffY)) {
      if (Math.abs(diffX) > minSwipeDistance) {
        if (diffX > 0) {
          // Swiped Left -> Next
          handleNext();
        } else {
          // Swiped Right -> Prev
          handlePrev();
        }
      }
    } else if (diffY < -minSwipeDistance * 1.5 && !isZoomed) {
      // Swiped Down -> Dismiss
      onClose();
    }

    touchStartX.current = null;
    touchStartY.current = null;
    touchEndX.current = null;
    touchEndY.current = null;
  };

  return (
    <div
      id="lightbox-overlay"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 bg-neutral-950/98 backdrop-blur-xl flex flex-col justify-between text-neutral-100 animate-in fade-in duration-200 select-none"
    >
      {/* Top clean controls bar */}
      <div className="pt-[max(1rem,env(safe-area-inset-top))] px-4 sm:px-6 pb-3 sm:pb-4 flex items-center justify-between border-b border-white/5">
        <span className="text-[11px] font-mono tracking-widest text-neutral-400">
          {currentIndex >= 0 ? `${currentIndex + 1} / ${allPhotos.length}` : ''}
        </span>

        <div className="flex items-center gap-2 sm:gap-3">
          <button
            onClick={() => setIsZoomed(!isZoomed)}
            id="lightbox-zoom-btn"
            title={isZoomed ? 'Zoom Out' : 'Zoom In'}
            aria-label={isZoomed ? 'Zoom Out' : 'Zoom In'}
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 transition-all text-neutral-300 hover:text-white flex items-center justify-center cursor-pointer"
          >
            {isZoomed ? <ZoomOut className="w-4 h-4" /> : <ZoomIn className="w-4 h-4" />}
          </button>

          <button
            onClick={onClose}
            id="lightbox-close-btn"
            title="Close viewer"
            aria-label="Close viewer"
            className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 transition-all text-neutral-300 hover:text-white flex items-center justify-center cursor-pointer ml-1"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Main Full-Size Image Stage */}
      <div className="relative flex-1 flex items-center justify-center p-2 sm:p-4 md:p-6 overflow-hidden">
        {/* Prev button */}
        <button
          onClick={handlePrev}
          id="lightbox-prev-btn"
          className="absolute left-2 sm:left-4 md:left-6 z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-white/20 active:scale-95 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
          aria-label="Previous image"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        {/* Next button */}
        <button
          onClick={handleNext}
          id="lightbox-next-btn"
          className="absolute right-2 sm:right-4 md:right-6 z-10 w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-black/60 hover:bg-white/20 active:scale-95 backdrop-blur-md text-white flex items-center justify-center transition-all cursor-pointer shadow-lg"
          aria-label="Next image"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* The Image (Uncropped, pure full frame) */}
        <div
          className={`max-h-full max-w-full flex items-center justify-center transition-all duration-300 ${
            isZoomed ? 'scale-125 cursor-zoom-out' : 'scale-100 cursor-zoom-in'
          }`}
          onClick={() => setIsZoomed(!isZoomed)}
        >
          <DriveImage
            src={photo.url}
            alt={photo.title || 'Photograph'}
            loading="eager"
            className="max-h-[80vh] sm:max-h-[85vh] max-w-full object-contain shadow-2xl rounded-xs"
          />
        </div>
      </div>

      {/* Bottom hint for touch devices */}
      <div className="pb-[max(0.75rem,env(safe-area-inset-bottom))] text-center">
        <span className="text-[10px] font-mono text-neutral-500 hidden sm:inline">
          Use ← and → arrows to navigate, Esc to close
        </span>
      </div>
    </div>
  );
};
