import React from 'react';
import { Photo, Category } from '../types';
import { MOCKUP_PHOTOS, ALL_PHOTOS_LIST, DOCUMENTARY_VIDEOS, deduplicatePhotos } from '../data/photos';
import { DriveImage } from './DriveImage';

interface GalleryProps {
  activeCategory: Category;
  onOpenLightbox: (photo: Photo) => void;
  drivePhotos: Photo[];
  isDriveLoading: boolean;
  user: any;
  onConnectDrive: () => void;
  onRefreshDrive: () => void;
}

export const Gallery: React.FC<GalleryProps> = ({
  activeCategory,
  onOpenLightbox,
  drivePhotos,
  isDriveLoading,
}) => {
  const isToda = activeCategory === 'toda';
  const isDocumentary = activeCategory === 'documentary';
  const isFiltered = activeCategory !== 'all';

  let rawPhotos: Photo[] = [];
  if (isToda) {
    rawPhotos = drivePhotos.length > 0 ? drivePhotos : ALL_PHOTOS_LIST.filter((p) => p.category === 'toda');
  } else if (isFiltered) {
    rawPhotos = ALL_PHOTOS_LIST.filter((p) => p.category === activeCategory);
  }

  // Ensure photos are never repeated in each section
  const currentPhotos: Photo[] = deduplicatePhotos(rawPhotos);

  return (
    <section id="work-grid" className="w-full max-w-4xl mx-auto px-4 sm:px-8 pb-16">
      {isFiltered ? (
        <div className="space-y-6">
          {/* Documentary Videos */}
          {isDocumentary && DOCUMENTARY_VIDEOS.length > 0 && (
            <div id="documentary-video-list" className="space-y-8">
              {DOCUMENTARY_VIDEOS.map((video) => (
                <article key={video.id} className="space-y-4">
                  <div className="w-full aspect-video overflow-hidden rounded-sm bg-black shadow-sm">
                    <iframe
                      src={`https://www.youtube.com/embed/${video.youtubeId}?rel=0`}
                      title={video.title}
                      className="w-full h-full border-0"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                      referrerPolicy="strict-origin-when-cross-origin"
                      allowFullScreen
                    />
                  </div>
                  {video.description && video.description.length > 0 && (
                    <div className="space-y-3 pt-1 px-0.5 text-left">
                      <h3 className="text-base sm:text-lg font-bold font-display text-black tracking-tight">
                        {video.title}
                      </h3>
                      <div className="space-y-3 text-xs sm:text-sm text-neutral-600 font-sans leading-relaxed">
                        {video.description.map((paragraph, pIdx) => (
                          <p key={pIdx}>
                            {paragraph.split(/(\*[^*]+\*)/g).map((part, i) =>
                              part.startsWith('*') && part.endsWith('*') ? (
                                <em key={i} className="italic text-black font-medium">
                                  {part.slice(1, -1)}
                                </em>
                              ) : (
                                <React.Fragment key={i}>{part}</React.Fragment>
                              )
                            )}
                          </p>
                        ))}
                      </div>
                    </div>
                  )}
                </article>
              ))}
            </div>
          )}

          {/* Loading Skeleton */}
          {isDriveLoading && currentPhotos.length === 0 && !isDocumentary ? (
            <div className="columns-1 sm:columns-2 gap-3 sm:gap-4 space-y-3 sm:space-y-4 animate-pulse">
              {[1, 2, 3, 4].map((i) => (
                <div
                  key={i}
                  className={`bg-neutral-200 dark:bg-neutral-800 ${
                    i % 2 === 0 ? 'h-64' : 'h-80'
                  }`}
                />
              ))}
            </div>
          ) : currentPhotos.length > 0 ? (
            /* Pure Masonry Grid: 100% Photos only, completely uncropped, zero metadata text */
            <div className="columns-1 sm:columns-2 gap-3 sm:gap-4 [column-fill:_balance]">
              {currentPhotos.map((photo) => (
                <div
                  key={photo.id}
                  onClick={() => onOpenLightbox(photo)}
                  className="break-inside-avoid mb-3 sm:mb-4 group overflow-hidden bg-neutral-200 dark:bg-neutral-800 cursor-pointer shadow-xs transition-all duration-300 hover:opacity-95"
                >
                  <DriveImage
                    src={photo.thumbnailUrl || photo.url}
                    alt={photo.title || 'Photograph'}
                    loading="lazy"
                    className="w-full h-auto block object-contain transition-transform duration-500 ease-out group-hover:scale-[1.01]"
                  />
                </div>
              ))}
            </div>
          ) : null}
        </div>
      ) : (
        /* Exact 3-column reference mockup for the curated editorial view */
        <div
          id="exact-three-column-grid"
          className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-12 gap-2.5 sm:gap-3 lg:gap-3.5"
        >
          {/* Column 1: Left tall vertical */}
          <div className="sm:col-span-2 md:col-span-4 flex flex-col">
            <div
              onClick={() => onOpenLightbox(MOCKUP_PHOTOS.col1_tall)}
              className="group relative w-full aspect-[4/5] sm:aspect-[3/4] md:aspect-auto md:h-full md:min-h-[560px] overflow-hidden bg-neutral-200 dark:bg-neutral-800 cursor-pointer rounded-xs"
            >
              <DriveImage
                src={MOCKUP_PHOTOS.col1_tall.thumbnailUrl}
                alt={MOCKUP_PHOTOS.col1_tall.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>

          {/* Column 2: Middle column with top tall + bottom subtle landscape */}
          <div className="sm:col-span-1 md:col-span-4 flex flex-col gap-2.5 sm:gap-3 lg:gap-3.5">
            {/* Top tall mountain */}
            <div
              onClick={() => onOpenLightbox(MOCKUP_PHOTOS.col2_top)}
              className="group relative w-full aspect-[4/5] sm:aspect-auto sm:h-[260px] md:h-[350px] overflow-hidden bg-neutral-200 dark:bg-neutral-800 cursor-pointer rounded-xs"
            >
              <DriveImage
                src={MOCKUP_PHOTOS.col2_top.thumbnailUrl}
                alt={MOCKUP_PHOTOS.col2_top.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Bottom landscape */}
            <div
              onClick={() => onOpenLightbox(MOCKUP_PHOTOS.col2_bottom)}
              className="group relative w-full aspect-[16/10] sm:aspect-auto sm:h-[150px] md:h-[196px] overflow-hidden bg-neutral-200 dark:bg-neutral-800 cursor-pointer rounded-xs"
            >
              <DriveImage
                src={MOCKUP_PHOTOS.col2_bottom.thumbnailUrl}
                alt={MOCKUP_PHOTOS.col2_bottom.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>

          {/* Column 3: Right column with 3 stacked horizontal landscape images */}
          <div className="sm:col-span-1 md:col-span-4 flex flex-col gap-2.5 sm:gap-3 lg:gap-3.5">
            {/* Top landscape plateau */}
            <div
              onClick={() => onOpenLightbox(MOCKUP_PHOTOS.col3_top)}
              className="group relative w-full aspect-[16/10] sm:aspect-auto sm:h-[130px] md:h-[178px] overflow-hidden bg-neutral-200 dark:bg-neutral-800 cursor-pointer rounded-xs"
            >
              <DriveImage
                src={MOCKUP_PHOTOS.col3_top.thumbnailUrl}
                alt={MOCKUP_PHOTOS.col3_top.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Middle landscape boulders */}
            <div
              onClick={() => onOpenLightbox(MOCKUP_PHOTOS.col3_mid)}
              className="group relative w-full aspect-[16/10] sm:aspect-auto sm:h-[130px] md:h-[178px] overflow-hidden bg-neutral-200 dark:bg-neutral-800 cursor-pointer rounded-xs"
            >
              <DriveImage
                src={MOCKUP_PHOTOS.col3_mid.thumbnailUrl}
                alt={MOCKUP_PHOTOS.col3_mid.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>

            {/* Bottom landscape peak in clouds */}
            <div
              onClick={() => onOpenLightbox(MOCKUP_PHOTOS.col3_bottom)}
              className="group relative w-full aspect-[16/10] sm:aspect-auto sm:h-[130px] md:h-[178px] overflow-hidden bg-neutral-200 dark:bg-neutral-800 cursor-pointer rounded-xs"
            >
              <DriveImage
                src={MOCKUP_PHOTOS.col3_bottom.thumbnailUrl}
                alt={MOCKUP_PHOTOS.col3_bottom.title}
                className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
