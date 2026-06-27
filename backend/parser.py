import io
from docx import Document
from pdfminer.high_level import extract_text

def parse_pdf(file_bytes: bytes) -> str:
    """Extracts text from a PDF file."""
    try:
        text = extract_text(io.BytesIO(file_bytes))
        return clean_text(text)
    except Exception as e:
        raise ValueError(f"Failed to parse PDF: {str(e)}")

def parse_docx(file_bytes: bytes) -> str:
    """Extracts text from a DOCX file."""
    try:
        doc = Document(io.BytesIO(file_bytes))
        full_text = []
        for para in doc.paragraphs:
            full_text.append(para.text)
        return clean_text('\n'.join(full_text))
    except Exception as e:
        raise ValueError(f"Failed to parse DOCX: {str(e)}")

def clean_text(text: str) -> str:
    """Removes excessive whitespace and normalizes text."""
    # Replace multiple spaces with a single space
    import re
    text = re.sub(r'\s+', ' ', text)
    # Basic cleaning, more can be added later if needed.
    return text.strip()
