const express = require("express");
const multer = require("multer");
const path = require("path");
const fs = require("fs");
const firebaseAuth = require("../middleware/firebaseAuth");
const User = require("../models/User");

const router = express.Router();

const uploadDir = path.join(__dirname, "..", "uploads", "resumes");

if (!fs.existsSync(uploadDir)) {
  fs.mkdirSync(uploadDir, { recursive: true });
}

/* ---------- Multer Config ---------- */
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(
      null,
      `${req.user.uid}-${Date.now()}${path.extname(file.originalname)}`
    );
  },
});

const upload = multer({
  storage,
  limits: { fileSize: 10 * 1024 * 1024 }, 
  fileFilter: (req, file, cb) => {
    const allowed = /pdf|doc|docx/;
    const ext = allowed.test(
      path.extname(file.originalname).toLowerCase()
    );

    if (!ext) {
      return cb(new Error("Only PDF, DOC, DOCX allowed"));
    }

    cb(null, true);
  },
});

/* ---------- Upload Resume ---------- */
router.post(
  "/upload",
  firebaseAuth,
  upload.single("resume"),
  async (req, res) => {
    try {
      if (!req.file) {
        return res.status(400).json({ message: "No file uploaded" });
      }

      const resumeUrl = `/uploads/resumes/${req.file.filename}`;

      const user = await User.findOneAndUpdate(
        { uid: req.user.uid },
        { resumeUrl },
        { new: true, upsert: true }
      );

      res.status(200).json({
        message: "Resume uploaded successfully",
        resumeUrl: user.resumeUrl,
      });
    } catch (err) {
      console.error(err);
      res.status(500).json({ message: "Resume upload failed" });
    }
  }
);

module.exports = router;
