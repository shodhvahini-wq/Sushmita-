import React, { useState, useEffect, useCallback } from 'react';
import { Category, Photo } from './types';
import { ALL_PHOTOS_LIST, deduplicatePhotos } from './data/photos';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Gallery } from './components/Gallery';
import { LightboxModal } from './components/LightboxModal';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { initAuth, googleSignIn, logout, getAccessToken } from './services/auth';
import { fetchDriveFolderPhotos, TODA_DRIVE_FOLDER_ID } from './services/drive';
import { User } from 'firebase/auth';

export default function App() {
  const [activeCategory, setActiveCategory] = useState<Category>('all');
  const [lightboxPhoto, setLightboxPhoto] = useState<Photo | null>(null);
  const [isDark, setIsDark] = useState<boolean>(false);

  // Google Auth & Drive States
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState<boolean>(false);
  const [drivePhotos, setDrivePhotos] = useState<Photo[]>([]);
  const [isDriveLoading, setIsDriveLoading] = useState<boolean>(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDark]);

  const loadDrivePhotos = useCallback(async (authToken?: string | null) => {
    setIsDriveLoading(true);
    try {
      const activeToken = authToken !== undefined ? authToken : await getAccessToken();
      const photos = await fetchDriveFolderPhotos(TODA_DRIVE_FOLDER_ID, activeToken);
      if (photos.length > 0) {
        setDrivePhotos(photos);
      }
    } catch (err) {
      console.warn('Drive fetch notice (will use fallback catalog if unauthenticated):', err);
    } finally {
      setIsDriveLoading(false);
    }
  }, []);

  // Initialize Auth state listener
  useEffect(() => {
    const unsubscribe = initAuth(
      (currentUser, accessToken) => {
        setUser(currentUser);
        setToken(accessToken);
        loadDrivePhotos(accessToken);
      },
      () => {
        setUser(null);
        setToken(null);
        // Attempt anonymous/public folder fetch
        loadDrivePhotos(null);
      }
    );

    // Initial folder fetch
    loadDrivePhotos(null);

    return () => {
      if (typeof unsubscribe === 'function') {
        unsubscribe();
      }
    };
  }, [loadDrivePhotos]);

  const handleGoogleLogin = async () => {
    setIsLoggingIn(true);
    try {
      const result = await googleSignIn();
      if (result) {
        setUser(result.user);
        setToken(result.accessToken);
        await loadDrivePhotos(result.accessToken);
      }
    } catch (error) {
      console.error('Google Sign in failed:', error);
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleGoogleLogout = async () => {
    await logout();
    setUser(null);
    setToken(null);
  };

  const scrollToWork = () => {
    const el = document.getElementById('work-grid');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleReturnHome = () => {
    setActiveCategory('all');
    setLightboxPhoto(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInquirePrint = (photoTitle: string) => {
    setLightboxPhoto(null);
    const contactEl = document.getElementById('contact');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  // Combine static and Drive photos for comprehensive lightbox navigation with zero repetition
  const combinedPhotosList: Photo[] = deduplicatePhotos([
    ...ALL_PHOTOS_LIST,
    ...drivePhotos,
  ]);

  return (
    <div
      className={`min-h-screen ${
        isDark ? 'bg-[#121212]' : 'bg-[#efefed]'
      } text-black transition-colors duration-300 font-sans flex flex-col items-center justify-start`}
    >
      {/* Centered App Container matching the pristine framing */}
      <div
        className={`w-full max-w-[860px] min-h-screen ${
          isDark ? 'bg-[#171717]' : 'bg-[#fcfcfb]'
        } text-black shadow-[0_0_50px_rgba(0,0,0,0.04)] dark:shadow-[0_0_50px_rgba(0,0,0,0.3)] transition-colors duration-300 flex flex-col`}
      >
        {/* Top Minimal Bar */}
        <Header
          isDark={isDark}
          onToggleTheme={() => setIsDark(!isDark)}
          onReturnHome={handleReturnHome}
          user={user}
          isLoggingIn={isLoggingIn}
          onLogin={handleGoogleLogin}
          onLogout={handleGoogleLogout}
          driveCount={drivePhotos.length}
        />

        {/* Hero Section with Avatar, Hi I'm Sushmita, Category Filters, and See My Work */}
        <main className="flex-1">
          <Hero
            activeCategory={activeCategory}
            onSelectCategory={(cat) => {
              setActiveCategory(cat);
              if (cat !== 'all') {
                setTimeout(scrollToWork, 80);
              }
            }}
            onSeeWorkClick={scrollToWork}
          />

          {/* Photography Showcase Grid */}
          <Gallery
            activeCategory={activeCategory}
            onOpenLightbox={(photo) => setLightboxPhoto(photo)}
            drivePhotos={drivePhotos}
            isDriveLoading={isDriveLoading}
            user={user}
            onConnectDrive={handleGoogleLogin}
            onRefreshDrive={() => loadDrivePhotos(token)}
          />

          {/* Contact Details at the bottom */}
          <ContactSection />
        </main>

        {/* Minimal Footer */}
        <Footer />
      </div>

      {/* Lightbox Modal */}
      <LightboxModal
        photo={lightboxPhoto}
        allPhotos={combinedPhotosList}
        onClose={() => setLightboxPhoto(null)}
        onSelectPhoto={(photo) => setLightboxPhoto(photo)}
        onInquirePrint={handleInquirePrint}
      />
    </div>
  );
}
