const multer = require('multer');
const path = require('path');

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, 'uploads/');
  },
  filename: (req, file, cb) => {
    // Ex: cover-123456789.jpg
    cb(null, 'cover-' + Date.now() + path.extname(file.originalname));
  },
});

const fileFilter = (req, file, cb) => {
  const allowedTypes = /jpeg|jpg|png/;
  const ext = allowedTypes.test(path.extname(file.originalname).toLowerCase());
  const mime = allowedTypes.test(file.mimetype);

  if (ext && mime) {
    cb(null, true);
  } else {
    cb(new Error('Seules les images JPEG, JPG et PNG sont autorisées'));
  }
};

const upload = multer({
  storage,
  limits: { fileSize: 1024 * 1024 * 2 }, // max 2MB
  fileFilter,
});

module.exports = upload;