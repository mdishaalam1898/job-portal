import React from 'react';
import Card from './Card';

const Jobs = ({ result }) => {
  if (!result || result.length === 0) {
    return <p className="text-center text-gray-500 py-10">No jobs found.</p>;
  }

  return (
    <div className="grid gap-6">
      {result.map((data, i) => (
        <Card key={data._id || i} data={data} />
      ))}
    </div>
  );
};

export default Jobs;