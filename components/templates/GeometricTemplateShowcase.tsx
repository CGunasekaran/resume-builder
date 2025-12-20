"use client";

import { useState } from "react";
import GeometricSplit from "./modern/GeometricSplit";
import ModernGeometricPattern from "./modern/ModernGeometricPattern";
import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

const sampleData: ResumeData = {
  personalInfo: {
    name: "Alex Rivera",
    title: "Senior Product Designer",
    email: "alex.rivera@email.com",
    phone: "+1 (555) 123-4567",
    location: "San Francisco, CA",
    linkedin: "linkedin.com/in/alexrivera",
    website: "alexrivera.design",
    summary:
      "Award-winning product designer with 8+ years of experience creating user-centered digital experiences. Specialized in design systems, UX research, and leading cross-functional teams.",
  },
  experience: [
    {
      id: "1",
      company: "TechCorp Inc.",
      position: "Senior Product Designer",
      location: "San Francisco, CA",
      startDate: "2021-01",
      endDate: "Present",
      current: true,
      description: [
        "Led design system overhaul, improving development efficiency by 40%",
        "Designed and shipped 15+ features impacting 2M+ users",
        "Mentored team of 5 junior designers",
      ],
      highlights: ["Design Award 2023", "40% Efficiency Gain"],
    },
    {
      id: "2",
      company: "StartupXYZ",
      position: "Product Designer",
      location: "Remote",
      startDate: "2018-06",
      endDate: "2021-01",
      current: false,
      description: [
        "Created responsive web and mobile applications for 500K+ users",
        "Conducted user research and usability testing sessions",
        "Collaborated with engineering team on implementation",
      ],
    },
  ],
  education: [
    {
      id: "1",
      institution: "Design University",
      degree: "Bachelor's Degree",
      field: "Interaction Design",
      location: "New York, NY",
      startDate: "2014-09",
      graduationDate: "2018-05",
      gpa: "3.8",
    },
  ],
  skills: [
    {
      category: "Design Tools",
      items: ["Figma", "Sketch", "Adobe Creative Suite", "Framer"],
    },
    {
      category: "Skills",
      items: ["UI/UX Design", "Prototyping", "User Research", "Design Systems"],
    },
  ],
  certifications: [
    {
      id: "1",
      name: "UX Design Professional",
      issuer: "Google",
      date: "2022",
    },
  ],
  projects: [
    {
      id: "1",
      name: "Mobile Banking App",
      description: "Redesigned banking experience for 1M+ users",
      technologies: ["Figma", "React Native", "User Testing"],
      url: "portfolio.com/banking",
    },
    {
      id: "2",
      name: "E-commerce Platform",
      description: "Created design system and component library",
      technologies: ["Figma", "Design Tokens", "Storybook"],
    },
  ],
};

const styleConfigs: Record<string, StyleConfig> = {
  blue: {
    templateId: "geometric-split",
    fontFamily: "inter",
    fontSize: { name: 32, heading: 20, subheading: 16, body: 12 },
    colors: {
      primary: "#1e40af",
      secondary: "#6366f1",
      accent: "#06b6d4",
      background: "#ffffff",
      text: "#1e293b",
    },
    spacing: "normal",
    layout: "single-column",
  },
  purple: {
    templateId: "geometric-split",
    fontFamily: "inter",
    fontSize: { name: 32, heading: 20, subheading: 16, body: 12 },
    colors: {
      primary: "#7c3aed",
      secondary: "#a855f7",
      accent: "#ec4899",
      background: "#ffffff",
      text: "#1e293b",
    },
    spacing: "normal",
    layout: "single-column",
  },
  green: {
    templateId: "geometric-split",
    fontFamily: "inter",
    fontSize: { name: 32, heading: 20, subheading: 16, body: 12 },
    colors: {
      primary: "#047857",
      secondary: "#059669",
      accent: "#10b981",
      background: "#ffffff",
      text: "#1e293b",
    },
    spacing: "normal",
    layout: "single-column",
  },
};

export default function GeometricTemplateShowcase() {
  const [selectedTemplate, setSelectedTemplate] = useState<
    "split" | "asymmetric"
  >("split");
  const [selectedColor, setSelectedColor] = useState<
    "blue" | "purple" | "green"
  >("blue");

  return (
    <div className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-7xl mx-auto">
        <h1 className="text-4xl font-black mb-2">Geometric Resume Templates</h1>
        <p className="text-gray-600 mb-8">
          Modern templates with bold geometric shapes and split-screen designs
        </p>

        {/* Controls */}
        <div className="bg-white rounded-lg shadow-sm p-6 mb-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium mb-3">
                Template Style
              </label>
              <div className="flex gap-3">
                <button
                  onClick={() => setSelectedTemplate("split")}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedTemplate === "split"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  Geometric Split
                </button>
                <button
                  onClick={() => setSelectedTemplate("asymmetric")}
                  className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                    selectedTemplate === "asymmetric"
                      ? "bg-blue-600 text-white"
                      : "bg-gray-100 hover:bg-gray-200"
                  }`}
                >
                  Asymmetric
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium mb-3">
                Color Scheme
              </label>
              <div className="flex gap-3">
                {Object.keys(styleConfigs).map((color) => (
                  <button
                    key={color}
                    onClick={() => setSelectedColor(color as any)}
                    className={`px-4 py-2 rounded-lg font-medium capitalize transition-colors ${
                      selectedColor === color
                        ? "bg-blue-600 text-white"
                        : "bg-gray-100 hover:bg-gray-200"
                    }`}
                  >
                    {color}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Preview */}
        <div className="bg-white rounded-lg shadow-lg p-8">
          <div className="transform scale-75 origin-top">
            {selectedTemplate === "split" ? (
              <GeometricSplit
                data={sampleData}
                style={styleConfigs[selectedColor]}
              />
            ) : (
              <ModernGeometricPattern
                data={sampleData}
                style={styleConfigs[selectedColor]}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
