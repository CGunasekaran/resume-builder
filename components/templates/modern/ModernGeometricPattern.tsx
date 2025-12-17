import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ModernGeometricPattern({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-10 shadow-lg relative overflow-hidden"
      style={{ fontFamily: fontFamily, color: colors.text }}
    >
      {/* Geometric Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <svg width="100%" height="100%">
          <defs>
            <pattern
              id="geometric"
              x="0"
              y="0"
              width="40"
              height="40"
              patternUnits="userSpaceOnUse"
            >
              <circle cx="10" cy="10" r="2" fill={colors.primary} />
              <rect
                x="25"
                y="5"
                width="10"
                height="10"
                fill={colors.accent}
                transform="rotate(45 30 10)"
              />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#geometric)" />
        </svg>
      </div>

      <div className="relative z-10">
        {/* Header with Geometric Shapes */}
        <header className="mb-10">
          <div className="flex items-center gap-6 mb-6">
            <div className="relative">
              <div
                className="w-24 h-24 flex items-center justify-center text-3xl font-black"
                style={{
                  backgroundColor: colors.primary,
                  clipPath:
                    "polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)",
                }}
              >
                {personalInfo.name.charAt(0)}
              </div>
              <div
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full"
                style={{ backgroundColor: colors.accent }}
              />
            </div>
            <div className="flex-1">
              <h1
                className="text-5xl font-black mb-2"
                style={{ color: colors.primary }}
              >
                {personalInfo.name}
              </h1>
              <h2 className="text-2xl" style={{ color: colors.secondary }}>
                {personalInfo.title}
              </h2>
            </div>
          </div>

          {/* Contact with Geometric Containers */}
          <div className="grid grid-cols-3 gap-4">
            {personalInfo.email && (
              <div
                className="flex items-center gap-3 p-3 rounded-lg"
                style={{ backgroundColor: `${colors.primary}10` }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center transform rotate-45"
                  style={{ backgroundColor: colors.primary }}
                >
                  <span className="transform -rotate-45">@</span>
                </div>
                <span className="text-sm">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div
                className="flex items-center gap-3 p-3 rounded-lg"
                style={{ backgroundColor: `${colors.accent}10` }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center"
                  style={{
                    backgroundColor: colors.accent,
                    clipPath:
                      "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                >
                  ☎
                </div>
                <span className="text-sm">{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div
                className="flex items-center gap-3 p-3 rounded-lg"
                style={{ backgroundColor: `${colors.secondary}10` }}
              >
                <div
                  className="w-10 h-10 flex items-center justify-center rounded-full"
                  style={{ backgroundColor: colors.secondary }}
                >
                  📍
                </div>
                <span className="text-sm">{personalInfo.location}</span>
              </div>
            )}
          </div>
        </header>

        {/* Summary */}
        {personalInfo.summary && (
          <section className="mb-8">
            <div className="flex items-start gap-4">
              <div
                className="w-12 h-12 flex-shrink-0 flex items-center justify-center font-bold"
                style={{
                  backgroundColor: colors.primary,
                  clipPath:
                    "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                }}
              >
                1
              </div>
              <div className="flex-1">
                <h3
                  className="text-2xl font-black mb-3 uppercase"
                  style={{ color: colors.primary }}
                >
                  About
                </h3>
                <p className="leading-relaxed">{personalInfo.summary}</p>
              </div>
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-8">
            <div className="flex items-start gap-4 mb-6">
              <div
                className="w-12 h-12 flex-shrink-0 flex items-center justify-center font-bold"
                style={{
                  backgroundColor: colors.primary,
                  clipPath:
                    "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                }}
              >
                2
              </div>
              <h3
                className="text-2xl font-black pt-2 uppercase"
                style={{ color: colors.primary }}
              >
                Experience
              </h3>
            </div>

            <div className="space-y-6 pl-16">
              {experience.map((exp, idx) => (
                <div key={exp.id} className="relative">
                  <div
                    className="absolute -left-8 top-2 w-4 h-4 transform rotate-45"
                    style={{ backgroundColor: colors.accent }}
                  />
                  <div className="flex justify-between items-baseline mb-2">
                    <h4 className="font-bold text-lg">{exp.position}</h4>
                    <span
                      className="text-xs px-3 py-1 rounded-full"
                      style={{ backgroundColor: colors.accent }}
                    >
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  <p
                    className="font-semibold mb-3"
                    style={{ color: colors.primary }}
                  >
                    {exp.company}
                  </p>
                  <ul className="space-y-1 text-sm">
                    {exp.description.map((desc, descIdx) => (
                      <li key={descIdx} className="flex items-start gap-2">
                        <span style={{ color: colors.accent }}>▸</span>
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Skills */}
        <div className="grid grid-cols-2 gap-8">
          {education.length > 0 && (
            <section>
              <div className="flex items-start gap-4 mb-6">
                <div
                  className="w-12 h-12 flex-shrink-0 flex items-center justify-center font-bold"
                  style={{
                    backgroundColor: colors.secondary,
                    clipPath:
                      "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                >
                  3
                </div>
                <h3
                  className="text-xl font-black pt-2 uppercase"
                  style={{ color: colors.primary }}
                >
                  Education
                </h3>
              </div>
              <div className="space-y-4 pl-16">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h4 className="font-bold">{edu.degree}</h4>
                    <p style={{ color: colors.primary }}>{edu.institution}</p>
                    <p className="text-sm" style={{ color: colors.secondary }}>
                      {edu.graduationDate}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <div className="flex items-start gap-4 mb-6">
                <div
                  className="w-12 h-12 flex-shrink-0 flex items-center justify-center font-bold"
                  style={{
                    backgroundColor: colors.accent,
                    clipPath:
                      "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                  }}
                >
                  4
                </div>
                <h3
                  className="text-xl font-black pt-2 uppercase"
                  style={{ color: colors.primary }}
                >
                  Skills
                </h3>
              </div>
              <div className="space-y-3 pl-16">
                {skills.map((skillGroup, idx) => (
                  <div key={idx}>
                    <h4 className="font-semibold text-sm mb-2">
                      {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, skillIdx) => (
                        <span
                          key={skillIdx}
                          className="px-3 py-1 text-xs font-medium"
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
    </div>
  );
}
