const express = require("express");
const multer = require("multer");
const path = require("path");
const firebaseAuth = require("../middleware/firebaseAuth");
const Application = require("../models/Application");
const Job = require("../models/Job");

const router = express.Router();

/* Multer */
const storage = multer.diskStorage({
  destination: "uploads/resumes",
  filename: (req, file, cb) => {
    cb(null, `${req.user.uid}-${Date.now()}${path.extname(file.originalname)}`);
  },
});

const upload = multer({ storage });

/* APPLY JOB */
router.post(
  "/:jobId",
  firebaseAuth,
  upload.single("resume"),
  async (req, res) => {
    if (!req.file) {
      return res.status(400).json({ message: "Resume required" });
    }

    const job = await Job.findById(req.params.jobId);
    if (!job) {
      return res.status(404).json({ message: "Job not found" });
    }

    const exists = await Application.findOne({
      jobId: job._id,
      userId: req.user.uid,
    });

    if (exists) {
      return res.status(400).json({ message: "Already applied" });
    }

    const application = await Application.create({
      userId: req.user.uid,
      email: req.user.email,
      jobId: job._id,
      resumeUrl: `/uploads/resumes/${req.file.filename}`,
      status: "applied",
    });
    

    res.json({ message: "Applied successfully", application });
  }
);

/* GET MY APPLICATIONS */
router.get("/my", firebaseAuth, async (req, res) => {
  try {
    const applications = await Application.find({
      userId: req.user.uid,
    }).populate("jobId");

    res.json(applications);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
