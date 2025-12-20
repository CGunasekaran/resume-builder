import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalSkillsRating({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  const getRating = (index: number): number => {
    const ratings = [5, 4, 5, 4, 3, 5, 4, 5, 4, 3];
    return ratings[index % ratings.length];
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
        <div className="flex gap-8 text-sm">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-10">
          <p className="text-lg leading-relaxed">{personalInfo.summary}</p>
        </section>
      )}

      {/* Skills with Star Ratings */}
      {skills.length > 0 && (
        <section className="mb-10">
          <h3
            className="text-2xl font-bold mb-8 uppercase"
            style={{ color: colors.primary }}
          >
            Professional Skills
          </h3>

          <div className="space-y-8">
            {skills.map((skillGroup, groupIdx) => (
              <div key={groupIdx}>
                <h4
                  className="text-xl font-bold mb-5 flex items-center gap-3"
                  style={{ color: colors.secondary }}
                >
                  <ContrastText
                    backgroundColor={colors.accent}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold"
                  >
                    {groupIdx + 1}
                  </ContrastText>
                  {skillGroup.category}
                </h4>

                <div className="grid grid-cols-2 gap-6">
                  {skillGroup.items.map((skill, idx) => {
                    const rating = getRating(groupIdx * 10 + idx);
                    const percentage = (rating / 5) * 100;

                    return (
                      <div key={idx} className="flex items-center gap-4">
                        <div className="w-40 font-semibold">{skill}</div>

                        {/* Star rating */}
                        <div className="flex gap-1">
                          {[1, 2, 3, 4, 5].map((star) => (
                            <svg
                              key={star}
                              className="w-5 h-5"
                              fill={star <= rating ? colors.accent : "none"}
                              stroke={colors.accent}
                              strokeWidth="1"
                              viewBox="0 0 24 24"
                            >
                              <path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z" />
                            </svg>
                          ))}
                        </div>

                        {/* Progress bar */}
                        <div className="flex-1">
                          <div
                            className="h-2 rounded-full overflow-hidden"
                            style={{ backgroundColor: `${colors.primary}20` }}
                          >
                            <div
                              className="h-full rounded-full transition-all"
                              style={{
                                width: `${percentage}%`,
                                background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                              }}
                            />
                          </div>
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
            Experience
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
                <ul className="space-y-1">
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
