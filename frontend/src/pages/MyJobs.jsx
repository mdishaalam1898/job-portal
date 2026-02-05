import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { auth } from "../firebase/firebase.config";

const MyJobs = () => {
  const navigate = useNavigate();

  const [jobs, setJobs] = useState([]);
  const [filteredJobs, setFilteredJobs] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [searchText, setSearchText] = useState("");

  /* ---------------- FETCH JOBS ---------------- */
  useEffect(() => {
    setIsLoading(true);

    fetch("http://localhost:3000/api/jobs")
      .then((res) => res.json())
      .then((data) => {
        setJobs(data);
        setFilteredJobs(data);
        setIsLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setIsLoading(false);
      });
  }, []);

  /* ---------------- SEARCH ---------------- */
  useEffect(() => {
    const filtered = jobs.filter((job) =>
      job.jobTitle?.toLowerCase().includes(searchText.toLowerCase())
    );
    setFilteredJobs(filtered);
  }, [searchText, jobs]);

  /* ---------------- DELETE JOB ---------------- */
  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this job?")) return;

    if (!auth.currentUser) {
      alert("Please login first");
      return;
    }

    try {
      const token = await auth.currentUser.getIdToken();

      const res = await fetch(`http://localhost:3000/api/jobs/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Delete failed");
        return;
      }

      // Update UI instantly
      setJobs((prev) => prev.filter((job) => job._id !== id));
      setFilteredJobs((prev) => prev.filter((job) => job._id !== id));
    } catch (err) {
      console.error(err);
      alert("Something went wrong");
    }
  };

  return (
    <div className="max-w-screen-2xl container mx-auto xl:px-24 px-4">
      <div className="min-h-[70vh] pt-16">

        <h1 className="text-3xl font-bold mb-8 text-center">All Jobs</h1>

        {/* Search */}
        <div className="flex justify-center mb-8">
          <input
            type="text"
            placeholder="Search by job title"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            className="border px-4 py-2 w-full max-w-md rounded-md"
          />
        </div>

        {/* Table */}
        <div className="bg-white rounded-lg shadow overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs uppercase bg-gray-100">
              <tr>
                <th className="px-6 py-3">#</th>
                <th className="px-6 py-3">Title</th>
                <th className="px-6 py-3">Company</th>
                <th className="px-6 py-3">Salary</th>
                <th className="px-6 py-3">Type</th>
                <th className="px-6 py-3 text-center">Edit</th>
                <th className="px-6 py-3 text-center">Delete</th>
              </tr>
            </thead>

            <tbody>
              {isLoading ? (
                <tr>
                  <td colSpan="7" className="text-center py-10">
                    Loading...
                  </td>
                </tr>
              ) : filteredJobs.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-10">
                    No jobs found
                  </td>
                </tr>
              ) : (
                filteredJobs.map((job, index) => (
                  <tr key={job._id} className="border-b hover:bg-gray-50">
                    <td className="px-6 py-4">{index + 1}</td>
                    <td className="px-6 py-4 font-medium">
                      {job.jobTitle}
                    </td>
                    <td className="px-6 py-4">{job.companyName}</td>
                    <td className="px-6 py-4">
                      {job.minPrice} - {job.maxPrice} {job.salaryType}
                    </td>
                    <td className="px-6 py-4">{job.employmentType}</td>

                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => navigate(`/edit-job/${job._id}`)}
                        className="text-blue-600 hover:underline"
                      >
                        Edit
                      </button>
                    </td>

                    <td className="px-6 py-4 text-center">
                      <button
                        onClick={() => handleDelete(job._id)}
                        className="bg-red-600 text-white px-4 py-1 rounded hover:bg-red-700"
                      >
                        Delete
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>

      </div>
    </div>
  );
};

export default MyJobs;
