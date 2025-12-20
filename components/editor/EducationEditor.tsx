"use client";

import { useResumeStore } from "@/lib/store/resumeStore";
import { useState } from "react";
import { FiPlus, FiTrash2 } from "react-icons/fi";

export default function EducationEditor() {
  const { resumeData, addEducation, updateEducation, deleteEducation } =
    useResumeStore();
  const [newEdu, setNewEdu] = useState({
    institution: "",
    degree: "",
    field: "",
    location: "",
    startDate: "",
    graduationDate: "",
    gpa: "",
  });

  const handleAddEducation = () => {
    if (newEdu.institution && newEdu.degree) {
      addEducation({
        id: Date.now().toString(),
        ...newEdu,
      });
      setNewEdu({
        institution: "",
        degree: "",
        field: "",
        location: "",
        startDate: "",
        graduationDate: "",
        gpa: "",
      });
    }
  };

  return (
    <div className="relative">
      {/* Glowing Card Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-indigo-600 to-blue-600 rounded-2xl blur opacity-20"></div>

      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-indigo-500 to-blue-500 rounded-xl flex items-center justify-center shadow-lg">
            <svg
              className="w-5 h-5 text-white"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 14l9-5-9-5-9 5 9 5z"
              />
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 14l9-5-9-5-9 5 9 5zm0 0l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.078 12.078 0 01.665-6.479L12 14z"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Education
            </h4>
            {resumeData.education.length > 0 &&
              resumeData.education.some((edu) => edu.id !== "1") && (
                <p className="text-xs text-green-400 flex items-center gap-1 mt-1">
                  <svg
                    className="w-3 h-3"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                  {resumeData.education.length} education(s) imported
                </p>
              )}
          </div>
        </div>

        <div className="space-y-6">
          {/* Existing Education */}
          {resumeData.education.map((edu) => (
            <div
              key={edu.id}
              className="border border-white/30 rounded-xl p-5 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-200"
            >
              <div className="flex justify-between items-start mb-4">
                <div className="flex-1 grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={edu.institution}
                    onChange={(e) =>
                      updateEducation(edu.id, { institution: e.target.value })
                    }
                    placeholder="Institution Name"
                    className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                  />
                  <input
                    type="text"
                    value={edu.degree}
                    onChange={(e) =>
                      updateEducation(edu.id, { degree: e.target.value })
                    }
                    placeholder="Degree"
                    className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                  />
                </div>
                <button
                  onClick={() => deleteEducation(edu.id)}
                  className="ml-3 p-2 text-red-400 hover:text-red-300 hover:bg-red-500/20 rounded-xl transition-all duration-200 backdrop-blur-sm"
                >
                  <FiTrash2 />
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <input
                  type="text"
                  value={edu.field}
                  onChange={(e) =>
                    updateEducation(edu.id, { field: e.target.value })
                  }
                  placeholder="Field of Study"
                  className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                />
                <input
                  type="text"
                  value={edu.location || ""}
                  onChange={(e) =>
                    updateEducation(edu.id, { location: e.target.value })
                  }
                  placeholder="Location"
                  className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                />
              </div>

              <div className="grid grid-cols-3 gap-3">
                <input
                  type="date"
                  value={edu.startDate}
                  onChange={(e) =>
                    updateEducation(edu.id, { startDate: e.target.value })
                  }
                  placeholder="Start Date"
                  className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                />
                <input
                  type="date"
                  value={edu.graduationDate}
                  onChange={(e) =>
                    updateEducation(edu.id, { graduationDate: e.target.value })
                  }
                  placeholder="Graduation Date"
                  className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                />
                <input
                  type="text"
                  value={edu.gpa || ""}
                  onChange={(e) =>
                    updateEducation(edu.id, { gpa: e.target.value })
                  }
                  placeholder="GPA (optional)"
                  className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                />
              </div>
            </div>
          ))}

          {/* Add New Education */}
          <div className="border border-dashed border-white/30 rounded-xl p-6 bg-white/5 backdrop-blur-sm hover:bg-white/10 transition-all duration-200">
            <h5 className="text-sm font-medium text-gray-200 mb-4">
              Add New Education
            </h5>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <input
                type="text"
                value={newEdu.institution}
                onChange={(e) =>
                  setNewEdu({ ...newEdu, institution: e.target.value })
                }
                placeholder="Institution Name"
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
              />
              <input
                type="text"
                value={newEdu.degree}
                onChange={(e) =>
                  setNewEdu({ ...newEdu, degree: e.target.value })
                }
                placeholder="Degree"
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
              />
            </div>

            <div className="grid grid-cols-2 gap-3 mb-4">
              <input
                type="text"
                value={newEdu.field}
                onChange={(e) =>
                  setNewEdu({ ...newEdu, field: e.target.value })
                }
                placeholder="Field of Study"
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
              />
              <input
                type="text"
                value={newEdu.location}
                onChange={(e) =>
                  setNewEdu({ ...newEdu, location: e.target.value })
                }
                placeholder="Location"
                className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
              />
            </div>

            <button
              onClick={handleAddEducation}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-indigo-600 to-blue-600 text-white rounded-xl hover:from-indigo-700 hover:to-blue-700 transition-all duration-200 shadow-lg hover:shadow-xl backdrop-blur-sm font-medium"
            >
              <FiPlus />
              Add Education
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
