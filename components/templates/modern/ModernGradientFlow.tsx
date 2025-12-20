import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";
import { getFontFamily } from "@/lib/utils/fontUtils";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ModernGradientFlow({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;
  const fontFamilyCSS = getFontFamily(fontFamily);

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white shadow-lg overflow-hidden"
      style={{ fontFamily: fontFamilyCSS, color: "#000000" }}
    >
      {/* Gradient Header */}
      <header
        className="p-12 relative"
        style={{
          background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.accent} 100%)`,
        }}
      >
        <div className="relative z-10">
          <ContrastText
            backgroundColor={colors.primary}
            as="h1"
            className="text-6xl font-black mb-3 tracking-tight"
          >
            {personalInfo.name}
          </ContrastText>
          <div className="w-24 h-1 bg-white opacity-50 mb-4" />
          <ContrastText
            backgroundColor={colors.primary}
            as="h2"
            className="text-2xl font-light mb-8"
          >
            {personalInfo.title}
          </ContrastText>
          <div className="grid grid-cols-3 gap-6 text-sm">
            {personalInfo.email && (
              <div>
                <div className="opacity-75 mb-1">Email</div>
                <div className="font-semibold">{personalInfo.email}</div>
              </div>
            )}
            {personalInfo.phone && (
              <div>
                <div className="opacity-75 mb-1">Phone</div>
                <div className="font-semibold">{personalInfo.phone}</div>
              </div>
            )}
            {personalInfo.location && (
              <div>
                <div className="opacity-75 mb-1">Location</div>
                <div className="font-semibold">{personalInfo.location}</div>
              </div>
            )}
          </div>
        </div>

        {/* Decorative gradient circles */}
        <div
          className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full opacity-10"
          style={{ backgroundColor: "white" }}
        />
      </header>

      <div className="p-12">
        {/* Summary with gradient accent */}
        {personalInfo.summary && (
          <section className="mb-10">
            <div
              className="p-6 rounded-2xl relative overflow-hidden"
              style={{
                background: `linear-gradient(135deg, ${colors.primary}05, ${colors.accent}05)`,
              }}
            >
              <div
                className="absolute top-0 left-0 w-2 h-full"
                style={{
                  background: `linear-gradient(180deg, ${colors.primary}, ${colors.accent})`,
                }}
              />
              <p className="leading-relaxed pl-4">{personalInfo.summary}</p>
            </div>
          </section>
        )}

        {/* Experience with gradient markers */}
        {experience.length > 0 && (
          <section className="mb-10">
            <h3
              className="text-3xl font-black mb-8 uppercase"
              style={{
                background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
                backgroundClip: "text",
              }}
            >
              Experience
            </h3>
            <div className="space-y-8">
              {experience.map((exp, idx) => (
                <div key={exp.id} className="relative pl-8">
                  <div
                    className="absolute left-0 top-0 bottom-0 w-1 rounded-full"
                    style={{
                      background: `linear-gradient(180deg, ${colors.primary}, ${colors.accent})`,
                    }}
                  />
                  <div className="flex justify-between items-start mb-3">
                    <div>
                      <h4 className="text-2xl font-bold mb-1">
                        {exp.position}
                      </h4>
                      <p
                        className="text-lg font-semibold"
                        style={{
                          background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                          WebkitBackgroundClip: "text",
                          WebkitTextFillColor: "transparent",
                          backgroundClip: "text",
                        }}
                      >
                        {exp.company}
                      </p>
                    </div>
                    <div
                      className="px-4 py-2 rounded-full font-semibold text-sm"
                      style={{
                        background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                      }}
                    >
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </div>
                  </div>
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
              ))}
            </div>
          </section>
        )}

        {/* Education & Skills with gradient cards */}
        <div className="grid grid-cols-2 gap-8">
          {education.length > 0 && (
            <section>
              <ContrastText
                backgroundColor={colors.accent}
                as="h3"
                className="text-2xl font-black mb-6 uppercase"
              >
                Education
              </ContrastText>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-5 rounded-xl"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}10, ${colors.accent}10)`,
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
                      {edu.field} • {edu.graduationDate}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h3
                className="text-2xl font-black mb-6 uppercase"
                style={{
                  background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Skills
              </h3>
              <div className="space-y-4">
                {skills.map((skillGroup, idx) => (
                  <div key={`experience-${idx}`}>
                    <h4 className="font-bold mb-3">{skillGroup.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, skillIdx) => (
                        <span
                          key={skill}
                          className="px-4 py-2 rounded-full font-medium text-sm"
                          style={{
                            background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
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
