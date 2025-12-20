import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ExperienceShowcasePlus({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-gradient-to-br from-gray-50 to-white shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Minimal Header */}
      <header className="p-8 pb-6">
        <div className="flex items-center justify-between">
          <div>
            <h1
              className="text-5xl font-black mb-1"
              style={{ color: colors.primary }}
            >
              {personalInfo.name}
            </h1>
            <h2 className="text-xl" style={{ color: colors.secondary }}>
              {personalInfo.title}
            </h2>
          </div>
          <div className="text-right text-sm space-y-1">
            {personalInfo.email && <div>{personalInfo.email}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {personalInfo.location && <div>{personalInfo.location}</div>}
          </div>
        </div>
      </header>

      {/* Summary Banner */}
      {personalInfo.summary && (
        <section className="px-8 mb-8">
          <div
            className="p-6 rounded-2xl text-center shadow-md"
            style={{
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
              color: "white",
            }}
          >
            <p className="text-lg leading-relaxed">{personalInfo.summary}</p>
          </div>
        </section>
      )}

      {/* MEGA EXPERIENCE SECTION */}
      {experience.length > 0 && (
        <section className="px-8 mb-8">
          <div className="text-center mb-10">
            <h3
              className="text-6xl font-black inline-block relative"
              style={{ color: colors.primary }}
            >
              WORK HISTORY
              <div
                className="absolute -bottom-3 left-0 right-0 h-3 rounded-full opacity-20"
                style={{ backgroundColor: colors.primary }}
              />
            </h3>
          </div>

          <div className="space-y-12">
            {experience.map((exp, idx) => (
              <div key={exp.id} className="relative">
                {/* Mega Card */}
                <div className="bg-white rounded-3xl shadow-2xl overflow-hidden">
                  {/* Colorful Header Banner */}
                  <div
                    className="p-8 relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}20, ${colors.accent}20)`,
                    }}
                  >
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-5">
                      <svg width="100%" height="100%">
                        <pattern
                          id={`pattern-${idx}`}
                          x="0"
                          y="0"
                          width="40"
                          height="40"
                          patternUnits="userSpaceOnUse"
                        >
                          <circle cx="20" cy="20" r="2" fill={colors.primary} />
                        </pattern>
                        <rect
                          width="100%"
                          height="100%"
                          fill={`url(#pattern-${idx})`}
                        />
                      </svg>
                    </div>

                    <div className="relative z-10">
                      <div className="flex items-start gap-6">
                        {/* Large Number Badge */}
                        <div
                          className="w-32 h-32 rounded-3xl flex flex-col items-center justify-center shadow-2xl transform -rotate-6 hover:rotate-0 transition-transform"
                          style={{
                            background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                          }}
                        >
                          <div className="text-5xl font-black">{idx + 1}</div>
                          <div className="text-xs font-bold">ROLE</div>
                        </div>

                        {/* Title Section */}
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-4">
                            <div>
                              <ContrastText
                                backgroundColor={colors.primary}
                                as="h4"
                                className="text-4xl font-black mb-3 leading-tight"
                              >
                                {exp.position}
                              </ContrastText>
                              <p
                                className="text-3xl font-bold mb-2"
                                style={{ color: colors.primary }}
                              >
                                {exp.company}
                              </p>
                              {exp.location && (
                                <p
                                  className="text-lg"
                                  style={{ color: colors.secondary }}
                                >
                                  📍 {exp.location}
                                </p>
                              )}
                            </div>

                            {/* Current Badge */}
                            {exp.current && (
                              <div
                                className="px-6 py-4 rounded-2xl shadow-xl text-center"
                                style={{
                                  background: `linear-gradient(135deg, ${colors.accent}, ${colors.primary})`,
                                  color: "white",
                                }}
                              >
                                <div className="text-3xl mb-1">🔥</div>
                                <div className="font-black text-sm">
                                  CURRENT
                                </div>
                              </div>
                            )}
                          </div>

                          {/* Timeline */}
                          <div className="flex items-center gap-4 p-4 rounded-xl bg-white shadow-md">
                            <div className="flex items-center gap-3 text-sm font-bold">
                              <span style={{ color: colors.secondary }}>
                                START:
                              </span>
                              <span
                                className="px-4 py-2 rounded-lg"
                                style={{
                                  backgroundColor: `${colors.primary}20`,
                                  color: colors.primary,
                                }}
                              >
                                {exp.startDate}
                              </span>
                            </div>

                            <div
                              className="flex-1 h-2 rounded-full"
                              style={{
                                background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                              }}
                            />

                            <div className="flex items-center gap-3 text-sm font-bold">
                              <span style={{ color: colors.secondary }}>
                                {exp.current ? "ONGOING" : "END"}:
                              </span>
                              <span
                                className="px-4 py-2 rounded-lg"
                                style={{
                                  backgroundColor: exp.current
                                    ? `${colors.accent}30`
                                    : `${colors.primary}20`,
                                  color: exp.current
                                    ? colors.accent
                                    : colors.primary,
                                }}
                              >
                                {exp.current ? "Present" : exp.endDate}
                              </span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Achievements Showcase */}
                  <div className="p-8">
                    <div className="flex items-center gap-4 mb-6">
                      <div
                        className="text-2xl w-12 h-12 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${colors.accent}20` }}
                      >
                        ⭐
                      </div>
                      <h5
                        className="text-2xl font-black"
                        style={{ color: colors.primary }}
                      >
                        Key Achievements & Responsibilities
                      </h5>
                    </div>

                    <div className="space-y-4">
                      {exp.description.map((desc, descIdx) => (
                        <div
                          key={`${exp.id}-desc-${descIdx}`}
                          className="relative pl-20 pr-6 py-6 rounded-2xl group hover:shadow-lg transition-all"
                          style={{
                            backgroundColor: `${colors.primary}05`,
                            borderLeft: `6px solid ${colors.accent}`,
                          }}
                        >
                          {/* Large Achievement Number */}
                          <div
                            className="absolute left-6 top-1/2 -translate-y-1/2 w-14 h-14 rounded-2xl flex items-center justify-center font-black text-2xl shadow-lg group-hover:scale-110 transition-transform"
                            style={{
                              background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                            }}
                          >
                            {descIdx + 1}
                          </div>

                          {/* Achievement Text */}
                          <p className="text-lg leading-relaxed font-medium">
                            {desc}
                          </p>

                          {/* Success Indicator */}
                          <div className="absolute right-6 top-6">
                            <div
                              className="w-10 h-10 rounded-full flex items-center justify-center text-xl"
                              style={{ backgroundColor: `${colors.accent}20` }}
                            >
                              ✓
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Impact Metrics */}
                    <div
                      className="mt-8 p-6 rounded-2xl"
                      style={{ backgroundColor: `${colors.accent}10` }}
                    >
                      <div className="flex items-center justify-between">
                        <div>
                          <div
                            className="text-sm font-bold mb-1"
                            style={{ color: colors.secondary }}
                          >
                            TOTAL ACHIEVEMENTS
                          </div>
                          <div
                            className="text-4xl font-black"
                            style={{ color: colors.primary }}
                          >
                            {exp.description.length}
                          </div>
                        </div>
                        <div className="text-right">
                          <div
                            className="text-sm font-bold mb-1"
                            style={{ color: colors.secondary }}
                          >
                            IMPACT LEVEL
                          </div>
                          <div className="flex gap-2">
                            {[1, 2, 3, 4, 5].map((star) => (
                              <div
                                key={star}
                                className="w-8 h-8 rounded-lg"
                                style={{
                                  backgroundColor:
                                    star <= 4
                                      ? colors.accent
                                      : `${colors.accent}30`,
                                }}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Spacing Between Cards */}
                {idx < experience.length - 1 && (
                  <div className="flex justify-center my-8">
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: colors.primary }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Compact Footer */}
      <div className="px-8 pb-8 grid grid-cols-2 gap-6">
        {education.length > 0 && (
          <section>
            <ContrastText
              backgroundColor={colors.primary}
              as="h3"
              className="text-lg font-black mb-4"
            >
              🎓 Education
            </ContrastText>
            {education.map((edu) => (
              <div
                key={edu.id}
                className="p-4 rounded-xl bg-white shadow-sm mb-3"
              >
                <h4 className="font-bold text-sm">{edu.degree}</h4>
                <p className="text-sm" style={{ color: colors.primary }}>
                  {edu.institution}
                </p>
                <p className="text-xs" style={{ color: colors.secondary }}>
                  {edu.graduationDate}
                </p>
              </div>
            ))}
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h3
              className="text-lg font-black mb-4"
              style={{ color: colors.primary }}
            >
              ⚡ Core Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {skills
                .flatMap((s) => s.items)
                .slice(0, 12)
                .map((skill, idx) => (
                  <span
                    key={skill}
                    className="px-3 py-2 rounded-lg text-sm font-medium bg-white shadow-sm"
                    style={{
                      border: `2px solid ${colors.primary}30`,
                      color: colors.primary,
                    }}
                  >
                    {skill}
                  </span>
                ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
