# Resume Shapeshifter

**Live Demo:** [https://resume-shapeshifter-six.vercel.app/](https://resume-shapeshifter-six.vercel.app/)

Resume Shapeshifter is an AI-powered resume tailoring application that optimizes a user's existing resume for a specific Job Description (JD). It leverages the Groq LLM API to intelligently analyze the resume against job requirements and generate a tailored, ATS-friendly version without creating fake experience.

## Project Structure

The application is split into two main components:
- **`backend/`**: A Python FastAPI server that handles document parsing (PDF/DOCX) and communicates with the Groq API for LLM analysis.
- **`frontend/`**: A Next.js (React) web application styled with Tailwind CSS for a sleek, premium user interface.
- **`docs/`**: Contains all project documentation (Architecture, Context, Edge Cases, API Contracts).

## Getting Started

### Prerequisites
- Node.js (v18+)
- Python (v3.10+)
- A valid [Groq API Key](https://console.groq.com/)

### 1. Backend Setup
Navigate to the backend directory and set up the Python environment:
```bash
cd backend
python -m venv venv

# Activate virtual environment
# Windows:
.\venv\Scripts\activate
# Mac/Linux:
source venv/bin/activate

# Install dependencies
pip install fastapi uvicorn python-dotenv groq pdfminer.six python-docx python-multipart pydantic

# Set up Environment Variables
cp .env.example .env
# Edit .env and add your GROQ_API_KEY
```
Start the backend server:
```bash
uvicorn main:app --reload --host 0.0.0.0 --port 8000
```

### 2. Frontend Setup
Navigate to the frontend directory:
```bash
cd frontend

# Install dependencies
npm install

# Start the development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## Documentation
For deep dives into the project's inner workings, refer to the files in the `docs/` folder.
