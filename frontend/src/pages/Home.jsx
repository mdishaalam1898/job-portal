import React, { useEffect, useState } from "react";
import Banner from "../components/Banner";
import Jobs from "../components/Jobs";
import Sidebar from "../sidebar/Sidebar";
import { useNavigate } from "react-router-dom";

import {
  FiMail,
  FiUploadCloud,
  FiCheckCircle,
  FiClock,
  FiTarget,
  FiUsers,
  FiBriefcase,
} from "react-icons/fi";

import useAuth from "../hooks/useAuth";

const Home = () => {
  // Filters
  const [selectedLocation, setSelectedLocation] = useState("");
  const [selectedSalary, setSelectedSalary] = useState("");
  const [selectedExperience, setSelectedExperience] = useState("");
  const [selectedEmployment, setSelectedEmployment] = useState("");

  // Resume upload
  const [resumeFile, setResumeFile] = useState(null);

  // Jobs & UI
  const [jobs, setJobs] = useState([]);
  const [query, setQuery] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 6;

  const { user } = useAuth();
  const navigate = useNavigate();

  // Fetching jobs from backend
  useEffect(() => {
    setIsLoading(true);
    fetch("http://localhost:3000/api/jobs")
      .then((res) => {
        if (!res.ok) throw new Error("Failed to fetch jobs");
        return res.json();
      })
      .then((data) => {
        setJobs(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  }, []);

  
  const handleInputChange = (e) => {
    setQuery(e.target.value);
    setCurrentPage(1);
  };

  const handleLocationChange = (e) => {
    setSelectedLocation(e.target.value);
    setCurrentPage(1);
  };

  const handleSalaryChange = (e) => {
    setSelectedSalary(e.target.value);
    setCurrentPage(1);
  };

  const handleExperienceChange = (e) => {
    setSelectedExperience(e.target.value);
    setCurrentPage(1);
  };

  const handleEmploymentChange = (e) => {
    setSelectedEmployment(e.target.value);
    setCurrentPage(1);
  };


  const filteredItems = jobs
    .filter((job) =>
      query ? job.jobTitle.toLowerCase().includes(query.toLowerCase()) : true
    )
    .filter((job) =>
      selectedLocation
        ? job.jobLocation.toLowerCase() === selectedLocation.toLowerCase()
        : true
    )
    .filter((job) => {
      if (!selectedSalary) return true;
      const jobMin = parseInt(job.minPrice);
      const jobMax = parseInt(job.maxPrice);

      if (selectedSalary === "35+") return jobMax >= 35;

      const [min, max] = selectedSalary.split("-").map(Number);
      return jobMax >= min && jobMin <= max;
    })
    .filter((job) =>
      selectedExperience ? job.experienceLevel === selectedExperience : true
    )
    .filter((job) =>
      selectedEmployment ? job.employmentType === selectedEmployment : true
    );

  const totalPages = Math.ceil(filteredItems.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedJobs = filteredItems.slice(
    startIndex,
    startIndex + itemsPerPage
  );

  const nextPage = () =>
    currentPage < totalPages && setCurrentPage(currentPage + 1);
  const prevPage = () => currentPage > 1 && setCurrentPage(currentPage - 1);

  // Resume upload handler
  const handleResumeAction = async () => {
    if (!user) {
      alert("Please login first to upload your resume.");
      navigate("/login");
      return;
    }
  
    if (!resumeFile) {
      alert("Please select a resume file first");
      return;
    }
  
    try {
      const token = await user.getIdToken();
  
      const formData = new FormData();
      formData.append("resume", resumeFile);
  
      const res = await fetch("http://localhost:3000/api/resume/upload", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${token}`,
        },
        body: formData,
      });
  
      const data = await res.json();
  
      if (!res.ok) {
        throw new Error(data.message);
      }
  
      alert("Resume uploaded successfully ✅");
      setResumeFile(null);
    } catch (error) {
      console.error(error);
      alert(error.message || "Resume upload failed ❌");
    }
  };
  

  return (
    <div>
      <Banner query={query} handleInputChange={handleInputChange} />

      <div className="bg-gray-50 py-12 px-4 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* Left Sidebar */}
          <div className="bg-white rounded-lg shadow-md p-6 h-fit">
            <Sidebar
              handleLocationChange={handleLocationChange}
              handleSalaryChange={handleSalaryChange}
              handleExperienceChange={handleExperienceChange}
              handleEmploymentChange={handleEmploymentChange}
            />
          </div>

          {/* Main Job Listings */}
          <div className="md:col-span-2 bg-white rounded-lg shadow-md">
            <div className="p-6 border-b border-gray-200">
              <h2 className="text-2xl font-bold text-gray-800">Job Listings</h2>
              <p className="text-gray-600 mt-1">
                {filteredItems.length} job
                {filteredItems.length !== 1 ? "s" : ""} found
              </p>
            </div>

            <div className="p-6 min-h-96">
              {isLoading ? (
                <div className="text-center py-20">
                  <p className="text-xl text-gray-600 mb-4">Loading jobs...</p>
                  <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-b-4 border-indigo-600 mx-auto"></div>
                </div>
              ) : filteredItems.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-2xl text-gray-600 font-medium">
                    No jobs found
                  </p>
                  <p className="text-gray-500 mt-4">
                    Try adjusting your search or filters.
                  </p>
                </div>
              ) : paginatedJobs.length === 0 ? (
                <div className="text-center py-20">
                  <p className="text-2xl text-gray-600 font-medium">
                    No jobs on this page
                  </p>
                </div>
              ) : (
                <>
                  <Jobs result={paginatedJobs} />

                  {/* Pagination */}
                  {totalPages > 1 && (
                    <div className="flex justify-center items-center gap-4 mt-10">
                      <button
                        onClick={prevPage}
                        disabled={currentPage === 1}
                        className="px-5 py-2 bg-gray-200 rounded-lg font-medium hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Previous
                      </button>

                      <span className="text-gray-700 font-medium">
                        Page {currentPage} of {totalPages}
                      </span>

                      <button
                        onClick={nextPage}
                        disabled={currentPage === totalPages}
                        className="px-5 py-2 bg-gray-200 rounded-lg font-medium hover:bg-gray-300 disabled:opacity-50 disabled:cursor-not-allowed"
                      >
                        Next
                      </button>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>

          {/* Right Sidebar */}
          <div className="bg-white rounded-lg shadow-md p-6 h-fit">
            {/* Job Search Tips */}
            <div className="mb-8">
              <h3 className="text-xl font-bold text-gray-800 mb-5 flex items-center gap-3">
                <FiTarget className="text-indigo-600 text-2xl" />
                Job Search Tips
              </h3>
              <ul className="space-y-4 text-gray-700">
                <li className="flex items-start gap-3">
                  <FiCheckCircle className="text-indigo-600 text-xl mt-0.5 flex-shrink-0" />
                  <span>
                    Tailor your resume to match the job description keywords
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <FiClock className="text-indigo-600 text-xl mt-0.5 flex-shrink-0" />
                  <span>Apply early — first applicants get more attention</span>
                </li>
                <li className="flex items-start gap-3">
                  <FiMail className="text-indigo-600 text-xl mt-0.5 flex-shrink-0" />
                  <span>Follow up with recruiters 1 week after applying</span>
                </li>
                <li className="flex items-start gap-3">
                  <FiUsers className="text-indigo-600 text-xl mt-0.5 flex-shrink-0" />
                  <span>
                    Research the company culture and recent news before
                    interviews
                  </span>
                </li>
                <li className="flex items-start gap-3">
                  <FiBriefcase className="text-indigo-600 text-xl mt-0.5 flex-shrink-0" />
                  <span>Build a strong LinkedIn profile and stay active</span>
                </li>
              </ul>
            </div>

            {/* Newsletter Signup */}
            <div className="mb-8 pt-8 border-t border-gray-200">
              <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-3">
                <FiMail className="text-indigo-600 text-xl" />
                Get New Jobs Daily
              </h4>
              <p className="text-gray-600 text-sm mb-4">
                Receive job alerts matching your search directly to your email.
              </p>
              <div className="flex flex-col gap-3">
                <input
                  type="email"
                  placeholder="Enter your email"
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
                />
                <button className="w-full bg-indigo-600 text-white font-medium py-3 rounded-lg hover:bg-indigo-700 transition shadow-md flex items-center justify-center gap-2">
                  <FiMail className="text-lg" />
                  Subscribe Now
                </button>
              </div>
              <p className="text-xs text-gray-500 mt-3 text-center">
                We respect your privacy. Unsubscribe anytime.
              </p>
            </div>

            {/* Resume Upload */}
            <div className="pt-8 border-t border-gray-200">
              <h4 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-3">
                <FiUploadCloud className="text-indigo-600 text-xl" />
                Upload Your Resume
              </h4>
              <p className="text-gray-600 text-sm mb-4">
                Let recruiters find you! Upload your resume and increase your
                chances.
              </p>

              <div className="flex flex-col gap-3">
                <label className="flex flex-col items-center justify-center w-full px-4 py-8 border-2 border-dashed border-gray-300 rounded-lg cursor-pointer hover:border-indigo-500 hover:bg-indigo-50 transition bg-gray-50">
                  <FiUploadCloud className="h-12 w-12 text-gray-400 mb-3" />
                  <p className="text-sm text-gray-600 text-center">
                    <span className="font-medium text-indigo-600">
                      Click to upload
                    </span>{" "}
                    or drag and drop
                  </p>
                  <p className="text-xs text-gray-500 mt-1">
                    PDF, DOC, DOCX up to 10MB
                  </p>
                  <input
                    type="file"
                    className="hidden"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => setResumeFile(e.target.files[0] || null)}
                  />
                </label>

                <button
                  onClick={handleResumeAction}
                  className="w-full bg-green-600 text-white font-medium py-3 rounded-lg hover:bg-green-700 transition shadow-md flex items-center justify-center gap-2"
                >
                  <FiUploadCloud className="text-lg" />
                  Upload Resume
                </button>
              </div>

              <p className="text-xs text-gray-500 mt-3 text-center">
                Your resume will be visible to recruiters
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
