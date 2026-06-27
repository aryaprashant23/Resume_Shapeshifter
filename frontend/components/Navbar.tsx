import React from 'react';

export default function Navbar() {
  return (
    <nav className="fixed top-0 w-full z-50 bg-surface/80 dark:bg-surface/80 backdrop-blur-xl border-b border-white/10 shadow-sm">
      <div className="flex justify-between items-center h-16 px-margin-desktop max-w-full mx-auto">
        <div className="flex items-center gap-xs">
          <span className="material-symbols-outlined text-primary text-3xl" style={{ fontVariationSettings: "'FILL' 1" }}>
            auto_fix_high
          </span>
          <span className="font-headline-md text-headline-md font-bold text-primary dark:text-primary">
            Resume Shapeshifter
          </span>
        </div>
        <div className="hidden md:flex items-center gap-lg">
          <a className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="#">Dashboard</a>
          <a className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="#">History</a>
          <a className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="#">Templates</a>
          <a className="text-on-surface-variant hover:text-on-surface transition-colors font-body-md text-body-md" href="#">Profile</a>
        </div>
        <div className="flex items-center gap-md">
          <button className="material-symbols-outlined text-on-surface-variant hover:bg-primary/5 p-2 rounded-full transition-all duration-300">
            dark_mode
          </button>
          <button className="material-symbols-outlined text-on-surface-variant hover:bg-primary/5 p-2 rounded-full transition-all duration-300">
            notifications
          </button>
        </div>
      </div>
    </nav>
  );
}
