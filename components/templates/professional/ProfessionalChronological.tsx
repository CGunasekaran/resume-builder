import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalChronological({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-12 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Header */}
      <header
        className="text-center mb-10 pb-8 border-b"
        style={{ borderColor: colors.primary }}
      >
        <h1
          className="text-5xl font-bold mb-2"
          style={{ color: colors.primary }}
        >
          {personalInfo.name}
        </h1>
        <h2 className="text-xl mb-6" style={{ color: colors.secondary }}>
          {personalInfo.title}
        </h2>
        <div className="flex justify-center gap-4 text-sm">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>|</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>|</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-10">
          <h3
            className="text-center text-sm uppercase tracking-widest mb-4 font-bold"
            style={{ color: colors.primary }}
          >
            Professional Summary
          </h3>
          <p className="leading-relaxed text-center max-w-4xl mx-auto">
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Chronological Timeline */}
      {experience.length > 0 && (
        <section className="mb-10">
          <h3
            className="text-center text-sm uppercase tracking-widest mb-8 font-bold"
            style={{ color: colors.primary }}
          >
            Professional History
          </h3>

          <div className="max-w-4xl mx-auto">
            {experience.map((exp, idx) => (
              <div key={exp.id} className="relative mb-10 last:mb-0">
                {/* Timeline container */}
                <div className="flex gap-6">
                  {/* Date Column */}
                  <div className="w-32 text-right flex-shrink-0">
                    <IconBadge
                      backgroundColor={colors.primary}
                      className="inline-block px-4 py-2 rounded-lg font-bold text-sm"
                    >
                      {exp.startDate.split("-")[0]}
                    </IconBadge>
                    <div
                      className="text-sm mt-1"
                      style={{ color: colors.secondary }}
                    >
                      {exp.current ? "Present" : exp.endDate.split("-")[0]}
                    </div>
                  </div>

                  {/* Timeline Line */}
                  <div className="relative">
                    <div
                      className="absolute left-1/2 -translate-x-1/2 top-3 w-4 h-4 rounded-full border-4 border-white shadow-md"
                      style={{ backgroundColor: colors.accent }}
                    />
                    {idx < experience.length - 1 && (
                      <div
                        className="absolute left-1/2 -translate-x-1/2 top-7 bottom-0 w-0.5"
                        style={{ backgroundColor: `${colors.primary}30` }}
                      />
                    )}
                  </div>

                  {/* Content Column */}
                  <div className="flex-1 pb-8">
                    <div className="mb-3">
                      <ContrastText
                        backgroundColor={colors.accent}
                        as="h4"
                        className="text-xl font-bold mb-1"
                      >
                        {exp.position}
                      </ContrastText>
                      <p
                        className="text-lg font-semibold"
                        style={{ color: colors.primary }}
                      >
                        {exp.company}
                      </p>
                      {exp.location && (
                        <p
                          className="text-sm"
                          style={{ color: colors.secondary }}
                        >
                          {exp.location}
                        </p>
                      )}
                    </div>

                    <ul className="space-y-2">
                      {exp.description.map((desc, descIdx) => (
                        <li
                          key={`${exp.id}-desc-${descIdx}`}
                          className="flex items-start gap-2"
                        >
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: colors.primary }}
                          />
                          <span className="leading-relaxed">{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-10">
          <h3
            className="text-center text-sm uppercase tracking-widest mb-6 font-bold"
            style={{ color: colors.primary }}
          >
            Education
          </h3>
          <div className="max-w-3xl mx-auto space-y-4">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex items-center justify-between p-4 rounded-lg"
                style={{ backgroundColor: `${colors.primary}05` }}
              >
                <div>
                  <h4 className="font-bold text-lg">{edu.degree}</h4>
                  <p style={{ color: colors.primary }}>{edu.institution}</p>
                  {edu.field && (
                    <p className="text-sm" style={{ color: colors.secondary }}>
                      {edu.field}
                    </p>
                  )}
                </div>
                <ContrastText
                  backgroundColor={colors.secondary}
                  className="px-4 py-2 rounded-lg font-bold"
                >
                  {edu.graduationDate.split("-")[0]}
                </ContrastText>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <h3
            className="text-center text-sm uppercase tracking-widest mb-6 font-bold"
            style={{ color: colors.primary }}
          >
            Skills & Competencies
          </h3>
          <div className="max-w-4xl mx-auto space-y-4">
            {skills.map((skillGroup, idx) => (
              <div key={`experience-${idx}`} className="text-center">
                <h4 className="font-bold mb-3">{skillGroup.category}</h4>
                <div className="flex flex-wrap justify-center gap-2">
                  {skillGroup.items.map((skill, skillIdx) => (
                    <span
                      key={skill}
                      className="px-4 py-2 rounded-full text-sm font-medium"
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
  );
}
