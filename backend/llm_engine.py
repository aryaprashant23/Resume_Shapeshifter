import os
import json
from groq import Groq

# Initialize Groq client
# The client automatically uses the GROQ_API_KEY environment variable.
try:
    client = Groq()
except Exception:
    client = None

def analyze_and_optimize(resume_text: str, jd_text: str) -> dict:
    """
    Sends the resume and JD to Groq LLM to get a match score, missing skills,
    gaps, and an optimized version of the resume.
    """
    if not client:
        raise ValueError("Groq client is not initialized. Check GROQ_API_KEY.")

    system_prompt = """
    You are an expert ATS (Applicant Tracking System) optimizer and professional recruiter.
    Your task is to analyze a candidate's resume against a job description.
    
    You MUST respond with ONLY a valid, parseable JSON object. Do NOT include markdown formatting like ```json or ```.
    
    The JSON structure must exactly match this schema:
    {
      "match_score": <integer from 0 to 100>,
      "missing_skills": ["skill1", "skill2"],
      "experience_gaps": ["gap1", "gap2"],
      "optimized_resume_text": "<string containing the fully rewritten resume optimized for the JD>",
      "highlighted_changes": [
        {
          "original": "<original bullet point>",
          "new": "<rewritten bullet point>"
        }
      ]
    }
    
    CRITICAL CONSTRAINTS for the 'optimized_resume_text':
    1. NEVER invent or fabricate experience, jobs, degrees, or skills the candidate doesn't have.
    2. Rewrite and reorder existing bullet points to better align with the keywords in the Job Description.
    3. Ensure the tone is professional, impactful, and results-oriented.
    """

    user_prompt = f"""
    --- JOB DESCRIPTION ---
    {jd_text}
    
    --- CANDIDATE RESUME ---
    {resume_text}
    
    Please analyze the resume against the JD and provide the structured JSON response.
    """

    try:
        response = client.chat.completions.create(
            model="llama-3.3-70b-versatile",
            messages=[
                {"role": "system", "content": system_prompt},
                {"role": "user", "content": user_prompt}
            ],
            temperature=0.2, # Low temperature for more deterministic, factual output
            max_tokens=4000,
            response_format={"type": "json_object"} # Enforce JSON output on Groq
        )
        
        # Parse the JSON response
        result_content = response.choices[0].message.content
        return json.loads(result_content)
        
    except json.JSONDecodeError:
        raise ValueError("Failed to parse LLM output as JSON. The model hallucinated format.")
    except Exception as e:
        raise ValueError(f"LLM Engine Error: {str(e)}")
