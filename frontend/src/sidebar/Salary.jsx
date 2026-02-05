import React from 'react';
import InputField from '../components/InputField';

const Salary = ({ handleChange }) => {
  return (
    <div className="mb-8">
      <h4 className="text-lg font-medium mb-4 text-gray-800">Salary Range (LPA)</h4>

      <div className="space-y-3">
      
        <label className="flex items-center cursor-pointer hover:text-blue-600 transition">
          <input
            type="radio"
            name="salary"
            value=""
            onChange={handleChange}
            defaultChecked
            className="mr-3 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500"
          />
          <span className="text-gray-700">All</span>
        </label>

        {/* Salary ranges  */}
        <InputField handleChange={handleChange} value="0-5" title="0 - 5 LPA" name="salary" />
        <InputField handleChange={handleChange} value="5-10" title="5 - 10 LPA" name="salary" />
        <InputField handleChange={handleChange} value="10-20" title="10 - 20 LPA" name="salary" />
        <InputField handleChange={handleChange} value="20-30" title="20 - 30 LPA" name="salary" />
        <InputField handleChange={handleChange} value="30+" title="30+ LPA" name="salary" />
      </div>
    </div>
  );
};

export default Salary;