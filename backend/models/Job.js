const mongoose = require("mongoose");

const jobSchema = new mongoose.Schema(
  {
    jobTitle: { type: String, required: true },
    companyName: { type: String, required: true },
    companyLogo: String,

    jobLocation: String,
    experienceLevel: String,
    employmentType: String,
    salaryType: String,
    minPrice: Number,
    maxPrice: Number,

    skills: [String],
    description: String,

    postingDate: Date, 
    postedBy: String,
  },
  { timestamps: true }
);


module.exports = mongoose.model("Job", jobSchema);
