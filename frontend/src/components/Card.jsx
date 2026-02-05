import React from "react";
import { Link } from "react-router-dom";
import {
  MdLocationOn,
  MdWork,
  MdCalendarToday,
  MdCurrencyRupee,
} from "react-icons/md";

const Card = ({ data }) => {
  const {
    _id,
    jobTitle,
    companyName,
    companyLogo,
    minPrice,
    maxPrice,
    salaryType,
    jobLocation,
    employmentType,
    postingDate,
    description,
  } = data;

  const formatDate = (date) => {
    if (!date) return "Recently posted";
    return new Date(date).toLocaleDateString("en-IN", {
      day: "numeric",
      month: "short",
      year: "numeric",
    });
  };

  return (
    <section className="bg-white border rounded-xl p-6 shadow-sm hover:shadow-md transition">
      <div className="flex justify-between items-start gap-6">
        {/* LEFT SIDE */}
        <div className="flex gap-4">
          {/* Logo */}
          <div className="w-14 h-14 rounded-md bg-gray-100 flex items-center justify-center overflow-hidden">
            {companyLogo ? (
              <img
                src={companyLogo}
                alt={companyName}
                className="w-full h-full object-contain"
                onError={(e) => {
                  e.target.style.display = "none";
                }}
              />
            ) : (
              <span className="text-xl font-bold text-gray-500">
                {companyName?.charAt(0)}
              </span>
            )}
          </div>

          {/* Job Info */}
          <div>
            <h3 className="text-lg font-semibold text-gray-900">{jobTitle}</h3>
            <p className="text-gray-600">{companyName}</p>

           
            <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600">
              <span className="flex items-center gap-1">
                <MdLocationOn className="text-blue-600" />
                {jobLocation}
              </span>

              <span className="flex items-center gap-1">
                <MdWork className="text-purple-600" />
                {employmentType}
              </span>

              <span className="flex items-center gap-1">
                <MdCalendarToday />
                {formatDate(postingDate)}
              </span>
            </div>

            {/* Salary */}
            {(minPrice || maxPrice) && (
              <div className="mt-3 text-green-700 font-semibold flex items-center gap-1">
                <MdCurrencyRupee />
                {minPrice} - {maxPrice} {salaryType || "LPA"}
              </div>
            )}

            {/* Description */}
            {description && (
              <p className="text-gray-600 text-sm mt-3 line-clamp-2">
                {description}
              </p>
            )}
          </div>
        </div>

        {/* RIGHT SIDE */}
        <div className="flex flex-col gap-3 items-end">
          <Link
            to={`/job/${_id}`}
            className="text-blue-600 font-medium hover:underline"
          >
            View Details →
          </Link>

        </div>
      </div>
    </section>
  );
};

export default Card;
