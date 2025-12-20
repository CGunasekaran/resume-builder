import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalSkillsDashboard({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-12 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Header */}
      <header
        className="mb-10 text-center pb-8 border-b-2"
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
        <div className="flex justify-center gap-6 text-sm">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>•</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>•</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-4 uppercase tracking-wide text-center"
            style={{ color: colors.primary }}
          >
            Professional Profile
          </h3>
          <p className="leading-relaxed text-center max-w-4xl mx-auto">
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Skills Dashboard */}
      {skills.length > 0 && (
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-8 uppercase tracking-wide text-center"
            style={{ color: colors.primary }}
          >
            Skills Dashboard
          </h3>

          <div className="max-w-5xl mx-auto">
            {skills.map((skillGroup, groupIdx) => (
              <div key={groupIdx} className="mb-10 last:mb-0">
                {/* Category with icon */}
                <div className="flex items-center justify-center gap-3 mb-6">
                  <ContrastText
                    backgroundColor={colors.primary}
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold"
                  >
                    {groupIdx + 1}
                  </ContrastText>
                  <h4
                    className="text-2xl font-bold"
                    style={{ color: colors.secondary }}
                  >
                    {skillGroup.category}
                  </h4>
                </div>

                {/* Skills in cards with progress */}
                <div className="grid grid-cols-3 gap-6">
                  {skillGroup.items.map((skill, idx) => {
                    const score = 7 + ((idx * 2) % 3);
                    const percentage = (score / 10) * 100;

                    return (
                      <div
                        key={idx}
                        className="p-5 rounded-xl text-center transition-transform hover:scale-105"
                        style={{
                          backgroundColor: `${colors.primary}05`,
                          border: `2px solid ${colors.primary}20`,
                        }}
                      >
                        {/* Skill name */}
                        <h5 className="font-bold mb-4 text-base">{skill}</h5>

                        {/* Circular progress */}
                        <div className="relative w-24 h-24 mx-auto mb-3">
                          <svg className="transform -rotate-90 w-24 h-24">
                            {/* Background circle */}
                            <circle
                              cx="48"
                              cy="48"
                              r="40"
                              stroke={`${colors.primary}20`}
                              strokeWidth="8"
                              fill="none"
                            />
                            {/* Progress circle */}
                            <circle
                              cx="48"
                              cy="48"
                              r="40"
                              stroke={colors.primary}
                              strokeWidth="8"
                              fill="none"
                              strokeDasharray={`${
                                (percentage / 100) * 251
                              } 251`}
                              strokeLinecap="round"
                            />
                          </svg>
                          {/* Score in center */}
                          <div className="absolute inset-0 flex items-center justify-center">
                            <span
                              className="text-3xl font-black"
                              style={{ color: colors.primary }}
                            >
                              {score}
                            </span>
                          </div>
                        </div>

                        {/* Bar indicator */}
                        <div
                          className="h-2 rounded-full overflow-hidden"
                          style={{ backgroundColor: `${colors.primary}20` }}
                        >
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${percentage}%`,
                              background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                            }}
                          />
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

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-6 uppercase tracking-wide text-center"
            style={{ color: colors.primary }}
          >
            Professional Experience
          </h3>
          <div className="max-w-4xl mx-auto space-y-6">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-2">
                  <h4 className="text-xl font-bold">{exp.position}</h4>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: colors.secondary }}
                  >
                    {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <p
                  className="text-lg font-semibold mb-3"
                  style={{ color: colors.primary }}
                >
                  {exp.company}
                </p>
                <ul className="space-y-1">
                  {exp.description.map((desc, idx) => (
                    <li
                      key={`description-${idx}`}
                      className="flex items-start gap-2"
                    >
                      <span style={{ color: colors.accent }}>•</span>
                      <span>{desc}</span>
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
