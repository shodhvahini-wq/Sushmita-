import React, { useState, useEffect } from 'react';

interface DriveImageProps {
  src: string;
  alt: string;
  className?: string;
  referrerPolicy?: React.HTMLAttributeReferrerPolicy;
  loading?: 'lazy' | 'eager';
  onClick?: () => void;
}

// Extract Google Drive file ID from various link formats
export function extractDriveId(url: string): string | null {
  if (!url) return null;
  // Match /d/ID or id=ID
  const match1 = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
  if (match1 && match1[1]) return match1[1];

  const match2 = url.match(/[?&]id=([a-zA-Z0-9_-]+)/);
  if (match2 && match2[1]) return match2[1];

  const match3 = url.match(/googleusercontent\.com\/d\/([a-zA-Z0-9_-]+)/);
  if (match3 && match3[1]) return match3[1];

  return null;
}

// Build list of candidate CDN mirror URLs for a given source
export function getCandidateUrls(initialUrl: string): string[] {
  const urls: string[] = [initialUrl];
  const driveId = extractDriveId(initialUrl);

  if (driveId) {
    const candidates = [
      `https://lh3.googleusercontent.com/d/${driveId}=w1600`,
      `https://lh3.googleusercontent.com/d/${driveId}=w800`,
      `https://drive.google.com/thumbnail?id=${driveId}&sz=w1600`,
      `https://drive.google.com/thumbnail?id=${driveId}&sz=w800`,
      `https://drive.google.com/uc?export=view&id=${driveId}`,
      `https://lh3.googleusercontent.com/u/0/d/${driveId}`,
      `https://lh3.googleusercontent.com/d/${driveId}`,
    ];

    for (const c of candidates) {
      if (!urls.includes(c)) {
        urls.push(c);
      }
    }
  }

  return urls;
}

export const DriveImage: React.FC<DriveImageProps> = ({
  src,
  alt,
  className = '',
  referrerPolicy = 'no-referrer',
  loading = 'lazy',
  onClick,
}) => {
  const [candidates, setCandidates] = useState<string[]>(() => getCandidateUrls(src));
  const [candidateIndex, setCandidateIndex] = useState<number>(0);
  const [hasError, setHasError] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  useEffect(() => {
    const list = getCandidateUrls(src);
    setCandidates(list);
    setCandidateIndex(0);
    setHasError(false);
    setIsLoaded(false);
  }, [src]);

  const handleError = () => {
    if (candidateIndex + 1 < candidates.length) {
      setCandidateIndex((prev) => prev + 1);
    } else {
      setHasError(true);
    }
  };

  const currentSrc = candidates[candidateIndex] || src;
  const driveId = extractDriveId(src);

  if (hasError) {
    return (
      <div
        className={`w-full min-h-[220px] flex flex-col items-center justify-center p-4 bg-neutral-100 text-black text-center ${className}`}
        onClick={onClick}
      >
        <svg
          className="w-8 h-8 mb-2 opacity-50"
          fill="none"
          stroke="currentColor"
          viewBox="0 0 24 24"
        >
          <path
            strokeLinecap="round"
            strokeLinejoin="round"
            strokeWidth="1.5"
            d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z"
          />
        </svg>
        <span className="text-xs font-semibold uppercase tracking-wider text-black">{alt}</span>
        {driveId && (
          <a
            href={`https://drive.google.com/file/d/${driveId}/view`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={(e) => e.stopPropagation()}
            className="mt-2 text-[11px] underline text-black hover:opacity-80 font-medium"
          >
            Open in Google Drive
          </a>
        )}
      </div>
    );
  }

  return (
    <img
      src={currentSrc}
      alt={alt}
      loading={loading}
      referrerPolicy={referrerPolicy}
      onError={handleError}
      onLoad={() => setIsLoaded(true)}
      onClick={onClick}
      className={`${className} ${!isLoaded ? 'opacity-90' : 'opacity-100'} transition-opacity duration-300`}
    />
  );
};
