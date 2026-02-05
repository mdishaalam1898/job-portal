import React from "react";
import InputField from "../components/InputField";

const EmploymentType = ({ handleChange }) => {
  return (
    <div className="mb-8">
      <h4 className="text-lg font-medium mb-4 text-gray-800">Employment Type</h4>

      <div className="space-y-3">
      
        <label className="flex items-center cursor-pointer hover:text-blue-600 transition">
          <input
            type="radio"
            name="employment"
            value=""
            onChange={handleChange}
            defaultChecked
            className="mr-3 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-gray-700">All</span>
        </label>

        {/* Employment types*/}
        <InputField
          handleChange={handleChange}
          value="Full-time"
          title="Full-time"
          name="employment"
        />
        <InputField
          handleChange={handleChange}
          value="Remote"
          title="Remote"
          name="employment"
        />
      </div>
    </div>
  );
};

export default EmploymentType;