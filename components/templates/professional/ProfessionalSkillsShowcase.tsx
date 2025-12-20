import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalSkillsShowcase({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  // Function to get skill proficiency (you can make this dynamic)
  const getSkillLevel = (index: number) => {
    const levels = [95, 90, 85, 92, 88, 87, 93, 85, 90, 86];
    return levels[index % levels.length];
  };

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-12 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Header */}
      <header className="mb-10 text-center">
        <h1
          className="text-5xl font-bold mb-3"
          style={{ color: colors.primary }}
        >
          {personalInfo.name}
        </h1>
        <h2 className="text-2xl mb-6" style={{ color: colors.secondary }}>
          {personalInfo.title}
        </h2>
        <div className="flex justify-center gap-6 text-sm mb-6">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>•</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>•</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
        <div
          className="h-1 w-32 mx-auto"
          style={{ backgroundColor: colors.primary }}
        />
      </header>

      {/* Professional Summary */}
      {personalInfo.summary && (
        <section className="mb-10">
          <ContrastText
            backgroundColor={colors.primary}
            as="h3"
            className="text-lg font-bold mb-4 uppercase tracking-wide text-center"
          >
            Professional Summary
          </ContrastText>
          <p className="leading-relaxed text-center max-w-4xl mx-auto">
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Skills Section - Featured */}
      {skills.length > 0 && (
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-8 uppercase tracking-wide text-center"
            style={{ color: colors.primary }}
          >
            Core Skills & Expertise
          </h3>

          <div className="max-w-4xl mx-auto space-y-8">
            {skills.map((skillGroup, groupIdx) => (
              <div key={groupIdx}>
                <h4
                  className="text-xl font-bold mb-6 flex items-center gap-3"
                  style={{ color: colors.secondary }}
                >
                  <div
                    className="w-2 h-2 rounded-full"
                    style={{ backgroundColor: colors.accent }}
                  />
                  {skillGroup.category}
                </h4>

                <div className="grid grid-cols-2 gap-6">
                  {skillGroup.items.map((skill, idx) => {
                    const level = getSkillLevel(groupIdx * 10 + idx);
                    return (
                      <div key={idx}>
                        <div className="flex justify-between items-center mb-2">
                          <span className="font-semibold">{skill}</span>
                          <span
                            className="text-sm font-bold"
                            style={{ color: colors.primary }}
                          >
                            {level}%
                          </span>
                        </div>
                        <div
                          className="h-3 rounded-full overflow-hidden"
                          style={{ backgroundColor: `${colors.primary}15` }}
                        >
                          <div
                            className="h-full rounded-full transition-all duration-1000 relative overflow-hidden"
                            style={{
                              width: `${level}%`,
                              background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                            }}
                          >
                            {/* Shine effect */}
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white to-transparent opacity-20" />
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

      {/* Professional Experience */}
      {experience.length > 0 && (
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-6 uppercase tracking-wide text-center"
            style={{ color: colors.primary }}
          >
            Professional Experience
          </h3>

          <div className="max-w-4xl mx-auto space-y-8">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-3">
                  <div>
                    <h4 className="text-xl font-bold">{exp.position}</h4>
                    <p
                      className="text-lg font-semibold"
                      style={{ color: colors.primary }}
                    >
                      {exp.company}
                    </p>
                  </div>
                  <div
                    className="text-right text-sm font-semibold"
                    style={{ color: colors.secondary }}
                  >
                    <div>{exp.startDate}</div>
                    <div>{exp.current ? "Present" : exp.endDate}</div>
                  </div>
                </div>
                <ul className="space-y-2">
                  {exp.description.map((desc, idx) => (
                    <li
                      key={`description-${idx}`}
                      className="flex items-start gap-3"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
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
            className="text-lg font-bold mb-6 uppercase tracking-wide text-center"
            style={{ color: colors.primary }}
          >
            Education
          </h3>
          <div className="max-w-3xl mx-auto space-y-4">
            {education.map((edu) => (
              <div key={edu.id} className="text-center">
                <h4 className="font-bold text-lg">{edu.degree}</h4>
                <p style={{ color: colors.primary }}>{edu.institution}</p>
                <p className="text-sm" style={{ color: colors.secondary }}>
                  {edu.field && `${edu.field} • `}
                  {edu.graduationDate}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
