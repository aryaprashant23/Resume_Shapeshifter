from fastapi import FastAPI, UploadFile, File, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from dotenv import load_dotenv
import os
from parser import parse_pdf, parse_docx

load_dotenv()

app = FastAPI(title="Resume Shapeshifter API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # For local development
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

@app.get("/health")
async def health_check():
    """Health check endpoint to verify the API is running."""
    return {"status": "ok", "message": "Resume Shapeshifter API is running."}

@app.post("/api/v1/parse")
async def parse_document(file: UploadFile = File(...)):
    """Endpoint for uploading and parsing PDF/DOCX resumes."""
    filename = file.filename.lower()
    
    if not (filename.endswith(".pdf") or filename.endswith(".docx")):
        raise HTTPException(status_code=400, detail="Only PDF and DOCX files are supported.")
        
    try:
        content = await file.read()
        
        if filename.endswith(".pdf"):
            extracted_text = parse_pdf(content)
        else:
            extracted_text = parse_docx(content)
            
        return {
            "status": "success",
            "data": {
                "filename": file.filename,
                "extracted_text": extracted_text,
                # In Phase 3, the LLM will chunk this text into sections
                "sections": {}
            }
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=f"Error parsing file: {str(e)}")

from pydantic import BaseModel
from llm_engine import analyze_and_optimize

class AnalyzeRequest(BaseModel):
    parsed_resume_text: str
    job_description_text: str

@app.post("/api/v1/analyze")
async def analyze_resume(request: AnalyzeRequest):
    """Endpoint for Groq LLM optimization."""
    try:
        result = analyze_and_optimize(
            resume_text=request.parsed_resume_text,
            jd_text=request.job_description_text
        )
        return {
            "status": "success",
            "data": result
        }
    except Exception as e:
        raise HTTPException(status_code=500, detail=str(e))

if __name__ == "__main__":
    import uvicorn
    port = int(os.environ.get("PORT", 8000))
    uvicorn.run("main:app", host="0.0.0.0", port=port)
