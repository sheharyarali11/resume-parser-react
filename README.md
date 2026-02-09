# Resume Parser + Skill Extractor

This project implements a minimal Resume Parser and Skill Extractor with a React frontend and a Node.js/Express backend. It allows users to upload a PDF resume, extracts raw text, identifies key technical skills, estimates years of experience, and displays the results.

## Features

-   **PDF Upload**: Upload PDF resume files.
-   **Text Extraction**: Extracts raw text content from PDF documents.
-   **Skill Extraction**: Identifies technical skills based on a hardcoded dictionary.
-   **Experience Estimation**: Estimates years of experience using heuristics (explicit mentions and date ranges).
-   **Frontend Display**: A React application to upload files and view parsed results.
-   **Download JSON**: Option to download the extracted data as a JSON file.

## Architecture

-   **Frontend**: React (with Vite for development)
-   **Backend**: Node.js with Express.js
-   **PDF Parsing**: `pdf-extraction` library
-   **Package Manager**: `bun`

## Setup

Follow these steps to set up and run the project locally.

### Prerequisites

-   Node.js (v18 or higher recommended)
-   bun (install via `npm install -g bun` or `brew install oven-sh/bun/bun`)

### 1. Clone the repository

\`\`\`bash
git clone <repository_url>
cd resume-parser-react
\`\`\`

### 2. Install Backend Dependencies

Navigate into the `server` directory and install dependencies using `bun`.

\`\`\`bash
cd server
bun install
\`\`\`

### 3. Install Frontend Dependencies

Navigate back to the project root directory and install dependencies using `bun`.

\`\`\`bash
cd ..
bun install
\`\`\`

## Running the Application

You need to run both the backend server and the frontend application concurrently.

### 1. Start the Backend Server

Open a new terminal, navigate to the `server` directory, and start the server:

\`\`\`bash
cd server
bun start
\`\`\`
The backend server will run on `http://localhost:3001`.

### 2. Start the Frontend Application

Open another terminal, navigate to the project root directory, and start the frontend development server:

\`\`\`bash
cd ..
bun dev
\`\`\`
The frontend application will open in your browser (usually `http://localhost:5173` or similar).

## Usage

1.  Open the frontend application in your browser.
2.  Click the "Choose File" button to select a PDF resume.
3.  Click the "Upload PDF" button.
4.  The extracted skills, estimated experience, and a raw text preview will be displayed on the page.
5.  You can also click "Download JSON" to save the full extracted data as a JSON file.
