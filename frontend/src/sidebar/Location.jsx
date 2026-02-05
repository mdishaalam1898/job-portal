import React from "react";
import InputField from "../components/InputField";

const Location = ({ handleChange }) => {
  return (
    <div className="mb-8">
      <h4 className="text-lg font-medium mb-4 text-gray-800">Location</h4>

      <div className="space-y-3">
        <label className="flex items-center cursor-pointer hover:text-blue-600 transition">
          <input
            type="radio"
            name="location"
            value=""
            onChange={handleChange}
            defaultChecked
            className="mr-3 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-gray-700">All</span>
        </label>

        <InputField
          handleChange={handleChange}
          value="Bengaluru"
          title="Bengaluru"
          name="location"
        />
        <InputField
          handleChange={handleChange}
          value="Mumbai"
          title="Mumbai"
          name="location"
        />
        <InputField
          handleChange={handleChange}
          value="Hyderabad"
          title="Hyderabad"
          name="location"
        />
        <InputField
          handleChange={handleChange}
          value="Gurugram"
          title="Gurugram"
          name="location"
        />
        <InputField
          handleChange={handleChange}
          value="Noida"
          title="Noida"
          name="location"
        />
        <InputField
          handleChange={handleChange}
          value="Chennai"
          title="Chennai"
          name="location"
        />
        <InputField
          handleChange={handleChange}
          value="Remote"
          title="Remote"
          name="location"
        />
      </div>
    </div>
  );
};

export default Location;
