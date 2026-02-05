import React from 'react';

const InputField = ({ handleChange, value, title, name }) => {
  return (
    <label className="flex items-center cursor-pointer hover:text-blue-600 transition-colors">
      <input
        type="radio"
        name={name}
        value={value}
        onChange={handleChange}
        className="mr-3 h-4 w-4 text-blue-600 border-gray-300 rounded focus:ring-blue-500 focus:ring-2"
      />
      <span className="text-gray-700 select-none">{title}</span>
    </label>
  );
};

export default InputField;