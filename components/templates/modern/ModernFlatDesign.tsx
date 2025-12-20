import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ModernFlatDesign({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-gray-50 p-8 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Flat Header Card */}
      <header className="bg-white rounded-none shadow-sm p-10 mb-6">
        <h1
          className="text-6xl font-black mb-3"
          style={{ color: colors.primary }}
        >
          {personalInfo.name}
        </h1>
        <h2 className="text-2xl mb-8" style={{ color: colors.secondary }}>
          {personalInfo.title}
        </h2>
        <div className="flex gap-8 text-sm">
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <ContrastText
                backgroundColor={colors.primary}
                className="w-8 h-8 flex items-center justify-center"
              >
                @
              </ContrastText>
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <ContrastText
                backgroundColor={colors.accent}
                className="w-8 h-8 flex items-center justify-center"
              >
                ☎
              </ContrastText>
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-2">
              <ContrastText
                backgroundColor={colors.secondary}
                className="w-8 h-8 flex items-center justify-center"
              >
                📍
              </ContrastText>
              <span>{personalInfo.location}</span>
            </div>
          )}
        </div>
      </header>

      {/* Summary Card */}
      {personalInfo.summary && (
        <div className="bg-white rounded-none shadow-sm p-8 mb-6">
          <div className="flex items-start gap-4">
            <div
              className="w-2 h-20"
              style={{ backgroundColor: colors.primary }}
            />
            <div>
              <ContrastText
                backgroundColor={colors.primary}
                as="h3"
                className="text-2xl font-black mb-4 uppercase"
              >
                About Me
              </ContrastText>
              <p className="leading-relaxed">{personalInfo.summary}</p>
            </div>
          </div>
        </div>
      )}

      {/* Experience Card */}
      {experience.length > 0 && (
        <div className="bg-white rounded-none shadow-sm p-8 mb-6">
          <div className="flex items-start gap-4 mb-6">
            <div
              className="w-2 h-20"
              style={{ backgroundColor: colors.accent }}
            />
            <ContrastText
              backgroundColor={colors.accent}
              as="h3"
              className="text-2xl font-black uppercase"
            >
              Work Experience
            </ContrastText>
          </div>

          <div className="space-y-8 pl-6">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-start mb-3">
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
                    className="px-4 py-2 text-sm font-bold"
                    style={{
                      backgroundColor: `${colors.accent}20`,
                      color: colors.accent,
                    }}
                  >
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </div>
                </div>
                <ul className="space-y-2">
                  {exp.description.map((desc, idx) => (
                    <li
                      key={`description-${idx}`}
                      className="flex items-start gap-3"
                    >
                      <div
                        className="mt-2 w-2 h-2"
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
      )}

      {/* Education & Skills Cards */}
      <div className="grid grid-cols-2 gap-6">
        {education.length > 0 && (
          <div className="bg-white rounded-none shadow-sm p-8">
            <div className="flex items-start gap-4 mb-6">
              <div
                className="w-2 h-16"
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
            <div className="space-y-4 pl-6">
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
          </div>
        )}

        {skills.length > 0 && (
          <div className="bg-white rounded-none shadow-sm p-8">
            <div className="flex items-start gap-4 mb-6">
              <div
                className="w-2 h-16"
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
            <div className="space-y-4 pl-6">
              {skills.map((skillGroup, idx) => (
                <div key={`skills-${idx}`}>
                  <h4 className="font-semibold text-sm mb-2">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, skillIdx) => (
                      <ContrastText
                        key={`skill-${idx}-${skillIdx}`}
                        backgroundColor={colors.primary}
                        className="px-3 py-1 text-xs font-medium"
                      >
                        {skill}
                      </ContrastText>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
