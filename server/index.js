const express = require('express');
const cors = require('cors');
const multer = require('multer');
const { processResume } = require('./api'); // Import processResume

const app = express();
const port = 3001; // Choose a different port than the React app

// Set up multer for memory storage
const storage = multer.memoryStorage();
const upload = multer({
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/pdf') {
      cb(null, true);
    } else {
      cb(new Error('Only PDF files are allowed!'), false);
    }
  },
  limits: {
    fileSize: 5 * 1024 * 1024 // 5 MB file size limit
  }
});

app.use(cors());
app.use(express.json()); // For parsing application/json

app.get('/', (req, res) => {
  res.send('Resume parser backend is running!');
});

// PDF Upload Endpoint
app.post('/upload', upload.single('resume'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ message: 'No file uploaded.' });
  }

  try {
    const { extractedText } = await processResume(req.file.buffer);

    res.json({
      message: 'File uploaded and text extracted successfully!',
      fileName: req.file.originalname,
      fileSize: req.file.size,
      extractedText: extractedText,
    });
  } catch (error) {
    console.error('Error processing PDF:', error);
    res.status(500).json({ message: 'Error processing PDF file.' });
  }
});

// Error handling middleware for multer
app.use((err, req, res, next) => {
  if (err instanceof multer.MulterError) {
    if (err.code === 'LIMIT_FILE_SIZE') {
      return res.status(400).json({ message: 'File size too large. Max 5MB allowed.' });
    }
    return res.status(400).json({ message: err.message });
  } else if (err) {
    return res.status(400).json({ message: err.message });
  }
  next();
});


app.listen(port, () => {
  console.log(`Server listening at http://localhost:${port}`);
});
