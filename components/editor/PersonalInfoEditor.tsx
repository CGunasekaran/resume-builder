"use client";

import { useResumeStore } from "@/lib/store/resumeStore";
import { useEffect, useState } from "react";

export default function PersonalInfoEditor() {
  const { resumeData, updatePersonalInfo, replaceResumeData, forceUpdateKey } =
    useResumeStore();

  // Create local state that starts with store data but can be overridden
  const [formData, setFormData] = useState(resumeData.personalInfo);

  // Update local state when store changes or component mounts
  useEffect(() => {
    setFormData(resumeData.personalInfo);
  }, [resumeData.personalInfo, forceUpdateKey]);

  // Listen for forced data updates from file upload
  useEffect(() => {
    const handleDataUpdate = (event: CustomEvent) => {
      if (event.detail?.personalInfo) {
        // Immediately update both local state and store
        setFormData(event.detail.personalInfo);
        updatePersonalInfo(event.detail.personalInfo);
      }
    };

    window.addEventListener(
      "resume-data-updated",
      handleDataUpdate as EventListener
    );
    return () => {
      window.removeEventListener(
        "resume-data-updated",
        handleDataUpdate as EventListener
      );
    };
  }, [updatePersonalInfo]);

  const handleChange = (field: string, value: string) => {
    // Update both local state for immediate UI response and store for persistence
    const updatedData = { ...formData, [field]: value };
    setFormData(updatedData);
    updatePersonalInfo({ [field]: value });
  };

  // Temporary debug function to test store updates with comprehensive data
  const testDataReplace = () => {
    const testData = {
      personalInfo: {
        name: "Sarah Johnson",
        title: "Senior Software Engineer",
        email: "sarah.johnson@email.com",
        phone: "(555) 987-6543",
        location: "San Francisco, CA",
        linkedin: "https://linkedin.com/in/sarahjohnson",
        website: "https://sarahjohnson.dev",
        summary:
          "Experienced software engineer with 8+ years developing scalable web applications, leading cross-functional teams, and mentoring junior developers. Passionate about clean code, user experience, and innovative technology solutions.",
      },
      experience: [
        {
          id: "exp_1",
          company: "TechCorp Inc.",
          position: "Senior Software Engineer",
          location: "San Francisco, CA",
          startDate: "2021-03",
          endDate: "",
          current: true,
          description: [
            "Led development of microservices architecture serving 2M+ users",
            "Built responsive React applications with TypeScript and Next.js",
            "Mentored 5 junior developers and conducted code reviews",
            "Reduced application load time by 45% through performance optimization",
          ],
        },
        {
          id: "exp_2",
          company: "InnovateLab",
          position: "Full Stack Developer",
          location: "Seattle, WA",
          startDate: "2019-06",
          endDate: "2021-02",
          current: false,
          description: [
            "Developed full-stack web applications using React, Node.js, and PostgreSQL",
            "Implemented CI/CD pipelines reducing deployment time by 60%",
            "Collaborated with design team to create intuitive user interfaces",
            "Maintained 99.9% uptime for critical business applications",
          ],
        },
      ],
      education: [
        {
          id: "edu_1",
          institution: "Stanford University",
          degree: "Master of Science",
          field: "Computer Science",
          location: "Stanford, CA",
          startDate: "2017-09",
          graduationDate: "2019-06",
          gpa: "3.9",
        },
        {
          id: "edu_2",
          institution: "UC Berkeley",
          degree: "Bachelor of Science",
          field: "Computer Science",
          location: "Berkeley, CA",
          startDate: "2013-09",
          graduationDate: "2017-05",
          gpa: "3.7",
        },
      ],
      skills: [
        {
          category: "Programming Languages",
          items: ["JavaScript", "TypeScript", "Python", "Java", "Go", "Rust"],
        },
        {
          category: "Frontend Technologies",
          items: [
            "React",
            "Next.js",
            "Vue.js",
            "Angular",
            "HTML5",
            "CSS3",
            "Tailwind CSS",
          ],
        },
        {
          category: "Backend Technologies",
          items: [
            "Node.js",
            "Express",
            "Django",
            "FastAPI",
            "GraphQL",
            "REST APIs",
          ],
        },
        {
          category: "Databases & Cloud",
          items: [
            "PostgreSQL",
            "MongoDB",
            "Redis",
            "AWS",
            "Docker",
            "Kubernetes",
          ],
        },
      ],
      certifications: [
        {
          id: "cert_1",
          name: "AWS Certified Solutions Architect - Professional",
          issuer: "Amazon Web Services",
          date: "2023-08",
          expiryDate: "2026-08",
          credentialId: "AWS-SAP-2023-001234",
        },
        {
          id: "cert_2",
          name: "Google Cloud Professional Developer",
          issuer: "Google Cloud",
          date: "2022-11",
          expiryDate: "2025-11",
          credentialId: "GCP-PD-2022-567890",
        },
      ],
      projects: [
        {
          id: "proj_1",
          name: "EcoTrack - Carbon Footprint Calculator",
          description:
            "Full-stack web application helping users track and reduce their carbon footprint with interactive dashboards and AI-powered recommendations.",
          technologies: [
            "React",
            "Node.js",
            "MongoDB",
            "Chart.js",
            "OpenAI API",
          ],
          url: "https://github.com/sarahjohnson/ecotrack",
          startDate: "2023-01",
          endDate: "2023-04",
        },
      ],
      awards: [
        {
          title: "Employee of the Year",
          issuer: "TechCorp Inc.",
          date: "2023-12",
        },
        {
          title: "Best Innovation Award",
          issuer: "InnovateLab",
          date: "2020-11",
        },
        {
          title: "Dean's List",
          issuer: "Stanford University",
          date: "2018-06",
        },
      ],
      hobbies: [
        "Rock Climbing",
        "Photography",
        "Open Source Contributing",
        "Chess",
        "Cooking",
        "Hiking",
        "Reading Tech Blogs",
        "Playing Guitar",
      ],
    };

    // Update personal info in local state
    setFormData(testData.personalInfo);

    // Replace all data in the store
    replaceResumeData(testData);

    // Trigger the custom event for other components
    setTimeout(() => {
      window.dispatchEvent(
        new CustomEvent("resume-data-updated", {
          detail: testData,
        })
      );
    }, 50);
  };

  return (
    <div className="relative">
      {/* Glowing Card Effect */}
      <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl blur opacity-20"></div>

      <div className="relative bg-white/10 backdrop-blur-xl border border-white/20 rounded-2xl shadow-2xl p-6">
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg">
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
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
          </div>
          <div className="flex-1">
            <h4 className="text-lg font-bold bg-gradient-to-r from-white to-gray-300 bg-clip-text text-transparent">
              Personal Information
            </h4>
            {formData.name && formData.name !== "John Doe" && (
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
                Data imported from resume
              </p>
            )}
            {/* Temporary debug button - remove after testing */}
            <button
              onClick={testDataReplace}
              className="mt-2 px-2 py-1 bg-red-600 text-white text-xs rounded"
            >
              Test Data Update
            </button>
          </div>
        </div>

        <div className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Full Name
              </label>
              <input
                type="text"
                value={formData.name}
                onChange={(e) => handleChange("name", e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                placeholder="Enter your full name"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Job Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleChange("title", e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                placeholder="Enter your job title"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Email
              </label>
              <input
                type="email"
                value={formData.email}
                onChange={(e) => handleChange("email", e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                placeholder="Enter your email"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Phone
              </label>
              <input
                type="tel"
                value={formData.phone}
                onChange={(e) => handleChange("phone", e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                placeholder="Enter your phone number"
              />
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => handleChange("location", e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                placeholder="Enter your location"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-200 mb-2">
                LinkedIn (optional)
              </label>
              <input
                type="url"
                value={formData.linkedin || ""}
                onChange={(e) => handleChange("linkedin", e.target.value)}
                className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
                placeholder="LinkedIn profile URL"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Website (optional)
            </label>
            <input
              type="url"
              value={formData.website || ""}
              onChange={(e) => handleChange("website", e.target.value)}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm"
              placeholder="Personal website URL"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-200 mb-2">
              Professional Summary
            </label>
            <textarea
              value={formData.summary}
              onChange={(e) => handleChange("summary", e.target.value)}
              rows={4}
              className="w-full px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-transparent transition-all duration-200 backdrop-blur-sm resize-none"
              placeholder="Write a brief summary about yourself..."
            />
          </div>
        </div>
      </div>
    </div>
  );
}
