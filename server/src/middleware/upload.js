// server/src/middleware/upload.js
const multer = require("multer");
const path = require("path");
const fs = require("fs");

// Store uploads inside server/uploads
const uploadDir = path.join(__dirname, "..", "uploads");

if (!fs.existsSync(uploadDir)) {
    fs.mkdirSync(uploadDir, { recursive: true });
}

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, uploadDir);
    },
    filename: (req, file, cb) => {
        const unique = Date.now() + "-" + Math.round(Math.random() * 1e9);
        const ext = path.extname(file.originalname) || ".mp4";
        cb(null, unique + ext);
    },
});

const upload = multer({ storage });

module.exports = upload;
