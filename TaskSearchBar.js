import React, { useState } from "react";

export const TaskSearchBar = ({ onSearch }) => {
  const [title, setTitle] = useState("");
  const [skills, setSkills] = useState("");
  const [location, setLocation] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    onSearch({ title, skills, location });
  };

  return (
    <form onSubmit={handleSubmit} className="card p-5 mb-6">
      <h3 className="text-lg font-semibold text-gray-900 mb-4">Search jobs</h3>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <input
          className="input-field"
          placeholder="Job title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input
          className="input-field"
          placeholder="Skills (comma separated)"
          value={skills}
          onChange={(e) => setSkills(e.target.value)}
        />
        <input
          className="input-field"
          placeholder="Location"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        <button type="submit" className="btn-primary min-h-[48px]">
          Search
        </button>
      </div>
    </form>
  );
};
