// server/middleware/upload.js
const multer = require('multer');
const fs = require('fs');
const path = require('path');

// Ensure 'uploads' directory exists
const uploadDir = path.join(__dirname, '..', 'uploads');
if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir);
}

// Store files in the 'uploads' directory
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    // Use user ID and timestamp to create a unique filename
    const userId = req.user ? req.user.id : 'anonymous'; 
    const ext = path.extname(file.originalname);
    cb(null, `${userId}-${Date.now()}${ext}`);
  }
});

// File filter to ONLY allow JPEGs/PNGs
const fileFilter = (req, file, cb) => {
  if (file.mimetype === 'image/jpeg' || file.mimetype === 'image/png') {
    cb(null, true);
  } else {
    cb(new Error('Only JPEG and PNG images are allowed!'), false); 
  }
};

const upload = multer({ 
  storage: storage,
  fileFilter: fileFilter,
  limits: {
      fileSize: 1024 * 1024 * 5 // 5MB limit
  }
});

// Middleware to wrap Multer and enforce Clothing Type Check
const uploadAndValidate = (fieldName) => (req, res, next) => {
    // 1. Run Multer
    upload.single(fieldName)(req, res, (err) => {
        if (err instanceof multer.MulterError) {
             return res.status(400).json({ msg: `Multer Error: ${err.message}` });
        } else if (err) {
            return res.status(400).json({ msg: err.message });
        }
        
        if (!req.file) {
            return res.status(400).json({ msg: "No file uploaded." });
        }

        // 2. Category Validation
        const allowedTypes = ['Shirt', 'T-shirt', 'Jeans', 'Pants'];
        const uploadedType = req.body.type; // Type is sent from the client form
        
        if (!uploadedType || !allowedTypes.includes(uploadedType)) {
            // Remove the file if validation fails
            fs.unlinkSync(req.file.path); 
            return res.status(400).json({ msg: 'Invalid or missing clothing type. Must be Shirt, T-shirt, Jeans, or Pants.' });
        }

        // 3. Simplified Color Extraction (Placeholder)
        // In a real app, this would be an API call or ML processing.
        // We'll use a placeholder value that the client sends or a default.
        req.body.color = req.body.color || "Neutral Gray"; 
        
        next();
    });
};

module.exports = uploadAndValidate;