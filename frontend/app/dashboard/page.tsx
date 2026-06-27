"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useAppContext } from "../context/AppContext";
import Navbar from "../../components/Navbar";
import Footer from "../../components/Footer";

export default function Dashboard() {
  const router = useRouter();
  const { analysisResult } = useAppContext();
  
  // Local state for interactive skill pills
  const [interactiveSkills, setInteractiveSkills] = useState<{name: string, added: boolean}[]>([]);

  useEffect(() => {
    if (!analysisResult) {
      router.push("/");
    } else {
      setInteractiveSkills(
        analysisResult.missing_skills.map(skill => ({ name: skill, added: false }))
      );
    }
  }, [analysisResult, router]);

  const score = analysisResult?.match_score || 0;
  const circumference = 251.2;
  const strokeDashoffset = circumference - (score / 100) * circumference;

  const handleAddSkill = (index: number) => {
    const newSkills = [...interactiveSkills];
    newSkills[index].added = true;
    setInteractiveSkills(newSkills);
  };

  if (!analysisResult) return null;

  return (
    <>
      <Navbar />

      <main className="pt-24 px-margin-mobile md:px-margin-desktop pb-xl min-h-screen">
        <div className="max-w-6xl mx-auto">
          {/* Header Section */}
          <div className="mb-lg flex flex-col md:flex-row md:items-end justify-between gap-md">
            <div>
              <h1 className="font-headline-lg text-headline-lg text-on-surface mb-xs">Match Intelligence</h1>
              <p className="font-body-md text-body-md text-on-surface-variant max-w-xl">
                Deep analysis complete. Your profile has been evaluated against the target job description.
              </p>
            </div>
            <div className="flex gap-sm">
              <button className="px-md py-sm glass-panel text-on-surface rounded-lg hover:bg-white/5 transition-colors flex items-center gap-xs">
                <span className="material-symbols-outlined text-[18px]">history</span>
                Re-scan
              </button>
              <button className="px-md py-sm bg-primary-container text-on-primary-container rounded-lg shadow-md hover:shadow-primary/20 transition-all active:scale-95">
                Apply Now
              </button>
            </div>
          </div>

          {/* Bento Grid Layout */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
            
            {/* Score Dial Card */}
            <div className="md:col-span-4 glass-panel rounded-xl p-lg flex flex-col items-center justify-center text-center ai-shimmer relative overflow-hidden">
              <div className="relative w-48 h-48 mb-md">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle className="text-surface-variant" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeWidth="8"></circle>
                  <circle className="text-secondary progress-ring__circle" cx="50" cy="50" fill="transparent" r="40" stroke="currentColor" strokeDasharray="251.2" strokeDashoffset={strokeDashoffset} strokeLinecap="round" strokeWidth="8"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="font-display-lg text-display-lg text-secondary">{score}%</span>
                  <span className="font-label-md text-label-md text-on-surface-variant">Match Score</span>
                </div>
              </div>
              <div className="flex items-center gap-xs bg-secondary/10 text-secondary px-sm py-xs rounded-full border border-secondary/20">
                <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>verified</span>
                <span className="text-caption font-caption font-bold">High Potential</span>
              </div>
            </div>

            {/* Missing Skills Section */}
            <div className="md:col-span-8 glass-panel rounded-xl p-lg">
              <div className="flex items-center justify-between mb-md">
                <h3 className="font-headline-md text-headline-md text-on-surface flex items-center gap-sm">
                  <span className="material-symbols-outlined text-primary">dynamic_form</span>
                  Missing Skills
                </h3>
                <span className="text-caption font-caption text-on-surface-variant italic">Detected in JD but missing in Resume</span>
              </div>
              
              <div className="flex flex-wrap gap-sm">
                {interactiveSkills.length > 0 ? interactiveSkills.map((skill, index) => (
                  <div 
                    key={index} 
                    onClick={() => handleAddSkill(index)}
                    className={`flex items-center gap-xs px-md py-sm rounded-full border transition-all cursor-pointer group ${skill.added ? 'bg-primary/10 border-primary text-primary' : 'bg-surface-container border-outline-variant hover:border-primary/50 text-on-surface'}`}
                  >
                    <span className="font-label-md text-label-md">{skill.name}</span>
                    <span className={`material-symbols-outlined text-[16px] transition-opacity ${skill.added ? 'opacity-100' : 'opacity-0 group-hover:opacity-100 text-primary'}`}>
                      {skill.added ? 'check_circle' : 'add_circle'}
                    </span>
                  </div>
                )) : (
                  <p className="text-on-surface-variant">No missing skills detected! Great job.</p>
                )}
              </div>
              
              <div className="mt-lg p-md bg-primary/5 border border-primary/20 rounded-lg flex items-center justify-between">
                <p className="text-body-md text-on-surface">AI can auto-generate experience bullets for these skills based on your projects.</p>
                <button className="text-primary font-label-md text-label-md underline hover:text-primary-fixed transition-colors">Start Auto-Fill</button>
              </div>
            </div>

            {/* Experience Gaps Section */}
            <div className="md:col-span-7 glass-panel rounded-xl p-lg">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-md flex items-center gap-sm">
                <span className="material-symbols-outlined text-tertiary">warning</span>
                Experience Gaps
              </h3>
              <div className="space-y-md">
                {analysisResult.experience_gaps && analysisResult.experience_gaps.length > 0 ? analysisResult.experience_gaps.map((gap, idx) => (
                  <div key={idx} className="flex gap-md p-md bg-surface-container-high rounded-lg border-l-4 border-tertiary">
                    <span className="material-symbols-outlined text-tertiary">warning</span>
                    <div>
                      <h4 className="font-label-md text-label-md text-on-surface">Experience Gap {idx + 1}</h4>
                      <p className="text-caption font-caption text-on-surface-variant">{gap}</p>
                    </div>
                  </div>
                )) : (
                  <p className="text-on-surface-variant">No major experience gaps found.</p>
                )}
              </div>
            </div>

            {/* Keyword Frequency Area */}
            <div className="md:col-span-5 glass-panel rounded-xl p-lg">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-md">Keyword Frequency</h3>
              <div className="space-y-sm">
                <div className="flex items-center gap-md">
                  <div className="skeleton h-4 w-24 rounded-full"></div>
                  <div className="flex-grow skeleton h-2 rounded-full opacity-40"></div>
                </div>
                <div className="flex items-center gap-md">
                  <div className="skeleton h-4 w-32 rounded-full"></div>
                  <div className="flex-grow skeleton h-2 rounded-full opacity-40"></div>
                </div>
                <div className="flex items-center gap-md">
                  <div className="skeleton h-4 w-16 rounded-full"></div>
                  <div className="flex-grow skeleton h-2 rounded-full opacity-40"></div>
                </div>
                <div className="flex items-center gap-md">
                  <div className="skeleton h-4 w-28 rounded-full"></div>
                  <div className="flex-grow skeleton h-2 rounded-full opacity-40"></div>
                </div>
                <div className="flex items-center gap-md">
                  <div className="skeleton h-4 w-20 rounded-full"></div>
                  <div className="flex-grow skeleton h-2 rounded-full opacity-40"></div>
                </div>
              </div>
              <div className="mt-lg pt-lg border-t border-white/10">
                <h4 className="font-label-md text-label-md text-on-surface mb-sm">Competitor Benchmark</h4>
                <div className="flex justify-between items-center mb-xs">
                  <span className="text-caption font-caption text-on-surface-variant">Your Rank</span>
                  <span className="text-caption font-caption text-primary">Top 15%</span>
                </div>
                <div className="w-full h-1 bg-surface-container-highest rounded-full overflow-hidden">
                  <div className="h-full bg-primary w-[85%]"></div>
                </div>
              </div>
            </div>

          </div>

          {/* Suggestion Footer Card */}
          <div className="mt-gutter glass-panel rounded-xl p-lg flex flex-col md:flex-row items-center gap-lg">
            <div className="w-16 h-16 rounded-xl bg-primary-container flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-on-primary-container text-[32px]">auto_fix_high</span>
            </div>
            <div className="flex-grow">
              <h3 className="font-headline-md text-headline-md text-on-surface mb-xs">AI Optimization Strategy</h3>
              <p className="text-body-md text-on-surface-variant">We've generated a heavily tailored version of your resume based on these insights. Ready to see the magic?</p>
            </div>
            <Link href="/export">
              <button className="px-xl py-md bg-secondary text-on-secondary font-bold rounded-xl shadow-lg hover:brightness-110 active:scale-95 transition-all">
                Generate Optimized Version
              </button>
            </Link>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}
