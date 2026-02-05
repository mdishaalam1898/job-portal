import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import PageHeader from "../components/PageHeader";
import { MdLocationOn, MdWork } from "react-icons/md";

const SalaryPage = () => {
  const [jobs, setJobs] = useState([]);
  const [searchText, setSearchText] = useState("");

  useEffect(() => {
    fetch("http://localhost:3000/api/jobs")
      .then((res) => res.json())
      .then((data) => setJobs(data))
      .catch((err) => console.error(err));
  }, []);

  const filteredJobs = jobs.filter((job) =>
    job.jobTitle.toLowerCase().includes(searchText.toLowerCase())
  );

  return (
    <div className="max-w-screen-2xl container mx-auto xl:px-24 px-4">
      <PageHeader title="Estimate Salary" path="salary" />

      {/* Search */}
      <div className="mt-6 mb-10 text-center">
        <input
          type="text"
          placeholder="Search by job title (e.g. Frontend Developer)"
          className="py-3 pl-4 border rounded-md focus:outline-none lg:w-6/12 w-full"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
      </div>

      {/* Salary Cards */}
      <div className="grid lg:grid-cols-3 md:grid-cols-2 gap-6 mb-20">
        {filteredJobs.length > 0 ? (
          filteredJobs.map((job) => (
            <div
              key={job._id}
              className="border rounded-xl p-6 bg-white hover:shadow-lg transition"
            >
              <h2 className="text-xl font-semibold text-gray-900">
                {job.jobTitle}
              </h2>

              <p className="text-gray-600 mt-1">
                {job.companyName}
              </p>

              <div className="flex items-center gap-4 text-sm text-gray-500 mt-2">
                <span className="flex items-center gap-1">
                  <MdLocationOn />
                  {job.jobLocation}
                </span>

                <span className="flex items-center gap-1">
                  <MdWork />
                  {job.employmentType}
                </span>
              </div>

              <p className="text-blue-600 font-bold text-lg mt-4">
                ₹{job.minPrice} – ₹{job.maxPrice}
                <span className="text-sm font-normal text-gray-500 ml-1">
                  / {job.salaryType}
                </span>
              </p>

              <p className="text-sm text-gray-500 mt-2">
                Experience: {job.experienceLevel}
              </p>

          
              <Link
                to={`/job/${job._id}`}
                className="inline-block mt-5 text-blue-600 font-medium hover:underline"
              >
                View Details →
              </Link>
            </div>
          ))
        ) : (
          <p className="text-center col-span-full text-gray-500 text-lg">
            No jobs match your search.
          </p>
        )}
      </div>
    </div>
  );
};

export default SalaryPage;
