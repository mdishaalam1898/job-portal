import React from 'react';
import Location from './Location';
import Salary from './Salary';
import Experience from './Experience';
import EmploymentType from './EmploymentType';

const Sidebar = ({ handleLocationChange, handleSalaryChange,  handleExperienceChange, handleEmploymentChange }) => {
  return (
    <div>
      <Location handleChange={handleLocationChange} />
      <Salary handleChange={handleSalaryChange} />
      <Experience handleChange={handleExperienceChange}/>
      <EmploymentType handleChange ={handleEmploymentChange} />
    </div>
  );
};

export default Sidebar;