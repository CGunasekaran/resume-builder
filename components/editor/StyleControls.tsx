"use client";

import { useResumeStore } from "@/lib/store/resumeStore";
import { FiType } from "react-icons/fi";
import { getFontFamily, getFontCategory } from "@/lib/utils/fontUtils";
import { useState, useMemo } from "react";

// Core fonts that load immediately (most commonly used)
const CORE_FONTS = [
  // Sans-serif fonts
  { value: "inter", label: "Inter", description: "Modern & clean" },
  { value: "roboto", label: "Roboto", description: "Google's signature" },
  { value: "open-sans", label: "Open Sans", description: "Highly legible" },
  { value: "lato", label: "Lato", description: "Elegant & friendly" },
  {
    value: "montserrat",
    label: "Montserrat",
    description: "Geometric & urban",
  },
  // Serif fonts
  {
    value: "playfair",
    label: "Playfair Display",
    description: "High contrast & distinctive",
  },
  {
    value: "merriweather",
    label: "Merriweather",
    description: "Pleasant for reading",
  },
  // Monospace
  {
    value: "fira-code",
    label: "Fira Code",
    description: "Code-friendly design",
  },
];

// Extended fonts that load on demand
const EXTENDED_FONTS = [
  {
    value: "source-sans",
    label: "Source Sans 3",
    description: "Adobe's clean design",
  },
  { value: "nunito", label: "Nunito", description: "Rounded & approachable" },
  { value: "poppins", label: "Poppins", description: "Modern geometric" },
  { value: "raleway", label: "Raleway", description: "Elegant thin strokes" },
  { value: "ubuntu", label: "Ubuntu", description: "Human & approachable" },
  {
    value: "work-sans",
    label: "Work Sans",
    description: "Optimized for screens",
  },
  {
    value: "dm-sans",
    label: "DM Sans",
    description: "Low contrast & geometric",
  },
  {
    value: "plus-jakarta",
    label: "Plus Jakarta Sans",
    description: "Indonesian-inspired",
  },
  { value: "manrope", label: "Manrope", description: "Modern & versatile" },
  {
    value: "space-grotesk",
    label: "Space Grotesk",
    description: "Quirky & distinctive",
  },
  {
    value: "fira-sans",
    label: "Fira Sans",
    description: "Humanist & functional",
  },
  { value: "karla", label: "Karla", description: "Grotesque with character" },
  { value: "rubik", label: "Rubik", description: "Rounded corners" },
  { value: "oswald", label: "Oswald", description: "Condensed & impactful" },
  { value: "noto-sans", label: "Noto Sans", description: "Universal coverage" },
  {
    value: "public-sans",
    label: "Public Sans",
    description: "Government-friendly",
  },
  { value: "quicksand", label: "Quicksand", description: "Rounded & friendly" },
  {
    value: "red-hat-display",
    label: "Red Hat Display",
    description: "Corporate & strong",
  },

  // Additional serif fonts
  {
    value: "libre-baskerville",
    label: "Libre Baskerville",
    description: "Classic web serif",
  },
  {
    value: "crimson-text",
    label: "Crimson Text",
    description: "Old-style & scholarly",
  },
  { value: "pt-serif", label: "PT Serif", description: "Transitional serif" },
  { value: "lora", label: "Lora", description: "Contemporary serif" },
  {
    value: "ibm-plex-serif",
    label: "IBM Plex Serif",
    description: "Corporate & modern",
  },
  {
    value: "source-serif",
    label: "Source Serif 4",
    description: "Adobe's serif design",
  },
  {
    value: "eb-garamond",
    label: "EB Garamond",
    description: "Classical elegance",
  },
  {
    value: "cormorant-garamond",
    label: "Cormorant Garamond",
    description: "Refined & stylish",
  },
  {
    value: "old-standard-tt",
    label: "Old Standard TT",
    description: "Academic & traditional",
  },

  // Additional monospace fonts
  {
    value: "jetbrains-mono",
    label: "JetBrains Mono",
    description: "Developer-optimized",
  },
  {
    value: "source-code-pro",
    label: "Source Code Pro",
    description: "Adobe's coding font",
  },
  {
    value: "roboto-mono",
    label: "Roboto Mono",
    description: "Clean monospace",
  },
  {
    value: "ibm-plex-mono",
    label: "IBM Plex Mono",
    description: "Corporate monospace",
  },
  { value: "space-mono", label: "Space Mono", description: "Quirky monospace" },
  {
    value: "inconsolata",
    label: "Inconsolata",
    description: "Humanist monospace",
  },

  // Display fonts
  {
    value: "archivo-black",
    label: "Archivo Black",
    description: "Bold & impactful",
  },
  {
    value: "bebas-neue",
    label: "Bebas Neue",
    description: "All caps condensed",
  },
  {
    value: "fredoka-one",
    label: "Fredoka One",
    description: "Playful & rounded",
  },
  { value: "righteous", label: "Righteous", description: "Retro & bold" },
  { value: "anton", label: "Anton", description: "Heavy & condensed" },
  {
    value: "permanent-marker",
    label: "Permanent Marker",
    description: "Hand-drawn marker",
  },

  // Handwriting fonts
  {
    value: "dancing-script",
    label: "Dancing Script",
    description: "Flowing cursive",
  },
  {
    value: "pacifico",
    label: "Pacifico",
    description: "Beach-inspired casual",
  },
  { value: "kalam", label: "Kalam", description: "Handwritten pen style" },
  { value: "caveat", label: "Caveat", description: "Casual handwriting" },
  {
    value: "indie-flower",
    label: "Indie Flower",
    description: "Friendly handwritten",
  },
];

const COLOR_PRESETS = [
  {
    name: "Professional Blue",
    primary: "#2563eb",
    secondary: "#64748b",
    accent: "#0ea5e9",
  },
  {
    name: "Corporate Gray",
    primary: "#374151",
    secondary: "#6b7280",
    accent: "#9ca3af",
  },
  {
    name: "Creative Purple",
    primary: "#7c3aed",
    secondary: "#a78bfa",
    accent: "#c4b5fd",
  },
  {
    name: "Modern Green",
    primary: "#059669",
    secondary: "#10b981",
    accent: "#34d399",
  },
  {
    name: "Bold Red",
    primary: "#dc2626",
    secondary: "#ef4444",
    accent: "#f87171",
  },
  {
    name: "Elegant Navy",
    primary: "#1e40af",
    secondary: "#3b82f6",
    accent: "#60a5fa",
  },
];

export default function StyleControls() {
  const styleConfig = useResumeStore((state) => state.styleConfig);
  const setStyleConfig = useResumeStore((state) => state.setStyleConfig);
  const [showAllFonts, setShowAllFonts] = useState(false);
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(
    new Set(["Sans-serif"])
  );

  // Combine fonts based on loading state
  const availableFonts = useMemo(() => {
    return showAllFonts ? [...CORE_FONTS, ...EXTENDED_FONTS] : CORE_FONTS;
  }, [showAllFonts]);

  // Group fonts by category for better organization
  const groupedFonts = useMemo(() => {
    const groups: Record<string, typeof availableFonts> = {};

    availableFonts.forEach((font) => {
      const category = getFontCategory(font.value);
      if (!groups[category]) {
        groups[category] = [];
      }
      groups[category].push(font);
    });

    return groups;
  }, [availableFonts]);

  const selectedFont =
    availableFonts.find((font) => font.value === styleConfig.fontFamily) ||
    availableFonts[0];
  const selectedFontCSS = getFontFamily(styleConfig.fontFamily);

  const toggleCategory = (category: string) => {
    const newExpanded = new Set(expandedCategories);
    if (newExpanded.has(category)) {
      newExpanded.delete(category);
    } else {
      newExpanded.add(category);
    }
    setExpandedCategories(newExpanded);
  };

  return (
    <div className="space-y-6">
      <style jsx>{`
        .range-slider {
          background: linear-gradient(to right, #8b5cf6 0%, #a78bfa 100%);
          border-radius: 8px;
          height: 8px;
          outline: none;
          opacity: 0.8;
          transition: opacity 0.2s;
        }

        .range-slider:hover {
          opacity: 1;
        }

        .range-slider::-webkit-slider-thumb {
          -webkit-appearance: none;
          appearance: none;
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #8b5cf6;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 6px rgba(139, 92, 246, 0.3);
        }

        .range-slider::-moz-range-thumb {
          width: 20px;
          height: 20px;
          border-radius: 50%;
          background: #8b5cf6;
          cursor: pointer;
          border: 2px solid white;
          box-shadow: 0 2px 6px rgba(139, 92, 246, 0.3);
        }
      `}</style>

      <h3 className="text-xl font-bold text-gray-200 flex items-center gap-2">
        <FiType />
        Style Customization
      </h3>

      {/* Font Family */}
      <div>
        <label className="block text-sm font-medium text-gray-200 mb-3">
          Font Family
        </label>

        {/* Current Font Preview */}
        <div className="mb-4 p-4 bg-white/10 backdrop-blur-sm border border-white/20 rounded-xl">
          <div
            className="text-gray-200 mb-1 text-sm"
            style={{ fontFamily: selectedFontCSS }}
          >
            <strong>Current: {selectedFont.label}</strong> -{" "}
            {selectedFont.description}
          </div>
          <div
            className="text-gray-300 text-lg"
            style={{ fontFamily: selectedFontCSS }}
          >
            The quick brown fox jumps over the lazy dog
          </div>
        </div>

        {/* Font Grid Selector */}
        <div className="space-y-4 max-h-80 overflow-y-auto">
          {Object.entries(groupedFonts).map(([category, fonts]) => (
            <div key={category}>
              <button
                onClick={() => toggleCategory(category)}
                className="w-full flex items-center justify-between text-sm font-semibold text-gray-300 mb-2 px-2 py-1 hover:text-white transition-colors"
              >
                <span>
                  {category} Fonts ({fonts.length})
                </span>
                <span
                  className={`transition-transform ${
                    expandedCategories.has(category) ? "rotate-90" : ""
                  }`}
                >
                  ▶
                </span>
              </button>

              {expandedCategories.has(category) && (
                <div className="grid grid-cols-1 gap-2">
                  {fonts.map((font) => (
                    <button
                      key={font.value}
                      onClick={() =>
                        setStyleConfig({
                          fontFamily: font.value as any,
                        })
                      }
                      className={`p-3 text-left border-2 rounded-xl transition-all duration-200 ${
                        styleConfig.fontFamily === font.value
                          ? "border-purple-400 bg-purple-400/20"
                          : "border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10"
                      }`}
                    >
                      <div className="flex items-center justify-between mb-1">
                        <span
                          className="font-medium text-gray-200"
                          style={{ fontFamily: getFontFamily(font.value) }}
                        >
                          {font.label}
                        </span>
                        <span className="text-xs text-gray-400 px-2 py-1 bg-gray-700/50 rounded">
                          {getFontCategory(font.value)}
                        </span>
                      </div>
                      <div
                        className="text-sm text-gray-300"
                        style={{ fontFamily: getFontFamily(font.value) }}
                      >
                        Sample text preview - {font.description}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Load More Fonts Button */}
          {!showAllFonts && (
            <div className="pt-4 border-t border-white/10">
              <button
                onClick={() => setShowAllFonts(true)}
                className="w-full p-3 text-center border-2 border-dashed border-white/30 rounded-xl text-gray-300 hover:border-purple-400 hover:text-purple-400 transition-all duration-200"
              >
                <div className="text-sm font-medium">Load More Fonts</div>
                <div className="text-xs text-gray-400 mt-1">
                  +{EXTENDED_FONTS.length} additional fonts
                </div>
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Font Sizes */}
      <div>
        <label className="block text-sm font-medium text-gray-200 mb-3">
          Font Sizes
        </label>
        <div className="space-y-4">
          <div>
            <div className="flex justify-between items-center text-sm text-gray-300 mb-2">
              <span>Name Size</span>
              <div className="flex items-center gap-2">
                <span className="font-medium text-white bg-white/10 px-2 py-1 rounded">
                  {styleConfig.fontSize.name}px
                </span>
                <div
                  className="text-xs px-2 py-1 bg-gray-700/50 rounded text-gray-300"
                  style={{
                    fontFamily: selectedFontCSS,
                    fontSize: `${Math.max(
                      styleConfig.fontSize.name * 0.3,
                      10
                    )}px`,
                  }}
                >
                  Preview
                </div>
              </div>
            </div>
            <input
              type="range"
              min="24"
              max="48"
              value={styleConfig.fontSize.name}
              onChange={(e) =>
                setStyleConfig({
                  fontSize: {
                    ...styleConfig.fontSize,
                    name: parseInt(e.target.value),
                  },
                })
              }
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer range-slider"
            />
          </div>

          <div>
            <div className="flex justify-between items-center text-sm text-gray-300 mb-2">
              <span>Section Headings</span>
              <div className="flex items-center gap-2">
                <span className="font-medium text-white bg-white/10 px-2 py-1 rounded">
                  {styleConfig.fontSize.heading}px
                </span>
                <div
                  className="text-xs px-2 py-1 bg-gray-700/50 rounded text-gray-300"
                  style={{
                    fontFamily: selectedFontCSS,
                    fontSize: `${Math.max(
                      styleConfig.fontSize.heading * 0.5,
                      8
                    )}px`,
                  }}
                >
                  Preview
                </div>
              </div>
            </div>
            <input
              type="range"
              min="14"
              max="28"
              value={styleConfig.fontSize.heading}
              onChange={(e) =>
                setStyleConfig({
                  fontSize: {
                    ...styleConfig.fontSize,
                    heading: parseInt(e.target.value),
                  },
                })
              }
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer range-slider"
            />
          </div>

          <div>
            <div className="flex justify-between items-center text-sm text-gray-300 mb-2">
              <span>Subheadings</span>
              <div className="flex items-center gap-2">
                <span className="font-medium text-white bg-white/10 px-2 py-1 rounded">
                  {styleConfig.fontSize.subheading}px
                </span>
                <div
                  className="text-xs px-2 py-1 bg-gray-700/50 rounded text-gray-300"
                  style={{
                    fontFamily: selectedFontCSS,
                    fontSize: `${Math.max(
                      styleConfig.fontSize.subheading * 0.6,
                      8
                    )}px`,
                  }}
                >
                  Preview
                </div>
              </div>
            </div>
            <input
              type="range"
              min="12"
              max="22"
              value={styleConfig.fontSize.subheading}
              onChange={(e) =>
                setStyleConfig({
                  fontSize: {
                    ...styleConfig.fontSize,
                    subheading: parseInt(e.target.value),
                  },
                })
              }
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer range-slider"
            />
          </div>

          <div>
            <div className="flex justify-between items-center text-sm text-gray-300 mb-2">
              <span>Body Text</span>
              <div className="flex items-center gap-2">
                <span className="font-medium text-white bg-white/10 px-2 py-1 rounded">
                  {styleConfig.fontSize.body}px
                </span>
                <div
                  className="text-xs px-2 py-1 bg-gray-700/50 rounded text-gray-300"
                  style={{
                    fontFamily: selectedFontCSS,
                    fontSize: `${Math.max(
                      styleConfig.fontSize.body * 0.7,
                      8
                    )}px`,
                  }}
                >
                  Preview
                </div>
              </div>
            </div>
            <input
              type="range"
              min="9"
              max="16"
              value={styleConfig.fontSize.body}
              onChange={(e) =>
                setStyleConfig({
                  fontSize: {
                    ...styleConfig.fontSize,
                    body: parseInt(e.target.value),
                  },
                })
              }
              className="w-full h-2 bg-white/20 rounded-lg appearance-none cursor-pointer range-slider"
            />
          </div>
        </div>
      </div>

      {/* Color Presets */}
      <div>
        <label className="block text-sm font-medium text-gray-200 mb-3">
          Color Schemes
        </label>
        <div className="grid grid-cols-2 gap-3">
          {COLOR_PRESETS.map((preset) => (
            <button
              key={preset.name}
              onClick={() =>
                setStyleConfig({
                  colors: {
                    ...styleConfig.colors,
                    primary: preset.primary,
                    secondary: preset.secondary,
                    accent: preset.accent,
                  },
                })
              }
              className="p-4 bg-white/10 backdrop-blur-sm border-2 border-white/20 rounded-xl hover:border-purple-400/50 hover:bg-white/15 transition-all duration-200 text-left"
            >
              <div className="flex gap-2 mb-3">
                <div
                  className="w-6 h-6 rounded-lg shadow-sm"
                  style={{ backgroundColor: preset.primary }}
                />
                <div
                  className="w-6 h-6 rounded-lg shadow-sm"
                  style={{ backgroundColor: preset.secondary }}
                />
                <div
                  className="w-6 h-6 rounded-lg shadow-sm"
                  style={{ backgroundColor: preset.accent }}
                />
              </div>
              <div className="text-sm font-medium text-gray-200">
                {preset.name}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Custom Colors */}
      <div>
        <label className="block text-sm font-medium text-gray-200 mb-3">
          Custom Colors
        </label>
        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-300 block mb-2">
              Primary Color
            </label>
            <input
              type="color"
              value={styleConfig.colors.primary}
              onChange={(e) =>
                setStyleConfig({
                  colors: {
                    ...styleConfig.colors,
                    primary: e.target.value,
                  },
                })
              }
              className="w-full h-12 rounded-xl cursor-pointer bg-white/10 backdrop-blur-sm border border-white/20"
            />
          </div>
          <div>
            <label className="text-sm text-gray-300 block mb-2">
              Secondary Color
            </label>
            <input
              type="color"
              value={styleConfig.colors.secondary}
              onChange={(e) =>
                setStyleConfig({
                  colors: {
                    ...styleConfig.colors,
                    secondary: e.target.value,
                  },
                })
              }
              className="w-full h-12 rounded-xl cursor-pointer bg-white/10 backdrop-blur-sm border border-white/20"
            />
          </div>
          <div>
            <label className="text-sm text-gray-300 block mb-2">
              Accent Color
            </label>
            <input
              type="color"
              value={styleConfig.colors.accent}
              onChange={(e) =>
                setStyleConfig({
                  colors: {
                    ...styleConfig.colors,
                    accent: e.target.value,
                  },
                })
              }
              className="w-full h-12 rounded-xl cursor-pointer bg-white/10 backdrop-blur-sm border border-white/20"
            />
          </div>
        </div>
      </div>

      {/* Spacing */}
      <div>
        <label className="block text-sm font-medium text-gray-200 mb-3">
          Spacing
        </label>
        <div className="grid grid-cols-3 gap-3">
          {["compact", "normal", "relaxed"].map((spacing) => (
            <button
              key={spacing}
              onClick={() =>
                setStyleConfig({
                  spacing: spacing as any,
                })
              }
              className={`px-4 py-3 rounded-xl font-medium capitalize transition-all duration-200 ${
                styleConfig.spacing === spacing
                  ? "bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg"
                  : "bg-white/10 backdrop-blur-sm border border-white/20 text-gray-300 hover:bg-white/20 hover:text-white"
              }`}
            >
              {spacing}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
