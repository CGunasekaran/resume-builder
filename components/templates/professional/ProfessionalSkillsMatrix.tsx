import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalSkillsMatrix({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  const getSkillProficiency = (index: number): number => {
    const proficiencies = [5, 4, 5, 4, 3, 5, 4, 4, 5, 3];
    return proficiencies[index % proficiencies.length];
  };

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-14 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Header */}
      <header className="mb-10">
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
        <div className="flex gap-8 text-sm">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-10">
          <div
            className="p-6 rounded-xl border-l-4"
            style={{
              borderColor: colors.accent,
              backgroundColor: `${colors.primary}05`,
            }}
          >
            <p className="leading-relaxed text-lg">{personalInfo.summary}</p>
          </div>
        </section>
      )}

      {/* Skills Matrix */}
      {skills.length > 0 && (
        <section className="mb-10">
          <h3
            className="text-2xl font-bold mb-8 uppercase"
            style={{ color: colors.primary }}
          >
            Skills Matrix
          </h3>

          <div className="space-y-8">
            {skills.map((skillGroup, groupIdx) => (
              <div key={groupIdx}>
                <div className="flex items-center gap-4 mb-5">
                  <ContrastText
                    backgroundColor={colors.primary}
                    className="w-12 h-12 rounded-lg flex items-center justify-center font-bold text-xl"
                  >
                    {groupIdx + 1}
                  </ContrastText>
                  <h4
                    className="text-xl font-bold"
                    style={{ color: colors.secondary }}
                  >
                    {skillGroup.category}
                  </h4>
                </div>

                <div className="grid grid-cols-1 gap-4 ml-16">
                  {skillGroup.items.map((skill, idx) => {
                    const proficiency = getSkillProficiency(
                      groupIdx * 10 + idx
                    );
                    return (
                      <div key={idx} className="flex items-center gap-4">
                        <div className="w-48 font-semibold">{skill}</div>

                        {/* Dot-based proficiency indicator */}
                        <div className="flex gap-2">
                          {[1, 2, 3, 4, 5].map((level) => (
                            <div
                              key={level}
                              className="w-4 h-4 rounded-full border-2 transition-all"
                              style={{
                                backgroundColor:
                                  level <= proficiency
                                    ? colors.primary
                                    : "transparent",
                                borderColor: colors.primary,
                              }}
                            />
                          ))}
                        </div>

                        {/* Bar visualization */}
                        <div className="flex-1">
                          <div
                            className="h-2 rounded-full overflow-hidden"
                            style={{ backgroundColor: `${colors.primary}20` }}
                          >
                            <div
                              className="h-full rounded-full"
                              style={{
                                width: `${(proficiency / 5) * 100}%`,
                                background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                              }}
                            />
                          </div>
                        </div>

                        {/* Level label */}
                        <div className="w-24 text-right">
                          <ContrastText
                            backgroundColor={colors.accent}
                            className="px-3 py-1 rounded-full text-xs font-bold"
                          >
                            {proficiency === 5
                              ? "Expert"
                              : proficiency === 4
                              ? "Advanced"
                              : proficiency === 3
                              ? "Intermediate"
                              : "Proficient"}
                          </ContrastText>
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
            className="text-2xl font-bold mb-6 uppercase"
            style={{ color: colors.primary }}
          >
            Professional Experience
          </h3>
          <div className="space-y-6">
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
                <ul className="space-y-1 text-sm">
                  {exp.description.map((desc, idx) => (
                    <li
                      key={`description-${idx}`}
                      className="flex items-start gap-2"
                    >
                      <span style={{ color: colors.accent }}>▸</span>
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
            className="text-2xl font-bold mb-6 uppercase"
            style={{ color: colors.primary }}
          >
            Education
          </h3>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id}>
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
