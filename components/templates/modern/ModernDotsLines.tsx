import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ModernDotsLines({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-10 shadow-lg relative"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Decorative dots background */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div
          className="w-full h-full"
          style={{
            backgroundImage: `radial-gradient(circle, ${colors.primary} 1px, transparent 1px)`,
            backgroundSize: "20px 20px",
          }}
        />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <header className="mb-10">
          <div className="flex items-center gap-4 mb-6">
            <div className="flex gap-2">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors.accent }}
              />
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors.secondary }}
              />
            </div>
            <div
              className="h-px flex-1"
              style={{ backgroundColor: colors.primary }}
            />
          </div>

          <ContrastText
            backgroundColor={colors.primary}
            as="h1"
            className="text-6xl font-black mb-3"
          >
            {personalInfo.name}
          </ContrastText>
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
                  style={{ backgroundColor: colors.accent }}
                />
                <span>{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2">
                <div
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: colors.secondary }}
                />
                <span>{personalInfo.location}</span>
              </div>
            )}
          </div>
        </header>

        {/* Summary */}
        {personalInfo.summary && (
          <section className="mb-10">
            <div className="flex items-center gap-4 mb-4">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />
              <ContrastText
                backgroundColor={colors.accent}
                as="h3"
                className="text-2xl font-black uppercase"
              >
                About
              </ContrastText>
              <div
                className="h-px flex-1"
                style={{ backgroundColor: `${colors.primary}30` }}
              />
            </div>
            <p className="leading-relaxed pl-8">{personalInfo.summary}</p>
          </section>
        )}

        {/* Experience with connected dots */}
        {experience.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-4 h-4 rounded-full"
                style={{ backgroundColor: colors.accent }}
              />
              <ContrastText
                backgroundColor={colors.accent}
                as="h3"
                className="text-2xl font-black uppercase"
              >
                Experience
              </ContrastText>
              <div
                className="h-px flex-1"
                style={{ backgroundColor: `${colors.primary}30` }}
              />
            </div>

            <div className="relative pl-8">
              {/* Vertical dotted line */}
              <div
                className="absolute left-2 top-0 bottom-0 w-px border-l-2 border-dotted"
                style={{ borderColor: colors.accent }}
              />

              <div className="space-y-8">
                {experience.map((exp) => (
                  <div key={exp.id} className="relative">
                    {/* Connection dot */}
                    <div
                      className="absolute -left-7 top-2 w-3 h-3 rounded-full border-4 border-white"
                      style={{ backgroundColor: colors.accent }}
                    />

                    <div className="flex justify-between items-baseline mb-2">
                      <ContrastText
                        backgroundColor={colors.accent}
                        as="h4"
                        className="font-bold text-lg"
                      >
                        {exp.position}
                      </ContrastText>
                      <div className="flex items-center gap-2">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: colors.accent }}
                        />
                        <span
                          className="text-sm"
                          style={{ color: colors.secondary }}
                        >
                          {exp.startDate} -{" "}
                          {exp.current ? "Present" : exp.endDate}
                        </span>
                      </div>
                    </div>
                    <p
                      className="font-semibold mb-3"
                      style={{ color: colors.primary }}
                    >
                      {exp.company}
                    </p>
                    <ul className="space-y-1">
                      {exp.description.map((desc, idx) => (
                        <li
                          key={`description-${idx}`}
                          className="flex items-start gap-3"
                        >
                          <div
                            className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: colors.primary }}
                          />
                          <span className="leading-relaxed">{desc}</span>
                        </li>
                      ))}
                    </ul>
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
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: colors.secondary }}
                />
                <ContrastText
                  backgroundColor={colors.primary}
                  as="h3"
                  className="text-xl font-black uppercase"
                >
                  Education
                </ContrastText>
              </div>
              <div className="space-y-4 pl-8">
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
              <div className="flex items-center gap-4 mb-4">
                <div
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: colors.accent }}
                />
                <ContrastText
                  backgroundColor={colors.accent}
                  as="h3"
                  className="text-xl font-black uppercase"
                >
                  Skills
                </ContrastText>
              </div>
              <div className="space-y-3 pl-8">
                {skills.map((skillGroup, idx) => (
                  <div key={`skills-${idx}`}>
                    <h4 className="font-semibold text-sm mb-2">
                      {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, skillIdx) => (
                        <div key={skill} className="flex items-center gap-2">
                          <div
                            className="w-1.5 h-1.5 rounded-full"
                            style={{ backgroundColor: colors.primary }}
                          />
                          <span className="text-sm">{skill}</span>
                        </div>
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
