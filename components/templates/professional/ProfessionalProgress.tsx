import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalProgress({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Modern Header */}
      <header
        className="p-10"
        style={{ backgroundColor: `${colors.primary}10` }}
      >
        <h1
          className="text-5xl font-black mb-2"
          style={{ color: colors.primary }}
        >
          {personalInfo.name}
        </h1>
        <h2 className="text-2xl mb-6" style={{ color: colors.secondary }}>
          {personalInfo.title}
        </h2>
        <div className="flex gap-6 text-sm">
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-2">
              <div
                className="w-2 h-2 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />
              <span>{personalInfo.location}</span>
            </div>
          )}
        </div>
      </header>

      <div className="p-10">
        {/* Summary */}
        {personalInfo.summary && (
          <section className="mb-10">
            <p className="text-lg leading-relaxed">{personalInfo.summary}</p>
          </section>
        )}

        {/* Career Progress Timeline */}
        {experience.length > 0 && (
          <section className="mb-10">
            <ContrastText
              backgroundColor={colors.primary}
              as="h3"
              className="text-2xl font-black mb-8 uppercase"
            >
              Career Progress
            </ContrastText>

            <div className="space-y-8">
              {experience.map((exp, idx) => (
                <div key={exp.id}>
                  {/* Progress Step */}
                  <div className="flex items-start gap-6">
                    {/* Step Number */}
                    <div
                      className="w-16 h-16 rounded-full flex items-center justify-center font-black text-2xl flex-shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                      }}
                    >
                      {experience.length - idx}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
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
                        <div
                          className="px-4 py-2 rounded-lg text-sm font-bold"
                          style={{
                            backgroundColor: exp.current
                              ? colors.accent
                              : `${colors.primary}20`,
                            color: exp.current ? "white" : colors.primary,
                          }}
                        >
                          {exp.startDate} -{" "}
                          {exp.current ? "CURRENT" : exp.endDate}
                        </div>
                      </div>

                      {/* Progress bar visual */}
                      <div className="mb-4">
                        <div
                          className="h-2 rounded-full overflow-hidden"
                          style={{ backgroundColor: `${colors.primary}20` }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${
                                exp.current ? 100 : 75 + ((idx * 5) % 25)
                              }%`,
                              background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                            }}
                          />
                        </div>
                      </div>

                      <ul className="space-y-2">
                        {exp.description.map((desc, descIdx) => (
                          <li
                            key={`${exp.id}-desc-${descIdx}`}
                            className="flex items-start gap-3"
                          >
                            <span
                              className="mt-1.5 text-lg"
                              style={{ color: colors.accent }}
                            >
                              ✓
                            </span>
                            <span className="leading-relaxed">{desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Connector */}
                  {idx < experience.length - 1 && (
                    <div
                      className="ml-8 my-6 h-8 w-0.5"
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
                className="text-xl font-black mb-6 uppercase"
                style={{ color: colors.primary }}
              >
                Education
              </h3>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-4 rounded-xl border-l-4"
                    style={{
                      borderColor: colors.secondary,
                      backgroundColor: `${colors.secondary}10`,
                    }}
                  >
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
              <h3
                className="text-xl font-black mb-6 uppercase"
                style={{ color: colors.primary }}
              >
                Skills
              </h3>
              <div className="space-y-4">
                {skills.map((skillGroup, idx) => (
                  <div key={`experience-${idx}`}>
                    <h4 className="font-bold mb-2">{skillGroup.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, skillIdx) => (
                        <span
                          key={skill}
                          className="px-3 py-1 rounded-full text-sm font-medium"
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
