import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalCareerPath({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-14 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Header */}
      <header className="mb-12">
        <h1
          className="text-6xl font-bold mb-3"
          style={{ color: colors.primary }}
        >
          {personalInfo.name}
        </h1>
        <div className="flex items-center gap-4 mb-6">
          <div
            className="h-1 w-24"
            style={{ backgroundColor: colors.accent }}
          />
          <ContrastText
            backgroundColor={colors.accent}
            as="h2"
            className="text-2xl"
          >
            {personalInfo.title}
          </ContrastText>
        </div>
        <div className="flex gap-6 text-sm">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-10">
          <div className="flex items-start gap-4">
            <div
              className="w-2 h-20"
              style={{ backgroundColor: colors.accent }}
            />
            <div>
              <ContrastText
                backgroundColor={colors.accent}
                as="h3"
                className="text-xl font-bold mb-3 uppercase"
              >
                Career Overview
              </ContrastText>
              <p className="leading-relaxed text-base">
                {personalInfo.summary}
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Career Path Timeline */}
      {experience.length > 0 && (
        <section className="mb-10">
          <div className="flex items-start gap-4 mb-8">
            <div
              className="w-2 h-20"
              style={{ backgroundColor: colors.primary }}
            />
            <ContrastText
              backgroundColor={colors.primary}
              as="h3"
              className="text-xl font-bold pt-6 uppercase"
            >
              Career Path
            </ContrastText>
          </div>

          <div className="relative ml-8">
            {/* Timeline Path */}
            <div
              className="absolute left-0 top-0 bottom-0 w-1"
              style={{
                background: `linear-gradient(180deg, ${colors.primary}, ${colors.accent})`,
              }}
            />

            <div className="space-y-0">
              {experience.map((exp, idx) => (
                <div key={exp.id} className="relative pb-12 last:pb-0">
                  {/* Timeline Marker */}
                  <div className="absolute -left-2 top-0 flex items-center">
                    <div
                      className="w-5 h-5 rounded-full border-4 border-white"
                      style={{ backgroundColor: colors.primary }}
                    />
                    {/* Horizontal line to content */}
                    <div
                      className="h-0.5 w-8"
                      style={{ backgroundColor: colors.primary }}
                    />
                  </div>

                  {/* Content Card */}
                  <div className="ml-14">
                    {/* Date Range Banner */}
                    <div
                      className="inline-block px-4 py-1 mb-3 rounded-full text-sm font-bold"
                      style={{
                        background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                      }}
                    >
                      {exp.startDate} → {exp.current ? "Present" : exp.endDate}
                      {exp.current && " • CURRENT ROLE"}
                    </div>

                    {/* Job Details */}
                    <div
                      className="p-6 rounded-xl"
                      style={{
                        backgroundColor: `${colors.primary}05`,
                        borderLeft: `4px solid ${colors.accent}`,
                      }}
                    >
                      <ContrastText
                        backgroundColor={colors.primary}
                        as="h4"
                        className="text-xl font-bold mb-2"
                      >
                        {exp.position}
                      </ContrastText>
                      <p
                        className="text-lg font-semibold mb-4"
                        style={{ color: colors.primary }}
                      >
                        {exp.company}
                        {exp.location && ` • ${exp.location}`}
                      </p>

                      <div className="space-y-2">
                        {exp.description.map((desc, descIdx) => (
                          <div
                            key={`${exp.id}-desc-${descIdx}`}
                            className="flex items-start gap-3"
                          >
                            <div
                              className="mt-2 w-2 h-2 rounded-full flex-shrink-0"
                              style={{ backgroundColor: colors.accent }}
                            />
                            <p className="leading-relaxed">{desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Education & Skills */}
      <div className="grid grid-cols-2 gap-10">
        {education.length > 0 && (
          <section>
            <div className="flex items-start gap-4 mb-6">
              <div
                className="w-2 h-16"
                style={{ backgroundColor: colors.secondary }}
              />
              <ContrastText
                backgroundColor={colors.secondary}
                as="h3"
                className="text-xl font-bold pt-4 uppercase"
              >
                Education
              </ContrastText>
            </div>
            <div className="ml-6 space-y-5">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h4 className="font-bold text-lg">{edu.degree}</h4>
                  <p
                    className="font-semibold"
                    style={{ color: colors.primary }}
                  >
                    {edu.institution}
                  </p>
                  <p className="text-sm" style={{ color: colors.secondary }}>
                    {edu.field && `${edu.field} • `}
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
                className="w-2 h-16"
                style={{ backgroundColor: colors.accent }}
              />
              <ContrastText
                backgroundColor={colors.accent}
                as="h3"
                className="text-xl font-bold pt-4 uppercase"
              >
                Expertise
              </ContrastText>
            </div>
            <div className="ml-6 space-y-4">
              {skills.map((skillGroup, idx) => (
                <div key={`experience-${idx}`}>
                  <h4 className="font-bold mb-2">{skillGroup.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, skillIdx) => (
                      <span
                        key={skill}
                        className="px-3 py-1 rounded-lg text-sm font-medium"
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
