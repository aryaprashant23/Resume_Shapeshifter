"use client";

import React, { useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { useAppContext } from "./context/AppContext";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

export default function Home() {
  const router = useRouter();
  const { resumeFile, setResumeFile, jobDescription, setJobDescription, setAnalysisResult } = useAppContext();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragActive, setIsDragActive] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");

  const handleOptimize = async () => {
    if (!resumeFile) {
      setError("Please upload a resume.");
      return;
    }
    if (!jobDescription.trim()) {
      setError("Please provide a job description.");
      return;
    }

    setIsLoading(true);
    setError("");

    try {
      // 1. Upload Resume
      const formData = new FormData();
      formData.append("file", resumeFile);
      
      const parseRes = await fetch("http://localhost:8000/api/v1/parse", {
        method: "POST",
        body: formData,
      });
      
      if (!parseRes.ok) {
        const errorData = await parseRes.json().catch(() => ({}));
        throw new Error(errorData.detail || "Failed to parse resume.");
      }
      const parseData = await parseRes.json();
      
      // 2. Analyze
      const analyzeRes = await fetch("http://localhost:8000/api/v1/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          parsed_resume_text: parseData.data.extracted_text,
          job_description_text: jobDescription,
        }),
      });
      
      if (!analyzeRes.ok) {
        const errorData = await analyzeRes.json().catch(() => ({}));
        throw new Error(errorData.detail || "Failed to analyze resume.");
      }
      const analyzeData = await analyzeRes.json();
      
      setAnalysisResult(analyzeData.data);
      router.push("/dashboard");
    } catch (err: any) {
      setError(err.message || "An error occurred during analysis.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDragEnter = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      setResumeFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setResumeFile(e.target.files[0]);
    }
  };

  return (
    <>
      <Navbar />
      
      <main className="relative min-h-screen pt-24 pb-xl px-margin-mobile md:px-margin-desktop">
        {/* Background Animation Layer placeholder */}
        <div className="absolute inset-0 -z-10 pointer-events-none opacity-40"></div>

        <section className="max-w-6xl mx-auto flex flex-col items-center text-center mt-12 md:mt-20">
          <div className="inline-flex items-center gap-xs bg-primary-container/20 text-primary border border-primary/20 px-4 py-1 rounded-full mb-6 animate-fade-in">
            <span className="material-symbols-outlined text-[18px]">verified</span>
            <span className="font-label-md text-label-md">Next-Gen AI Tailoring Engine</span>
          </div>
          
          <h1 className="font-display-lg text-display-lg mb-4 text-on-surface max-w-3xl leading-tight">
            Resume Shapeshifter
          </h1>
          
          <p className="font-body-lg text-body-lg text-on-surface-variant mb-12 max-w-2xl">
            AI-powered tailoring for your dream job. Transform your generic resume into a role-specific weapon in seconds.
          </p>

          {/* Interaction Container */}
          <div className="w-full grid grid-cols-1 lg:grid-cols-2 gap-gutter items-start">
            
            {/* Left: Upload Section */}
            <div className="flex flex-col gap-md">
              <div 
                className={`glass-panel rounded-xl p-8 flex flex-col items-center justify-center min-h-[300px] group cursor-pointer transition-all duration-300 ${isDragActive ? 'bg-primary-container/10 border-primary' : 'hover:bg-surface-variant/40'}`}
                onDragEnter={handleDragEnter}
                onDragLeave={handleDragLeave}
                onDragOver={handleDragOver}
                onDrop={handleDrop}
                onClick={() => fileInputRef.current?.click()}
              >
                <div className="w-20 h-20 bg-primary-container/10 rounded-full flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-500">
                  <span className={`material-symbols-outlined text-5xl ${resumeFile ? 'text-secondary' : 'text-primary'}`}>
                    {resumeFile ? 'check_circle' : 'cloud_upload'}
                  </span>
                </div>
                <h3 className="font-headline-md text-headline-md mb-2">
                  {resumeFile ? 'Resume Received' : 'Upload your resume'}
                </h3>
                <p className="font-body-md text-on-surface-variant">
                  {resumeFile ? resumeFile.name : 'Drag and drop your PDF or DOCX file here'}
                </p>
                
                {!resumeFile && (
                  <div className="mt-8 flex items-center gap-sm text-outline">
                    <span className="material-symbols-outlined">description</span>
                    <span className="font-caption text-caption">Max file size: 5MB</span>
                  </div>
                )}
                
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileChange} 
                  accept=".pdf,.docx" 
                  className="hidden" 
                />
              </div>
              
              <div className="flex items-center gap-sm px-2">
                <span className="material-symbols-outlined text-primary">info</span>
                <p className="font-caption text-caption text-on-surface-variant">
                  Your privacy is prioritized. Files are processed securely and never shared.
                </p>
              </div>
            </div>

            {/* Right: Job Description Section */}
            <div className="flex flex-col gap-md h-full">
              <div className="glass-panel rounded-xl p-8 flex flex-col h-full min-h-[300px]">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-headline-md text-headline-md">Target Job Description</h3>
                  <span className="material-symbols-outlined text-on-surface-variant">work_outline</span>
                </div>
                <textarea 
                  className="w-full flex-grow bg-surface-container-lowest/50 border border-outline-variant/30 rounded-lg p-md text-on-surface placeholder:text-on-surface-variant focus:outline-none focus:border-primary focus:ring-2 focus:ring-primary/20 transition-all custom-scroll resize-none font-body-md" 
                  placeholder="Paste the job description or LinkedIn URL here... AI will extract the key requirements automatically."
                  value={jobDescription}
                  onChange={(e) => setJobDescription(e.target.value)}
                ></textarea>
              </div>
            </div>
            
          </div>

          {/* CTA Section */}
          <div className="mt-16 flex flex-col items-center">
            {error && <div className="text-error mb-4 font-body-md">{error}</div>}
            
            <button 
              onClick={handleOptimize}
              disabled={isLoading}
              className={`pulse-glow bg-primary-container text-on-primary-container px-12 py-5 rounded-full font-headline-md text-headline-md flex items-center gap-md transition-all shimmer-border ${isLoading ? 'opacity-70 cursor-not-allowed' : 'hover:brightness-110 active:scale-95'}`}
            >
              <span className={`material-symbols-outlined ${isLoading ? 'animate-spin' : ''}`} style={{ fontVariationSettings: "'FILL' 1" }}>
                {isLoading ? 'autorenew' : 'magic_button'}
              </span>
              {isLoading ? 'Analyzing with AI...' : 'Optimize My Resume'}
            </button>
            
            <div className="mt-6 flex items-center gap-lg text-on-surface-variant">
              <div className="flex items-center gap-xs">
                <span className="material-symbols-outlined text-secondary">check_circle</span>
                <span className="font-label-md text-label-md">Keyword Matching</span>
              </div>
              <div className="flex items-center gap-xs">
                <span className="material-symbols-outlined text-secondary">check_circle</span>
                <span className="font-label-md text-label-md">Tone Alignment</span>
              </div>
              <div className="flex items-center gap-xs">
                <span className="material-symbols-outlined text-secondary">check_circle</span>
                <span className="font-label-md text-label-md">ATS Score Lift</span>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Features Bento Grid */}
      <section className="max-w-6xl mx-auto py-xl px-margin-mobile md:px-margin-desktop">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-gutter">
          <div className="glass-panel p-lg rounded-xl flex flex-col gap-md">
            <span className="material-symbols-outlined text-primary text-4xl">psychology</span>
            <h4 className="font-headline-md text-headline-md">Contextual Intelligence</h4>
            <p className="font-body-md text-on-surface-variant">Our AI doesn't just swap words; it understands the semantic intent of job requirements.</p>
          </div>
          <div className="glass-panel p-lg rounded-xl flex flex-col gap-md md:translate-y-6">
            <span className="material-symbols-outlined text-secondary text-4xl">edit_note</span>
            <h4 className="font-headline-md text-headline-md">Impact Optimization</h4>
            <p className="font-body-md text-on-surface-variant">Reformulates your experience into high-impact bullet points using the STAR method.</p>
          </div>
          <div className="glass-panel p-lg rounded-xl flex flex-col gap-md">
            <span className="material-symbols-outlined text-tertiary text-4xl">analytics</span>
            <h4 className="font-headline-md text-headline-md">ATS Simulation</h4>
            <p className="font-body-md text-on-surface-variant">Real-time feedback on how Applicant Tracking Systems will read and rank your document.</p>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}
