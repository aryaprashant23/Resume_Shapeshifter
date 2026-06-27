# Architecture: Resume Shapeshifter

This document outlines the technical architecture for the **Resume Shapeshifter** application, an AI-powered resume tailoring engine. It is based on the core objectives and workflow detailed in `context.md`.

## 1. High-Level System Architecture

The application follows a modern client-server architecture, decoupled into a presentation layer, a backend orchestration layer, a document processing module, and an integrated LLM service.

```mermaid
graph TD
    User([User])
    UI[Frontend Client (Web App)]
    API[Backend API Layer]
    Parser[Document Parser Service]
    LLM[LLM / AI Engine]
    Storage[(Temporary Storage / Cache)]

    User -->|Uploads Resume & JD| UI
    UI -->|Sends Files & Text| API
    API -->|Sends Document| Parser
    Parser -->|Returns Structured Data| API
    API -->|Sends Structured Data| LLM
    LLM -->|Returns Optimized Content| API
    API <-->|Caches session data| Storage
    API -->|Returns Match Score & New Resume| UI
    UI -->|Downloads PDF| User
```

## 2. Recommended Technology Stack

- **Frontend:** React.js (Next.js) or Vue.js for a responsive, interactive UI.
- **Backend:** Node.js (Express/NestJS) or Python (FastAPI). *Python is highly recommended due to its rich ecosystem for document parsing and AI/NLP libraries.*
- **Document Parsing:**
  - PDF: `pdfminer.six`, `PyMuPDF` or Cloud APIs like AWS Textract / Azure Document Intelligence.
  - DOCX: `python-docx`.
- **AI/LLM:** Groq API (e.g., Llama 3 models) for ultra-fast, low-latency inference. The model must excel at strict adherence to instructions (no hallucination) and structured JSON output.
- **Database/Storage:** Redis (for session caching), PostgreSQL (if user accounts and history are maintained). S3 for temporary document storage (with strict TTL).

## 3. Core Components

### 3.1. Frontend (User Interface)
- **Input Module:** Drag-and-drop file upload for resumes and a text area for the Job Description.
- **Dashboard:** Side-by-side comparison view (Original vs. Tailored), Match Score visualizer, and missing skills tags.
- **Export Module:** PDF generator (e.g., `react-pdf` or a backend HTML-to-PDF generation tool like Puppeteer/WeasyPrint).

### 3.2. Backend API Layer
- Orchestrates the data flow between the frontend, the parser, and the LLM.
- Validates inputs (file sizes, formats).
- Manages temporary sessions and data privacy.

### 3.3. Document Parser Service
- Extracts raw text and structural metadata from PDF/DOCX files.
- Identifies and chunks sections: Summary, Experience, Skills, Education.
- Normalizes text into a clean JSON format for the LLM.

### 3.4. AI Optimization Engine (LLM Integration)
Responsible for executing the core logic via structured prompts:
- **Analyzer Prompt:** Compares the normalized resume to the JD and outputs JSON containing the Match Score, missing skills, and experience gaps.
- **Rewriter Prompt:** Takes the original bullet points and the JD, and returns rewritten bullets that align with the JD's keywords while strictly maintaining original facts.
- **Formatter Prompt:** Reorders skills and ensures the final output matches ATS best practices.

## 4. Data Flow (Sequence)

```mermaid
sequenceDiagram
    actor User
    participant Frontend
    participant Backend
    participant Parser
    participant LLMEngine
    
    User->>Frontend: Upload Resume & Paste JD
    Frontend->>Backend: POST /api/v1/analyze (Resume, JD)
    Backend->>Parser: Extract text & structure
    Parser-->>Backend: JSON (Structured Resume)
    Backend->>LLMEngine: Request Analysis (JD + Resume)
    LLMEngine-->>Backend: JSON (Match Score, Gaps, Missing Skills)
    Backend->>LLMEngine: Request Optimization (JD + Resume)
    LLMEngine-->>Backend: JSON (Rewritten Bullets, Reordered Skills)
    Backend-->>Frontend: Response (Original, Optimized, Score, Gaps)
    Frontend-->>User: Display Side-by-Side UI
    User->>Frontend: Click "Download PDF"
    Frontend->>User: PDF File Generated
```

## 5. Security & Privacy

Since resumes contain personally identifiable information (PII):
- **Data Retention:** Resumes and generated outputs should not be stored permanently unless the user explicitly creates an account and saves them. Use temporary object storage with a short Time-To-Live (TTL).
- **LLM Privacy:** Ensure API agreements with LLM providers specify that user data is **not used for model training** (e.g., using zero-data-retention enterprise endpoints).
- **Transport Security:** All data in transit must be encrypted via TLS (HTTPS).
- **Truthfulness Constraint:** The system architecture must include a verification step (via prompt engineering or a secondary lightweight LLM pass) to ensure no fabricated experience is injected into the tailored resume.
