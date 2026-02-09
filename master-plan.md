# Resume Parser + Skill Extractor — Master Plan (MVP)

## 1. System Overview

This system is a minimal Resume Parser and Skill Extractor designed for recruiter-side screening.
It accepts a single PDF resume, extracts raw text, derives key technical skills using simple pattern matching, estimates years of experience using lightweight heuristics, and displays results in a basic React UI.

The system is intentionally simple, synchronous, and stateless to keep implementation fast, explainable, and easy to reason about.

## 2. Architecture

Frontend (React)
    |
    |  PDF Upload (multipart/form-data)
    v
Backend (Node.js + Express)
    |
    |-- PDF Text Extraction (pdf-parse)
    |-- Skill Extraction (keyword matcher)
    |-- Experience Estimation (heuristics)
    |
    v
JSON Response
    |
    v
Frontend Rendered Results

No database. No background jobs. No persistence.

## 3. Component Responsibilities

### Frontend (React)
- Provide a single-page UI
- Allow user to upload one PDF file
- Display:
  - Candidate name (best-effort extraction)
  - Extracted skills list
  - Approximate years of experience
  - Short raw text preview
- Offer a “Download JSON” button
- Handle loading and error states

### Backend (Node.js)
- Accept PDF upload
- Validate file type (PDF only)
- Extract raw text from PDF
- Run extraction logic
- Return structured JSON
- Delete uploaded file immediately after processing

## 4. Data and App Flow

1. User opens the React app
2. User uploads a PDF resume
3. React sends the file to the backend via POST request
4. Backend validates file type
5. Backend extracts raw text from PDF
6. Backend runs skill extraction
7. Backend runs experience estimation
8. Backend constructs response object
9. Backend deletes temporary file
10. Backend returns JSON response
11. React renders extracted data

## 5. PDF Text Extraction

- Library: pdf-parse
- Input: PDF buffer
- Output: plain text string
- Assumption: Text-based PDFs only (no OCR)

## 6. Skill Extraction Logic

Separated from parsing logic.

Approach:
- Maintain a small, hardcoded skills dictionary
- Normalize resume text (lowercase)
- For each skill:
  - Match exact word or simple regex variant
- Collect unique matches

Example skills (non-exhaustive):
- JavaScript, TypeScript
- React, Angular, Vue
- Node.js, Express
- Python, Django, FastAPI
- SQL, PostgreSQL, MongoDB
- AWS, Docker

No scoring. Presence-only detection.

## 7. Experience Estimation Logic

Separated from parsing logic.

Heuristic order:

### Step 1: Explicit Years
- Regex for patterns like:
  - “X years of experience”
  - “over X years”
- If found, use highest number detected

### Step 2: Date Ranges (Fallback)
- Extract year ranges (e.g., 2018 - 2021)
- Sum total duration across ranges
- Ignore overlaps for MVP simplicity

If neither is found:
- Return “Not detected”

## 8. Separation of Concerns

- PDF Parsing:
  - Responsible only for turning PDF into text
- Extraction:
  - Skill extraction operates on plain text
  - Experience estimation operates on plain text
- UI:
  - Purely presentational and request-driven

This separation keeps logic testable and replaceable without architectural changes.

## 9. Error Handling

- Invalid file type: return clear error
- PDF parsing failure: return extraction error
- Empty or unreadable text: return empty results with warning

## 10. Non-Goals Explicitly Honored

- No authentication
- No user accounts
- No resume storage
- No multi-file uploads
- No AI explanations
- No extraction perfection
- No scalability assumptions

## 11. Local Development Only

- Single Node server
- React dev server
- No deployment automation
- No environment-specific configuration

## 12. Why This Design

- Minimal moving parts
- Easy to reason about
- Fast to implement
- Matches real recruiter needs for quick signal
- Avoids premature abstraction and overengineering
