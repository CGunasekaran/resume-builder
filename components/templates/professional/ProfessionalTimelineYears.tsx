import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalTimelineYears({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-12 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Header */}
      <header
        className="mb-10 pb-8 border-b-2"
        style={{ borderColor: colors.primary }}
      >
        <h1
          className="text-5xl font-bold mb-3"
          style={{ color: colors.primary }}
        >
          {personalInfo.name}
        </h1>
        <h2 className="text-2xl mb-6" style={{ color: colors.secondary }}>
          {personalInfo.title}
        </h2>
        <div className="flex gap-8 text-sm">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>•</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>•</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Professional Summary */}
      {personalInfo.summary && (
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-4 uppercase tracking-wide"
            style={{ color: colors.primary }}
          >
            Professional Profile
          </h3>
          <p className="leading-relaxed">{personalInfo.summary}</p>
        </section>
      )}

      {/* Professional Experience Timeline */}
      {experience.length > 0 && (
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-8 uppercase tracking-wide"
            style={{ color: colors.primary }}
          >
            Professional Journey
          </h3>

          <div className="space-y-10">
            {experience.map((exp, idx) => (
              <div key={exp.id} className="relative">
                {/* Year Badge - Left Aligned */}
                <div className="flex gap-8">
                  <div className="w-24 flex-shrink-0">
                    <div
                      className="text-center p-3 rounded-lg"
                      style={{
                        backgroundColor: colors.primary,
                        color: "white",
                      }}
                    >
                      <div className="text-2xl font-bold">
                        {exp.startDate.split("-")[0]}
                      </div>
                      <div className="text-xs mt-1">
                        {exp.current ? "Present" : exp.endDate.split("-")[0]}
                      </div>
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    {/* Position Badge */}
                    <div className="mb-4">
                      <h4 className="text-2xl font-bold mb-2">
                        {exp.position}
                      </h4>
                      <div className="flex items-center gap-4 mb-2">
                        <p
                          className="text-lg font-semibold"
                          style={{ color: colors.primary }}
                        >
                          {exp.company}
                        </p>
                        {exp.current && (
                          <ContrastText
                            backgroundColor={colors.accent}
                            className="px-3 py-1 rounded-full text-xs font-bold"
                          >
                            CURRENT
                          </ContrastText>
                        )}
                      </div>
                      {exp.location && (
                        <p
                          className="text-sm"
                          style={{ color: colors.secondary }}
                        >
                          {exp.location}
                        </p>
                      )}
                    </div>

                    {/* Achievements */}
                    <div
                      className="p-5 rounded-lg"
                      style={{ backgroundColor: `${colors.primary}05` }}
                    >
                      <ul className="space-y-2">
                        {exp.description.map((desc, descIdx) => (
                          <li
                            key={`${exp.id}-desc-${descIdx}`}
                            className="flex items-start gap-3"
                          >
                            <div
                              className="mt-2 w-2 h-2 rounded-full flex-shrink-0"
                              style={{ backgroundColor: colors.accent }}
                            />
                            <span className="leading-relaxed">{desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Connector Line */}
                {idx < experience.length - 1 && (
                  <div
                    className="ml-12 mt-6 mb-6 h-8 w-0.5"
                    style={{ backgroundColor: `${colors.primary}30` }}
                  />
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Skills */}
      <div className="grid grid-cols-2 gap-10">
        {education.length > 0 && (
          <section>
            <h3
              className="text-lg font-bold mb-6 uppercase tracking-wide"
              style={{ color: colors.primary }}
            >
              Education
            </h3>
            <div className="space-y-5">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex items-start gap-4">
                    <ContrastText
                      backgroundColor={colors.secondary}
                      className="w-12 h-12 rounded-lg flex items-center justify-center font-bold flex-shrink-0"
                    >
                      {edu.graduationDate.split("-")[0].slice(-2)}
                    </ContrastText>
                    <div>
                      <h4 className="font-bold">{edu.degree}</h4>
                      <p style={{ color: colors.primary }}>{edu.institution}</p>
                      {edu.field && (
                        <p
                          className="text-sm"
                          style={{ color: colors.secondary }}
                        >
                          {edu.field}
                        </p>
                      )}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h3
              className="text-lg font-bold mb-6 uppercase tracking-wide"
              style={{ color: colors.primary }}
            >
              Skills
            </h3>
            <div className="space-y-4">
              {skills.map((skillGroup, idx) => (
                <div key={`experience-${idx}`}>
                  <h4 className="font-bold mb-2 text-sm">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, skillIdx) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded text-xs font-medium"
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
  );
}
