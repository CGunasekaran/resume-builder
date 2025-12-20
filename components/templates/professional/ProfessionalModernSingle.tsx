import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";
import { getFontFamily } from "@/lib/utils/fontUtils";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalModernSingle({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;
  const fontFamilyCSS = getFontFamily(fontFamily);

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-12"
      style={{ fontFamily: fontFamilyCSS, color: "#000000" }}
    >
      {/* Modern Header with Background */}
      <header
        className="p-12 pb-10"
        style={{ backgroundColor: `${colors.primary}05` }}
      >
        <h1
          className="text-6xl font-bold mb-3"
          style={{ color: colors.primary }}
        >
          {personalInfo.name}
        </h1>
        <div className="flex items-center gap-4 mb-6">
          <div
            className="h-1 w-20"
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

      <div className="px-12 pb-12">
        {/* Professional Summary */}
        {personalInfo.summary && (
          <section className="mb-10 pt-10">
            <div className="flex items-start gap-4">
              <div
                className="w-1 h-16"
                style={{ backgroundColor: colors.accent }}
              />
              <div className="flex-1">
                <ContrastText
                  backgroundColor={colors.primary}
                  as="h3"
                  className="text-xl font-bold mb-4 uppercase tracking-wide"
                >
                  Professional Summary
                </ContrastText>
                <p className="leading-relaxed text-base">
                  {personalInfo.summary}
                </p>
              </div>
            </div>
          </section>
        )}

        {/* Professional Experience */}
        {experience.length > 0 && (
          <section className="mb-10">
            <div className="flex items-start gap-4 mb-6">
              <div
                className="w-1 h-16"
                style={{ backgroundColor: colors.primary }}
              />
              <ContrastText
                backgroundColor={colors.primary}
                as="h3"
                className="text-xl font-bold pt-4 uppercase tracking-wide"
              >
                Professional Experience
              </ContrastText>
            </div>

            <div className="space-y-8 ml-5">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="text-xl font-bold mb-1">{exp.position}</h4>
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
                    <div
                      className="px-4 py-2 rounded-lg text-sm font-bold"
                      style={{
                        backgroundColor: `${colors.accent}20`,
                        color: colors.accent,
                      }}
                    >
                      {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                    </div>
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
          <section className="mb-10">
            <div className="flex items-start gap-4 mb-6">
              <div
                className="w-1 h-16"
                style={{ backgroundColor: colors.secondary }}
              />
              <ContrastText
                backgroundColor={colors.secondary}
                as="h3"
                className="text-xl font-bold pt-4 uppercase tracking-wide"
              >
                Education
              </ContrastText>
            </div>

            <div className="space-y-5 ml-5">
              {education.map((edu) => (
                <div key={edu.id}>
                  <div className="flex justify-between items-baseline">
                    <div>
                      <h4 className="font-bold text-lg">{edu.degree}</h4>
                      <p
                        className="font-semibold"
                        style={{ color: colors.primary }}
                      >
                        {edu.institution}
                      </p>
                      {edu.field && (
                        <p style={{ color: colors.secondary }}>{edu.field}</p>
                      )}
                    </div>
                    <span
                      className="font-semibold"
                      style={{ color: colors.secondary }}
                    >
                      {edu.graduationDate}
                    </span>
                  </div>
                  {edu.gpa && <p className="text-sm mt-1">GPA: {edu.gpa}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <section>
            <div className="flex items-start gap-4 mb-6">
              <div
                className="w-1 h-16"
                style={{ backgroundColor: colors.accent }}
              />
              <ContrastText
                backgroundColor={colors.accent}
                as="h3"
                className="text-xl font-bold pt-4 uppercase tracking-wide"
              >
                Skills & Expertise
              </ContrastText>
            </div>

            <div className="ml-5 space-y-4">
              {skills.map((skillGroup, idx) => (
                <div key={`skills-${idx}`}>
                  <h4 className="font-bold mb-2">{skillGroup.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, skillIdx) => (
                      <span
                        key={skill}
                        className="px-4 py-1.5 rounded-lg text-sm font-medium"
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
