import React, { useEffect, useState } from "react";
import PageHeader from "../components/PageHeader";
import { auth } from "../firebase/firebase.config";

const MyApplications = () => {
  const [applications, setApplications] = useState([]);

  useEffect(() => {
    if (!auth.currentUser) return;

    const fetchApplications = async () => {
      const token = await auth.currentUser.getIdToken();

      const res = await fetch("http://localhost:3000/api/applications/my", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await res.json();
      setApplications(data);
    };

    fetchApplications();
  }, []);

  const statusColor = (status) => {
    switch (status) {
      case "applied":
        return "bg-yellow-100 text-yellow-700";
      case "shortlisted":
        return "bg-green-100 text-green-700";
      case "rejected":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <PageHeader
        title="My Applications"
        subtitle="Track the status of jobs you applied for"
        path="my-applications"
      />

      <div className="bg-white rounded-xl shadow overflow-x-auto">
        <table className="w-full text-sm">
          <thead className="bg-gray-100 text-left">
            <tr>
              <th className="px-6 py-3">Job</th>
              <th className="px-6 py-3">Company</th>
              <th className="px-6 py-3">Applied On</th>
              <th className="px-6 py-3">Status</th>
            </tr>
          </thead>

          <tbody>
            {applications.length === 0 ? (
              <tr>
                <td colSpan="4" className="text-center py-10">
                  No applications yet
                </td>
              </tr>
            ) : (
              applications.map((app) => (
                <tr key={app._id} className="border-t">
                  <td className="px-6 py-4 font-medium">
                    {app.jobId?.jobTitle}
                  </td>

                  <td className="px-6 py-4">{app.jobId?.companyName}</td>

                  <td className="px-6 py-4">
                    {new Date(app.createdAt).toDateString()}
                  </td>
                  <td className="px-6 py-4">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-medium ${statusColor(
                        app.status
                      )}`}
                    >
                      {app.status}
                    </span>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default MyApplications;
