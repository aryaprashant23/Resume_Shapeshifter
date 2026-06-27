import React from 'react';

export default function Footer() {
  return (
    <footer className="bg-surface-container-lowest dark:bg-surface-container-lowest w-full py-lg border-t border-outline-variant/20">
      <div className="flex flex-col md:flex-row justify-between items-center px-margin-desktop gap-md max-w-full mx-auto">
        <div className="flex items-center gap-sm">
          <span className="font-headline-md text-headline-md text-on-surface font-bold">Resume Shapeshifter</span>
          <span className="text-on-surface-variant font-caption text-caption">v2.4.0</span>
        </div>
        <p className="font-caption text-caption text-on-surface-variant">© 2024 Resume Shapeshifter AI. All rights reserved.</p>
        <div className="flex gap-lg">
          <a className="text-on-surface-variant hover:text-primary transition-all font-caption text-caption hover:underline cursor-pointer" href="#">Privacy Policy</a>
          <a className="text-on-surface-variant hover:text-primary transition-all font-caption text-caption hover:underline cursor-pointer" href="#">Terms of Service</a>
          <a className="text-on-surface-variant hover:text-primary transition-all font-caption text-caption hover:underline cursor-pointer" href="#">Help Center</a>
          <a className="text-on-surface-variant hover:text-primary transition-all font-caption text-caption hover:underline cursor-pointer" href="#">API Documentation</a>
        </div>
      </div>
    </footer>
  );
}
