import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalSkillsFocused({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Bold Header */}
      <header className="bg-gray-900 p-10">
        <ContrastText
          backgroundColor="#111827"
          as="h1"
          className="text-5xl font-black mb-3"
        >
          {personalInfo.name}
        </ContrastText>
        <ContrastText
          backgroundColor="#111827"
          as="h2"
          className="text-2xl mb-6 font-light"
        >
          {personalInfo.title}
        </ContrastText>
        <ContrastText backgroundColor="#111827" className="flex gap-6 text-sm">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </ContrastText>
      </header>

      <div className="p-10">
        {/* Summary */}
        {personalInfo.summary && (
          <section className="mb-10">
            <p className="text-lg leading-relaxed">{personalInfo.summary}</p>
          </section>
        )}

        {/* Featured Skills Section */}
        {skills.length > 0 && (
          <section className="mb-10">
            <h3
              className="text-3xl font-black mb-8 uppercase"
              style={{ color: colors.primary }}
            >
              Technical Expertise
            </h3>

            <div className="space-y-8">
              {skills.map((skillGroup, groupIdx) => (
                <div key={groupIdx}>
                  {/* Category Header */}
                  <div
                    className="flex items-center gap-4 mb-5 pb-3 border-b-2"
                    style={{ borderColor: colors.accent }}
                  >
                    <ContrastText
                      backgroundColor={colors.primary}
                      className="px-4 py-2 rounded-lg font-bold"
                    >
                      {skillGroup.category}
                    </ContrastText>
                  </div>

                  {/* Skills with bars */}
                  <div className="space-y-5">
                    {skillGroup.items.map((skill, idx) => {
                      const percentage = 75 + ((idx * 5) % 25);
                      return (
                        <div key={idx}>
                          <div className="flex justify-between items-center mb-2">
                            <span className="font-bold text-lg">{skill}</span>
                            <div className="flex items-center gap-3">
                              <div
                                className="text-sm font-semibold"
                                style={{ color: colors.secondary }}
                              >
                                {percentage}%
                              </div>
                              {/* Circular indicator */}
                              <div className="relative w-10 h-10">
                                <svg className="transform -rotate-90 w-10 h-10">
                                  <circle
                                    cx="20"
                                    cy="20"
                                    r="18"
                                    stroke={`${colors.primary}20`}
                                    strokeWidth="4"
                                    fill="none"
                                  />
                                  <circle
                                    cx="20"
                                    cy="20"
                                    r="18"
                                    stroke={colors.primary}
                                    strokeWidth="4"
                                    fill="none"
                                    strokeDasharray={`${
                                      (percentage / 100) * 113
                                    } 113`}
                                    strokeLinecap="round"
                                  />
                                </svg>
                              </div>
                            </div>
                          </div>

                          {/* Progress bar */}
                          <div
                            className="h-4 rounded-full overflow-hidden relative"
                            style={{ backgroundColor: `${colors.primary}10` }}
                          >
                            <div
                              className="h-full rounded-full relative overflow-hidden"
                              style={{
                                width: `${percentage}%`,
                                background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                              }}
                            >
                              {/* Animated stripes */}
                              <div
                                className="absolute inset-0 opacity-30"
                                style={{
                                  backgroundImage: `repeating-linear-gradient(
                                  45deg,
                                  transparent,
                                  transparent 10px,
                                  rgba(255,255,255,0.3) 10px,
                                  rgba(255,255,255,0.3) 20px
                                )`,
                                }}
                              />
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-10">
            <ContrastText
              backgroundColor={colors.primary}
              as="h1"
              className="text-3xl font-black mb-8 uppercase"
            >
              Work History
            </ContrastText>
            <div className="space-y-8">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="text-2xl font-bold mb-1">
                        {exp.position}
                      </h4>
                      <p
                        className="text-xl font-semibold"
                        style={{ color: colors.primary }}
                      >
                        {exp.company}
                      </p>
                    </div>
                    <ContrastText
                      backgroundColor={colors.accent}
                      className="px-4 py-2 rounded-lg text-sm font-bold"
                    >
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </ContrastText>
                  </div>
                  <ul className="space-y-2">
                    {exp.description.map((desc, idx) => (
                      <li
                        key={`description-${idx}`}
                        className="flex items-start gap-3"
                      >
                        <span
                          className="mt-2 w-2 h-2 rounded-full flex-shrink-0"
                          style={{ backgroundColor: colors.accent }}
                        />
                        <span className="leading-relaxed">{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h3
              className="text-3xl font-black mb-8 uppercase"
              style={{ color: colors.primary }}
            >
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-5 rounded-xl border-l-4"
                  style={{
                    borderColor: colors.accent,
                    backgroundColor: `${colors.primary}05`,
                  }}
                >
                  <h4 className="font-bold text-lg">{edu.degree}</h4>
                  <p
                    className="font-semibold"
                    style={{ color: colors.primary }}
                  >
                    {edu.institution}
                  </p>
                  <p style={{ color: colors.secondary }}>
                    {edu.field && `${edu.field} • `}
                    {edu.graduationDate}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
