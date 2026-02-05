const express = require("express");
const firebaseAuth = require("../middleware/firebaseAuth");
const Job = require("../models/Job");

const router = express.Router();

/* ---------------- POST JOB  ---------------- */
router.post("/", firebaseAuth, async (req, res) => {
  try {
    const job = await Job.create({
      ...req.body,
      postedBy: req.user.uid,
    });

    res.status(201).json(job);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ---------------- GET MY JOBS ---------------- */
router.get("/my", firebaseAuth, async (req, res) => {
  try {
    const jobs = await Job.find({ postedBy: req.user.uid });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

/* ---------------- GET ALL JOBS  ---------------- */
router.get("/", async (req, res) => {
  const jobs = await Job.find().sort({ createdAt: -1 });
  res.json(jobs);
});

/* ---------------- GET SINGLE JOB ---------------- */
router.get("/:id", async (req, res) => {
  const job = await Job.findById(req.params.id);
  res.json(job);
});

/* ---------------- UPDATE JOB ---------------- */
router.put("/:id", firebaseAuth, async (req, res) => {
  const job = await Job.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
  });
  res.json(job);
});

/* ---------------- DELETE JOB ---------------- */
router.delete("/:id", firebaseAuth, async (req, res) => {
  await Job.findByIdAndDelete(req.params.id);
  res.json({ message: "Job deleted" });
});

module.exports = router;
