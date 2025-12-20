import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalBold({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Bold Header Section */}
      <header className="bg-gray-900 p-10">
        <ContrastText
          backgroundColor="#111827"
          as="h1"
          className="text-5xl font-black mb-3 uppercase tracking-tight"
        >
          {personalInfo.name}
        </ContrastText>
        <div className="flex items-center gap-4 mb-6">
          <div
            className="h-1 w-20"
            style={{ backgroundColor: colors.accent }}
          />
          <ContrastText
            backgroundColor="#111827"
            as="h2"
            className="text-2xl font-light"
          >
            {personalInfo.title}
          </ContrastText>
        </div>
        <ContrastText
          backgroundColor="#111827"
          className="grid grid-cols-3 gap-4 text-sm"
        >
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <span className="font-bold">Email:</span>
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <span className="font-bold">Phone:</span>
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-2">
              <span className="font-bold">Location:</span>
              <span>{personalInfo.location}</span>
            </div>
          )}
        </ContrastText>
      </header>

      <div className="p-10">
        {/* Professional Summary */}
        {personalInfo.summary && (
          <section className="mb-8">
            <div className="flex items-start gap-4">
              <div
                className="w-1 h-16 flex-shrink-0"
                style={{ backgroundColor: colors.accent }}
              />
              <div>
                <h3
                  className="text-xl font-black mb-3 uppercase"
                  style={{ color: colors.primary }}
                >
                  Professional Summary
                </h3>
                <p className="leading-relaxed text-base">
                  {personalInfo.summary}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Core Competencies */}
        {skills.length > 0 && (
          <section className="mb-8">
            <div className="flex items-start gap-4">
              <div
                className="w-1 h-16 flex-shrink-0"
                style={{ backgroundColor: colors.accent }}
              />
              <div className="flex-1">
                <ContrastText
                  backgroundColor={colors.accent}
                  as="h3"
                  className="text-xl font-black mb-4 uppercase"
                >
                  Core Competencies
                </ContrastText>
                <div className="grid grid-cols-3 gap-3">
                  {skills
                    .flatMap((s) => s.items)
                    .map((skill, idx) => (
                      <div key={idx} className="flex items-center gap-2">
                        <div
                          className="w-2 h-2"
                          style={{ backgroundColor: colors.accent }}
                        />
                        <span className="font-medium">{skill}</span>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          </section>
        )}

        {/* Professional Experience */}
        {experience.length > 0 && (
          <section className="mb-8">
            <div className="flex items-start gap-4">
              <div
                className="w-1 flex-1 flex-shrink-0"
                style={{ backgroundColor: colors.accent }}
              />
              <div className="flex-1" style={{ width: "calc(100% - 1.5rem)" }}>
                <ContrastText
                  backgroundColor={colors.accent}
                  as="h3"
                  className="text-xl font-black mb-6 uppercase"
                >
                  Professional Experience
                </ContrastText>
                <div className="space-y-6">
                  {experience.map((exp) => (
                    <div key={exp.id}>
                      <div className="flex justify-between items-start mb-2">
                        <div>
                          <h4 className="text-xl font-bold">{exp.position}</h4>
                          <p
                            className="text-lg font-semibold"
                            style={{ color: colors.primary }}
                          >
                            {exp.company}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-bold">{exp.startDate}</p>
                          <p className="font-bold">
                            {exp.current ? "Present" : exp.endDate}
                          </p>
                        </div>
                      </div>
                      <ul className="space-y-2 mt-3">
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
              </div>
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <div className="flex items-start gap-4">
              <div
                className="w-1 h-16 flex-shrink-0"
                style={{ backgroundColor: colors.accent }}
              />
              <div className="flex-1">
                <ContrastText
                  backgroundColor={colors.accent}
                  as="h3"
                  className="text-xl font-black mb-4 uppercase"
                >
                  Education
                </ContrastText>
                <div className="grid grid-cols-2 gap-6">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <h4 className="font-bold text-lg">{edu.degree}</h4>
                      <p
                        className="font-semibold"
                        style={{ color: colors.primary }}
                      >
                        {edu.institution}
                      </p>
                      <p style={{ color: colors.secondary }}>
                        {edu.field} • {edu.graduationDate}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
