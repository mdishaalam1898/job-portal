import React from "react";
import InputField from "../components/InputField";

const Experience = ({ handleChange }) => {
  return (
    <div className="mb-8">
      <h4 className="text-lg font-medium mb-4 text-gray-800">
        Experience Level
      </h4>

      <div className="space-y-3">
      
        <label className="flex items-center cursor-pointer hover:text-blue-600 transition">
          <input
            type="radio"
            name="experience"
            value=""
            onChange={handleChange}
            defaultChecked
            className="mr-3 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-gray-700">All</span>
        </label>

        {/* Experience levels  */}
        <InputField
          handleChange={handleChange}
          value="Entry-level"
          title="Entry-level"
          name="experience"
        />
        <InputField
          handleChange={handleChange}
          value="Mid-level"
          title="Mid-level"
          name="experience"
        />
        <InputField
          handleChange={handleChange}
          value="Senior"
          title="Senior"
          name="experience"
        />
        <InputField
          handleChange={handleChange}
          value="Executive"
          title="Executive"
          name="experience"
        />
      </div>
    </div>
  );
};

export default Experience;
