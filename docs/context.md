# Project Context: Resume Shapeshifter

## Overview
Resume Shapeshifter is an AI-powered resume tailoring application designed to optimize a user's existing resume for a specific Job Description (JD). The core principle is to improve the resume truthfully, without fabricating experience, ensuring it is ATS-friendly and highly relevant to the target role.

## Core Objectives
- Intake an existing resume and target JD.
- Utilize AI/LLMs to analyze the match and suggest truthful improvements.
- Generate an optimized, role-specific version of the resume.
- Present insights, gaps, and comparisons in a clear, user-friendly format.

## System Architecture & Workflow

### 1. Resume Ingestion
- **Input:** PDF or DOCX formats.
- **Extraction Targets:** Professional Summary, Experience, Skills, Education, and Projects.

### 2. Job Description (JD) Input
- **Input:** Pasted JD or Role Information.
- **Extraction Targets:** Required Skills, Keywords, Responsibilities, and Experience Requirements.

### 3. Integration & LLM Analysis Layer
- **Processing:** Combine structured resume data with JD.
- **Analysis:** 
  - Compare Resume with JD.
  - Calculate Resume-JD Match Score.
  - Detect missing skills and experience gaps.
  - Identify opportunities for improvement.

### 4. Resume Optimization Engine
- **Execution:** 
  - Rewrite bullet points for clarity and wording.
  - Reorder skills based on relevance to the JD.
  - Improve keyword alignment.
- **Strict Constraint:** Preserve original facts and real experience.

### 5. Output & User Interface
- **Deliverables:** 
  - Resume Match Score.
  - Identified Missing Skills & Experience Gaps.
  - Highlighted Changes showing exact modifications.
- **Export:** Downloadable side-by-side comparison PDF showcasing the Original vs. Tailored Resume.

## Expected Outcome
Users can transform generic resumes into highly tailored, ATS-friendly applications in minutes, maintaining full transparency of their actual experience while significantly reducing manual editing effort.
