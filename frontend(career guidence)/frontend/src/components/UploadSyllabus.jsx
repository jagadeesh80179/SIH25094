import React, { useState } from "react";

function UploadSyllabus({ onSubmit }) {
  const [syllabus, setSyllabus] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!syllabus.trim()) {
      alert("⚠ Please paste your syllabus first!");
      return;
    }
    onSubmit(syllabus);
  };

  return (
    <div className="max-w-md mx-auto p-6 border rounded-lg shadow bg-white">
      <h2 className="text-xl font-bold mb-4">Upload Syllabus</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={syllabus}
          onChange={(e) => setSyllabus(e.target.value)}
          placeholder="Paste syllabus text here..."
          className="w-full h-40 p-2 border rounded mb-4"
        />
        <button
          type="submit"
          className="w-full bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
        >
          Generate Quiz
        </button>
      </form>
    </div>
  );
}

export default UploadSyllabus;
