"use client";

import React, { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "../context/AppContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function ExportView() {
  const router = useRouter();
  const { analysisResult } = useAppContext();
  const highlightRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (!analysisResult) {
      router.push("/");
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('opacity-100');
          (entry.target as HTMLElement).style.transition = "all 0.5s ease-out";
        }
      });
    }, { threshold: 0.5 });

    highlightRefs.current.forEach(h => {
      if (h) {
        h.classList.add('opacity-50');
        observer.observe(h);
      }
    });

    return () => observer.disconnect();
  }, []);

  const addHighlightRef = (el: HTMLSpanElement | null) => {
    if (el && !highlightRefs.current.includes(el)) {
      highlightRefs.current.push(el);
    }
  };

  return (
    <>
      <Navbar />

      <main className="pt-24 pb-lg px-margin-mobile md:px-margin-desktop min-h-screen">
        <header className="mb-lg">
          <h1 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Comparison View</h1>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Review the AI-enhanced changes tailored for the targeted role.
          </p>
        </header>

        {/* Split-Screen Grid */}
        <div className="grid grid-cols-1 xl:grid-cols-2 gap-lg items-start">
          
          {/* Left Panel: Original Resume */}
          <section className="flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-md text-headline-md text-on-surface-variant">Original Resume</h3>
              <span className="px-sm py-1 rounded-full bg-surface-container-high text-on-surface-variant font-label-md text-caption">Legacy Version</span>
            </div>
            
            <div className="glass-panel rounded-xl p-md paper-canvas overflow-hidden flex flex-col gap-md text-on-surface/80">
              <div className="border-b border-outline-variant/30 pb-md text-center">
                <h2 className="font-headline-md text-headline-md text-on-surface">ALEX RIVERSON</h2>
                <p className="font-body-md text-body-md">alex.riverson@email.com | (555) 123-4567 | San Francisco, CA</p>
              </div>
              
              <div>
                <h4 className="font-label-md text-label-md text-primary uppercase tracking-widest mb-xs">Experience</h4>
                
                <div className="mb-md">
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-bold text-on-surface">Product Designer</span>
                    <span className="font-caption text-caption">2020 — Present</span>
                  </div>
                  <p className="italic text-body-md mb-xs">InnoVibe Studio</p>
                  <ul className="list-disc list-inside space-y-1 font-body-md text-body-md">
                    <li>Designed user interfaces for mobile and web applications.</li>
                    <li>Worked with engineers to implement design systems.</li>
                    <li>Conducted user research and created personas.</li>
                  </ul>
                </div>
                
                <div>
                  <div className="flex justify-between items-baseline mb-1">
                    <span className="font-bold text-on-surface">Junior UX Designer</span>
                    <span className="font-caption text-caption">2018 — 2020</span>
                  </div>
                  <p className="italic text-body-md mb-xs">PixelCraft Solutions</p>
                  <ul className="list-disc list-inside space-y-1 font-body-md text-body-md">
                    <li>Assisted in creating wireframes and prototypes.</li>
                    <li>Managed the visual asset library for the creative team.</li>
                  </ul>
                </div>
              </div>
              
              <div>
                <h4 className="font-label-md text-label-md text-primary uppercase tracking-widest mb-xs">Skills</h4>
                <p className="font-body-md text-body-md">Figma, Sketch, Adobe XD, HTML/CSS, Prototyping, Visual Design.</p>
              </div>
            </div>
          </section>

          {/* Right Panel: Tailored Resume */}
          <section className="flex flex-col gap-md">
            <div className="flex items-center justify-between">
              <h3 className="font-headline-md text-headline-md text-primary">Tailored Resume</h3>
              <div className="flex items-center gap-xs text-secondary animate-pulse">
                <span className="material-symbols-outlined text-[18px]">auto_awesome</span>
                <span className="font-label-md text-caption uppercase font-bold tracking-wider">AI Optimized</span>
              </div>
            </div>
            
            <div className="glass-panel rounded-xl p-md paper-canvas shimmer-border shadow-2xl flex flex-col gap-md relative min-h-[600px]">
              
              <div className="whitespace-pre-wrap font-body-md text-body-md text-on-surface">
                {analysisResult?.optimized_resume_text || "Generating optimized resume..."}
              </div>
              
              {/* Subtle Indicator Card */}
              <div className="mt-auto pt-md border-t border-outline-variant/30">
                <div className="bg-primary/10 border border-primary/20 rounded-lg p-sm flex items-start gap-sm">
                  <span className="material-symbols-outlined text-primary">info</span>
                  <p className="font-caption text-caption text-on-surface-variant">
                    AI has rewritten your resume to match the Job Description. The format may need slight adjustments before exporting to PDF.
                  </p>
                </div>
              </div>
            </div>
          </section>

        </div>
      </main>

      {/* FAB: Download PDF */}
      <button className="fixed bottom-lg right-lg z-50 bg-primary text-on-primary-fixed font-bold px-lg py-sm rounded-full shadow-[0_0_20px_rgba(195,192,255,0.4)] hover:scale-105 active:scale-95 transition-all flex items-center gap-sm group">
        <span className="font-label-md text-label-md">Download Tailored PDF</span>
        <span className="material-symbols-outlined group-hover:translate-y-0.5 transition-transform">download</span>
      </button>

      <Footer />
    </>
  );
}
