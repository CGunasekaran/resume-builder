import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ExperienceSpotlightPro({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  // Calculate experience duration in months
  const calculateDuration = (
    startDate: string,
    endDate: string,
    current: boolean
  ) => {
    const start = new Date(startDate);
    const end = current ? new Date() : new Date(endDate);
    const months =
      (end.getFullYear() - start.getFullYear()) * 12 +
      (end.getMonth() - start.getMonth());
    const years = Math.floor(months / 12);
    const remainingMonths = months % 12;
    return { years, months: remainingMonths, totalMonths: months };
  };

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white shadow-lg overflow-hidden"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Compact Header */}
      <header
        className="relative p-8 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
          color: "white",
        }}
      >
        <div className="relative z-10 flex items-center justify-between">
          <div>
            <h1 className="text-4xl font-black mb-1">{personalInfo.name}</h1>
            <h2 className="text-xl font-light">{personalInfo.title}</h2>
          </div>
          <div className="text-right text-sm">
            {personalInfo.email && <div>{personalInfo.email}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {personalInfo.location && <div>{personalInfo.location}</div>}
          </div>
        </div>

        {/* Decorative wave */}
        <div className="absolute bottom-0 left-0 right-0">
          <svg viewBox="0 0 1200 100" className="w-full h-8">
            <path
              d="M0,50 Q300,0 600,50 T1200,50 L1200,100 L0,100 Z"
              fill="white"
            />
          </svg>
        </div>
      </header>

      <div className="px-8 pb-8">
        {/* Quick Summary */}
        {personalInfo.summary && (
          <section className="mb-8 -mt-4">
            <div
              className="p-6 rounded-2xl shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${colors.primary}05, ${colors.accent}05)`,
              }}
            >
              <p className="leading-relaxed text-center">
                {personalInfo.summary}
              </p>
            </div>
          </section>
        )}

        {/* EXPERIENCE SHOWCASE - MAIN FOCUS */}
        {experience.length > 0 && (
          <section className="mb-8">
            <div className="text-center mb-10">
              <div className="inline-block relative">
                <h3
                  className="text-5xl font-black"
                  style={{ color: colors.primary }}
                >
                  EXPERIENCE
                </h3>
                <div
                  className="absolute -bottom-2 left-0 right-0 h-2 rounded-full"
                  style={{
                    background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                  }}
                />
              </div>
              <p className="text-lg mt-4" style={{ color: colors.secondary }}>
                {experience.length} Professional Role
                {experience.length > 1 ? "s" : ""} •{" "}
                {experience.reduce((total, exp) => {
                  const duration = calculateDuration(
                    exp.startDate,
                    exp.endDate || "",
                    exp.current
                  );
                  return total + duration.totalMonths;
                }, 0) / 12}{" "}
                Years Total Experience
              </p>
            </div>

            <div className="space-y-8">
              {experience.map((exp, idx) => {
                const duration = calculateDuration(
                  exp.startDate,
                  exp.endDate || "",
                  exp.current
                );
                const progressWidth = Math.min(
                  (duration.totalMonths / 60) * 100,
                  100
                ); // Max 5 years = 100%

                return (
                  <div key={exp.id} className="relative group">
                    {/* Experience Card with 3D Effect */}
                    <div
                      className="relative rounded-3xl overflow-hidden transition-all duration-300 hover:shadow-2xl hover:scale-[1.02]"
                      style={{
                        background: "white",
                        border: `4px solid ${
                          exp.current ? colors.accent : colors.primary
                        }20`,
                      }}
                    >
                      {/* Top Color Bar */}
                      <div
                        className="h-3"
                        style={{
                          background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                        }}
                      />

                      {/* Card Content */}
                      <div className="p-8">
                        {/* Header Section */}
                        <div className="flex items-start gap-6 mb-6">
                          {/* Large Index Number */}
                          <div
                            className="w-24 h-24 rounded-2xl flex items-center justify-center text-4xl font-black shadow-xl flex-shrink-0 transform -rotate-3 group-hover:rotate-0 transition-transform"
                            style={{
                              background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                            }}
                          >
                            #{idx + 1}
                          </div>

                          {/* Title Area */}
                          <div className="flex-1">
                            <div className="flex items-start justify-between mb-3">
                              <div>
                                <h4 className="text-3xl font-black mb-2 leading-tight">
                                  {exp.position}
                                </h4>
                                <p
                                  className="text-2xl font-bold"
                                  style={{ color: colors.primary }}
                                >
                                  {exp.company}
                                </p>
                                {exp.location && (
                                  <p
                                    className="text-base mt-1"
                                    style={{ color: colors.secondary }}
                                  >
                                    📍 {exp.location}
                                  </p>
                                )}
                              </div>

                              {/* Status Badge */}
                              {exp.current && (
                                <div
                                  className="px-6 py-3 rounded-2xl shadow-lg animate-pulse"
                                  style={{
                                    background: `linear-gradient(135deg, ${colors.accent}, ${colors.primary})`,
                                    color: "white",
                                  }}
                                >
                                  <div className="font-black text-sm">
                                    🔥 CURRENT
                                  </div>
                                </div>
                              )}
                            </div>

                            {/* Timeline Visual */}
                            <div className="flex items-center gap-4 mt-4">
                              <div className="flex-1">
                                <div className="flex justify-between items-center mb-2">
                                  <span
                                    className="text-sm font-bold"
                                    style={{ color: colors.secondary }}
                                  >
                                    {exp.startDate}
                                  </span>
                                  <span
                                    className="font-black text-lg"
                                    style={{ color: colors.primary }}
                                  >
                                    {duration.years > 0 &&
                                      `${duration.years} yr`}
                                    {duration.years > 0 &&
                                      duration.months > 0 &&
                                      " "}
                                    {duration.months > 0 &&
                                      `${duration.months} mo`}
                                  </span>
                                  <span
                                    className="text-sm font-bold"
                                    style={{ color: colors.secondary }}
                                  >
                                    {exp.current ? "Present" : exp.endDate}
                                  </span>
                                </div>
                                <div
                                  className="h-4 rounded-full overflow-hidden relative"
                                  style={{
                                    backgroundColor: `${colors.primary}20`,
                                  }}
                                >
                                  <div
                                    className="h-full rounded-full relative overflow-hidden"
                                    style={{
                                      width: `${progressWidth}%`,
                                      background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                                    }}
                                  >
                                    {/* Animated shine effect */}
                                    <div
                                      className="absolute inset-0 opacity-30"
                                      style={{
                                        background:
                                          "linear-gradient(90deg, transparent, rgba(255,255,255,0.5), transparent)",
                                        animation: "shine 2s infinite",
                                      }}
                                    />
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>

                        {/* Achievements Section - Highly Visual */}
                        <div
                          className="p-6 rounded-2xl"
                          style={{ backgroundColor: `${colors.primary}05` }}
                        >
                          <div className="flex items-center gap-3 mb-5">
                            <ContrastText
                              backgroundColor={colors.accent}
                              className="px-4 py-2 rounded-xl font-bold text-sm"
                            >
                              ⭐ KEY ACHIEVEMENTS
                            </ContrastText>
                            <div
                              className="px-3 py-1 rounded-full text-xs font-bold"
                              style={{
                                backgroundColor: `${colors.primary}30`,
                                color: colors.primary,
                              }}
                            >
                              {exp.description.length} Highlights
                            </div>
                          </div>

                          <div className="grid grid-cols-1 gap-4">
                            {exp.description.map((desc, descIdx) => (
                              <div
                                key={`${exp.id}-desc-${descIdx}`}
                                className="flex items-start gap-4 p-5 rounded-xl bg-white shadow-md hover:shadow-lg transition-shadow group/item"
                              >
                                {/* Achievement Number Badge */}
                                <div className="flex flex-col items-center gap-2 flex-shrink-0">
                                  <div
                                    className="w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl shadow-md group-hover/item:scale-110 transition-transform"
                                    style={{
                                      background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                                    }}
                                  >
                                    {descIdx + 1}
                                  </div>
                                  <div
                                    className="w-1 h-full rounded-full"
                                    style={{
                                      backgroundColor: `${colors.accent}30`,
                                    }}
                                  />
                                </div>

                                {/* Achievement Text */}
                                <div className="flex-1 pt-2">
                                  <p className="leading-relaxed text-base font-medium">
                                    {desc}
                                  </p>
                                </div>

                                {/* Check icon */}
                                <div
                                  className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 mt-2"
                                  style={{
                                    backgroundColor: `${colors.accent}20`,
                                  }}
                                >
                                  <span style={{ color: colors.accent }}>
                                    ✓
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Skills Used Section */}
                        <div className="mt-6 flex items-center gap-3 flex-wrap">
                          <span
                            className="text-sm font-bold"
                            style={{ color: colors.secondary }}
                          >
                            🎯 Skills Applied:
                          </span>
                          {skills
                            .flatMap((s) => s.items)
                            .slice(0, 6)
                            .map((skill, skillIdx) => (
                              <span
                                key={skillIdx}
                                className="px-4 py-2 rounded-full text-sm font-medium shadow-sm"
                                style={{
                                  backgroundColor: "white",
                                  border: `2px solid ${colors.primary}30`,
                                  color: colors.primary,
                                }}
                              >
                                {skill}
                              </span>
                            ))}
                        </div>
                      </div>

                      {/* Bottom Accent Bar */}
                      <div
                        className="h-2"
                        style={{
                          background: `linear-gradient(90deg, ${colors.accent}, ${colors.primary})`,
                        }}
                      />
                    </div>

                    {/* Connector Arrow to Next */}
                    {idx < experience.length - 1 && (
                      <div className="flex justify-center my-6">
                        <div className="flex flex-col items-center gap-2">
                          <div
                            className="w-1 h-8 rounded-full"
                            style={{
                              background: `linear-gradient(180deg, ${colors.primary}, ${colors.accent})`,
                            }}
                          />
                          <div
                            className="w-12 h-12 rounded-full flex items-center justify-center text-2xl shadow-lg"
                            style={{
                              background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                              color: "white",
                            }}
                          >
                            ⬇
                          </div>
                          <div
                            className="w-1 h-8 rounded-full"
                            style={{
                              background: `linear-gradient(180deg, ${colors.accent}, ${colors.primary})`,
                            }}
                          />
                        </div>
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          </section>
        )}

        {/* Compact Education & Skills */}
        <div className="grid grid-cols-2 gap-6">
          {education.length > 0 && (
            <section>
              <h3
                className="text-xl font-black mb-4 flex items-center gap-3"
                style={{ color: colors.primary }}
              >
                <span className="text-2xl">🎓</span>
                Education
              </h3>
              <div className="space-y-3">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-4 rounded-xl shadow-sm"
                    style={{
                      backgroundColor: `${colors.primary}05`,
                      borderLeft: `4px solid ${colors.primary}`,
                    }}
                  >
                    <ContrastText
                      backgroundColor={colors.primary}
                      as="h1"
                      className="font-bold text-sm"
                    >
                      {edu.degree}
                    </ContrastText>
                    <p className="text-sm" style={{ color: colors.primary }}>
                      {edu.institution}
                    </p>
                    <p className="text-xs" style={{ color: colors.secondary }}>
                      {edu.graduationDate}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h3
                className="text-xl font-black mb-4 flex items-center gap-3"
                style={{ color: colors.primary }}
              >
                <span className="text-2xl">⚡</span>
                Skills
              </h3>
              <div className="space-y-3">
                {skills.map((skillGroup, idx) => (
                  <div key={`skills-${idx}`}>
                    <h4 className="font-bold text-sm mb-2">
                      {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.slice(0, 4).map((skill, skillIdx) => (
                        <span
                          key={skillIdx}
                          className="px-3 py-1 rounded-lg text-xs font-medium"
                          style={{
                            backgroundColor: `${colors.primary}15`,
                            color: colors.primary,
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Add animation keyframes */}
      <style jsx>{`
        @keyframes shine {
          0% {
            transform: translateX(-100%);
          }
          100% {
            transform: translateX(100%);
          }
        }
      `}</style>
    </div>
  );
}
