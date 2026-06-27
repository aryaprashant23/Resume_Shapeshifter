# Implementation Plan: Resume Shapeshifter

This document outlines the phase-wise execution strategy to build the AI-powered Resume Shapeshifter application, based on the approved architecture and context.

## User Review Required

> [!IMPORTANT]
> Please review the phased approach below. Once you approve this plan, I will generate a `task.md` checklist and we can begin executing **Phase 1**.
> Also, let me know if you have a strong preference between **Next.js** vs **Vite (React)** for the frontend before we start scaffolding.

## Open Questions

> [!NOTE]
> 1. Do you already have a **Groq API key** available for local testing?
> 2. Should the system be built as a single monorepo (frontend and backend together) or two separate folders?
> 3. Do you want to include any persistent database storage for this initial version, or should we strictly stick to temporary memory/session storage for privacy?

---

## Proposed Phases

### Phase 1: Backend Setup & Foundation
*Establishing the base structure for the server.*
- **Backend:** 
  - Initialize a Python FastAPI project.
  - Configure CORS, environment variables, and basic error handling.
  - Create a health-check endpoint.

### Phase 2: Document Parsing & Ingestion
*Building the engines to extract raw data.*
- **Backend:** 
  - Implement PDF parsing logic using `pdfminer.six` or `PyMuPDF`.
  - Implement DOCX parsing logic using `python-docx`.
  - Create the `/api/v1/parse` endpoint to handle file uploads and return normalized, chunked text.

### Phase 3: Groq LLM Integration (Core AI Engine)
*Connecting the ultra-fast Groq API and writing the core prompts.*
- **Backend:** 
  - Integrate the Groq API client (using Llama 3 models).
  - **Analyzer Module:** Craft prompts to compare the parsed Resume vs the pasted JD to calculate the Match Score and detect missing skills/gaps.
  - **Rewriter Module:** Craft prompts to rewrite and reorder bullet points to match JD keywords while strictly preserving original facts.
  - Create the `/api/v1/analyze` endpoint.

### Phase 4: Frontend Setup & Premium Design System
*Scaffolding the UI with a focus on high-quality aesthetics.*
- **Frontend:** 
  - Scaffold the React/Next.js web application.
  - Initialize Tailwind CSS and define a premium design token system (vibrant primary colors, modern typography like 'Inter' or 'Outfit', dark mode support).
  - Implement reusable components (Glassmorphic panels, animated buttons) to guarantee a WOW factor.

### Phase 5: Frontend UI & State Management
*Bringing the user experience to life.*
- **Frontend:** 
  - **Input View:** Build the drag-and-drop file upload zone and the JD text area with subtle micro-animations.
  - **Dashboard View:** Implement the Match Score visualizer dial and interactive missing skill tags.
  - **Comparison View:** Build the side-by-side (Original vs Tailored) resume viewer with highlighted changes and smooth transitions.
  - Handle asynchronous loading states gracefully during LLM generation.

### Phase 6: Export, Integration & Polish
*Finalizing the deliverables and user experience.*
- **Frontend:** 
  - Implement the "Download as PDF" functionality for the tailored resume.
  - Final visual polish, ensuring responsive layouts across devices and smooth hover effects.
  - Conduct End-to-End manual testing with sample resumes.

---

## Verification Plan

### Automated Tests
- Run basic unit tests for the document parsing logic to ensure consistent text extraction across different PDF/DOCX structures.
- Validate API endpoint responses (status codes, JSON schemas).

### Manual Verification
- We will process a set of **test resumes** and **sample job descriptions**.
- Verify that the Groq LLM output remains factual and strictly adheres to the requested JSON format.
- Ensure the downloaded PDF visually matches the generated tailored resume.
