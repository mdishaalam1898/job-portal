import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import { auth } from "../firebase/firebase.config";
import {
  MdLocationOn,
  MdWork,
  MdCurrencyRupee,
  MdCalendarToday,
} from "react-icons/md";

const JobDetails = () => {
  const { id } = useParams();
  const [job, setJob] = useState(null);
  const [loading, setLoading] = useState(true);
 
  useEffect(() => {
    fetch(`http://localhost:3000/api/jobs/${id}`)
      .then((res) => res.json())
      .then((data) => {
        setJob(data);
        setLoading(false);
      });
  }, [id]);

  if (loading) {
    return <p className="text-center mt-10">Loading job details...</p>;
  }

  if (!job?._id) {
    return <p className="text-center mt-10">Job not found</p>;
  }

  const formatDate = (date) => {
    if (!date) return "Recently posted";
    const d = new Date(date);
    return isNaN(d.getTime()) ? "Recently posted" : d.toLocaleDateString();
  };

  const applyJob = async () => {
    if (!auth.currentUser) {
      alert("Please login first");
      return;
    }

    const resume = document.getElementById("resume").files[0];
    if (!resume) {
      alert("Upload resume first");
      return;
    }

    const token = await auth.currentUser.getIdToken();

    const formData = new FormData();
    formData.append("resume", resume);

    const res = await fetch(
      `http://localhost:3000/api/applications/${job._id}`,
      {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      }
    );
    
    if (!res.ok) {
      const text = await res.text();
      alert(text);
      return;
    }
    
    const data = await res.json();
    alert(data.message);
    
  }
  return (
    <div className="max-w-screen-xl mx-auto px-4 py-10">
      <div className="bg-white rounded-xl border p-8 shadow-sm">
        {/* Header */}
        <div className="flex gap-6 items-start mb-8">
          <div className="w-20 h-20 bg-gray-100 rounded-lg border flex items-center justify-center">
            {job.companyLogo ? (
              <img src={job.companyLogo} alt={job.companyName} />
            ) : (
              <span className="text-3xl font-bold text-gray-400">
                {job.companyName?.charAt(0)}
              </span>
            )}
          </div>

          <div>
            <h1 className="text-2xl font-bold text-gray-900">{job.jobTitle}</h1>
            <p className="text-lg text-gray-600">{job.companyName}</p>

            <div className="flex flex-wrap gap-4 text-sm text-gray-600 mt-3">
              <span className="flex items-center gap-1">
                <MdLocationOn className="text-blue-600" />
                {job.jobLocation}
              </span>

              <span className="flex items-center gap-1">
                <MdWork className="text-purple-600" />
                {job.employmentType}
              </span>

              <span className="flex items-center gap-1">
                <MdCalendarToday className="text-green-600" />
                {formatDate(job.postingDate)}
              </span>
            </div>
          </div>
        </div>

        {/* Salary */}
        <div className="mb-6 text-lg font-semibold text-green-700 flex items-center gap-2">
          <MdCurrencyRupee />
          {job.minPrice} - {job.maxPrice} ({job.salaryType})
        </div>

        {/* Skills */}
        {job.skills?.length > 0 && (
          <div className="mb-6">
            <h3 className="font-semibold mb-2">Required Skills</h3>
            <div className="flex flex-wrap gap-2">
              {job.skills.map((skill, index) => (
                <span
                  key={index}
                  className="bg-gray-100 px-3 py-1 rounded text-sm"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        )}

        {/* Description */}
        <div className="mb-8">
          <h3 className="font-semibold mb-2">Job Description</h3>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">
            {job.description}
          </p>
        </div>

        {/* Apply */}

        <div className="mt-8 border-t pt-6">
          <h3 className="text-lg font-semibold mb-4">Apply for this job</h3>

          <div className="flex flex-col md:flex-row items-center gap-4">
            {/* File Upload */}
            <label className="w-full md:w-auto flex items-center justify-between px-4 py-3 border rounded-lg cursor-pointer hover:border-blue-500 transition">
              <span className="text-gray-600 text-sm truncate">
                Upload Resume (PDF / DOC)
              </span>
              <input
                type="file"
                id="resume"
                accept=".pdf,.doc,.docx"
                className="hidden"
              />
            </label>

            {/* Apply Button */}
            <button
              onClick={applyJob}
              className="w-full md:w-auto bg-blue-600 text-white px-8 py-3 rounded-lg font-medium hover:bg-blue-700 transition"
            >
              Apply Now
            </button>
          </div>

          <p className="text-sm text-gray-500 mt-2">
            You must be logged in to apply.
          </p>
        </div>
      </div>
    </div>
  );
};

export default JobDetails;
