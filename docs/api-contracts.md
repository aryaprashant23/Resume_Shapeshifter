# API Contracts: Resume Shapeshifter

This document defines the communication interface between the Next.js Frontend and the FastAPI Backend.

## Base URL
Local Development: `http://localhost:8000`

---

## 1. Health Check
Checks if the backend service is running.

**Endpoint:** `GET /health`

**Response (200 OK):**
```json
{
  "status": "ok",
  "message": "Resume Shapeshifter API is running."
}
```

---

## 2. Document Parsing
Uploads a user's resume and extracts the raw text.

**Endpoint:** `POST /api/v1/parse`

**Headers:**
`Content-Type: multipart/form-data`

**Request Body:**
- `file`: (Binary File) The PDF or DOCX resume.

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "filename": "resume.pdf",
    "extracted_text": "John Doe... Software Engineer...",
    "sections": {
      "summary": "...",
      "experience": "...",
      "education": "..."
    }
  }
}
```
**Error Responses:**
- `400 Bad Request`: Invalid file type or corrupted file.

---

## 3. Resume Analysis & Optimization
Processes the parsed resume and target job description through the Groq LLM.

**Endpoint:** `POST /api/v1/analyze`

**Headers:**
`Content-Type: application/json`

**Request Body:**
```json
{
  "parsed_resume_text": "John Doe... Software Engineer...",
  "job_description_text": "Looking for a React developer with Python skills..."
}
```

**Response (200 OK):**
```json
{
  "status": "success",
  "data": {
    "match_score": 85,
    "missing_skills": ["Docker", "Kubernetes"],
    "experience_gaps": ["Requires 5 years of Python, user has 3."],
    "optimized_resume_text": "Optimized bullet points...",
    "highlighted_changes": [
      {
        "original": "Worked with backend APIs.",
        "new": "Integrated RESTful APIs using Python and FastAPI."
      }
    ]
  }
}
```
**Error Responses:**
- `422 Unprocessable Entity`: Missing fields in JSON body.
- `502 Bad Gateway`: Groq API timeout or failure.
