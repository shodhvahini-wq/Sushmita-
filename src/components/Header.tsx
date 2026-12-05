import React from 'react';
import { LogOut, CheckCircle2 } from 'lucide-react';
import { User } from 'firebase/auth';

interface HeaderProps {
  isDark?: boolean;
  onToggleTheme?: () => void;
  onReturnHome?: () => void;
  user?: User | null;
  isLoggingIn?: boolean;
  onLogin?: () => void;
  onLogout?: () => void;
  driveCount?: number;
}

export const Header: React.FC<HeaderProps> = ({
  onReturnHome,
  user,
  onLogout,
  driveCount = 0,
}) => {
  return (
    <header className="w-full max-w-4xl mx-auto px-6 sm:px-10 pt-6 sm:pt-8 flex items-center justify-between gap-4">
      {/* Top Left Circle Avatar / Monogram - Return to Landing Page */}
      <div className="flex items-center gap-3">
        <button
          onClick={onReturnHome}
          id="top-monogram-button"
          aria-label="Return to Home Landing Page"
          title="Return to Home Landing Page — Sushmita Dutta"
          className="px-3.5 py-1.5 rounded-full bg-black !text-white hover:bg-neutral-800 flex items-center justify-center font-display font-bold text-xs tracking-wider transition-all hover:scale-105 active:scale-95 cursor-pointer shadow-sm hover:shadow-md shrink-0 focus:outline-none focus:ring-2 focus:ring-black"
        >
          <span className="!text-white">Sushmita Dutta</span>
        </button>

        {user ? (
          <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-black/5 border border-black/15 text-[11px] font-mono text-black font-medium">
            <CheckCircle2 className="w-3 h-3 text-black" />
            <span className="text-black">Drive Synced ({driveCount} photos)</span>
          </div>
        ) : null}
      </div>

      {/* Top Right: Signed in state if active */}
      {user && onLogout ? (
        <div className="flex items-center gap-2">
          <span className="hidden md:inline text-xs font-mono text-black font-medium truncate max-w-[140px]">
            {user.displayName || user.email}
          </span>
          <button
            onClick={onLogout}
            id="google-logout-btn"
            title="Sign out of Google"
            className="px-2.5 py-1 text-[11px] font-mono font-medium rounded-md bg-black/5 hover:bg-black/10 text-black flex items-center gap-1 transition-colors cursor-pointer"
          >
            <LogOut className="w-3 h-3 text-black" />
            <span className="text-black">Sign out</span>
          </button>
        </div>
      ) : null}
    </header>
  );
};
