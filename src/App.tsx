import { useState } from 'react';
import './App.css';

function App() {
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'loading' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState<string>('');
  const [responseData, setResponseData] = useState<any>(null); // To store the backend response

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files && event.target.files[0]) {
      setSelectedFile(event.target.files[0]);
      setMessage('');
      setResponseData(null); // Clear previous response
    } else {
      setSelectedFile(null);
      setMessage('Please select a file.');
    }
  };

  const handleDownloadJson = () => {
    if (responseData) {
      const jsonString = JSON.stringify(responseData, null, 2);
      const blob = new Blob([jsonString], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = 'resume_data.json';
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    }
  };

  const handleUpload = async () => {
    if (!selectedFile) {
      setMessage('No file selected for upload.');
      return;
    }

    setUploadStatus('loading');
    setMessage('Uploading and processing...');

    const formData = new FormData();
    formData.append('resume', selectedFile); // 'resume' must match the field name in multer

    try {
      const response = await fetch('http://localhost:3001/upload', {
        method: 'POST',
        body: formData,
      });

      const data = await response.json();

      if (response.ok) {
        setUploadStatus('success');
        setMessage(data.message || 'File uploaded successfully!');
        setResponseData(data);
      } else {
        setUploadStatus('error');
        setMessage(data.message || 'Error uploading file.');
        setResponseData(null);
      }
    } catch (error) {
      setUploadStatus('error');
      setMessage('Network error or server unavailable.');
      console.error('Upload error:', error);
      setResponseData(null);
    }
  };

  return (
    <div className="App">
      <h1>Resume Parser</h1>
      <div className="card">
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          disabled={uploadStatus === 'loading'}
        />
        <button onClick={handleUpload} disabled={!selectedFile || uploadStatus === 'loading'}>
          {uploadStatus === 'loading' ? 'Uploading...' : 'Upload PDF'}
        </button>
        {message && <p className={`message ${uploadStatus}`}>{message}</p>}

        {responseData && (
          <div className="results-container">
            <h2>Extraction Results:</h2>
            <p><strong>File Name:</strong> {responseData.fileName}</p>
            <p><strong>File Size:</strong> {responseData.fileSize} bytes</p>
            {responseData.skills && responseData.skills.length > 0 && (
              <>
                <h3>Skills:</h3>
                <ul>
                  {responseData.skills.map((skill: string, index: number) => (
                    <li key={index}>{skill}</li>
                  ))}
                </ul>
              </>
            )}
            {responseData.experience && (
              <p><strong>Experience:</strong> {responseData.experience}</p>
            )}
            {responseData.extractedText && (
              <>
                <h3>Raw Text Preview:</h3>
                <p className="raw-text-preview">{responseData.extractedText.substring(0, 500)}...</p>
              </>
            )}
            <button onClick={handleDownloadJson} className="download-button">
              Download JSON
            </button>
            <pre className="json-output">{JSON.stringify(responseData, null, 2)}</pre>
          </div>
        )}
      </div>
    </div>
  );
}

export default App;
