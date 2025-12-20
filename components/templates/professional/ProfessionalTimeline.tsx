import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalTimeline({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-12 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Header */}
      <header className="mb-10">
        <h1
          className="text-5xl font-bold mb-2"
          style={{ color: colors.primary }}
        >
          {personalInfo.name}
        </h1>
        <h2 className="text-2xl mb-6" style={{ color: colors.secondary }}>
          {personalInfo.title}
        </h2>
        <div
          className="flex gap-8 text-sm pb-6 border-b"
          style={{ borderColor: colors.primary }}
        >
          {personalInfo.email && (
            <span>
              <strong>Email:</strong> {personalInfo.email}
            </span>
          )}
          {personalInfo.phone && (
            <span>
              <strong>Phone:</strong> {personalInfo.phone}
            </span>
          )}
          {personalInfo.location && (
            <span>
              <strong>Location:</strong> {personalInfo.location}
            </span>
          )}
        </div>
      </header>

      {/* Professional Summary */}
      {personalInfo.summary && (
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-4 uppercase tracking-wide"
            style={{ color: colors.primary }}
          >
            Professional Summary
          </h3>
          <p
            className="leading-relaxed pl-6 border-l-4"
            style={{ borderColor: colors.accent }}
          >
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Experience Timeline */}
      {experience.length > 0 && (
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-6 uppercase tracking-wide"
            style={{ color: colors.primary }}
          >
            Professional Experience
          </h3>
          <div className="relative pl-8">
            {/* Timeline Line */}
            <div
              className="absolute left-2 top-0 bottom-0 w-0.5"
              style={{ backgroundColor: colors.accent }}
            />

            <div className="space-y-8">
              {experience.map((exp) => (
                <div key={exp.id} className="relative">
                  {/* Timeline Dot */}
                  <div
                    className="absolute -left-6 top-2 w-4 h-4 rounded-full border-4 border-white"
                    style={{ backgroundColor: colors.primary }}
                  />

                  <div>
                    <div className="flex justify-between items-baseline mb-2">
                      <h4 className="text-xl font-bold">{exp.position}</h4>
                      <ContrastText
                        backgroundColor={colors.accent}
                        className="px-4 py-1 rounded-full text-sm font-semibold"
                      >
                        {exp.startDate} -{" "}
                        {exp.current ? "Present" : exp.endDate}
                      </ContrastText>
                    </div>
                    <p
                      className="text-lg font-semibold mb-3"
                      style={{ color: colors.primary }}
                    >
                      {exp.company}
                    </p>
                    <ul className="space-y-2">
                      {exp.description.map((desc, idx) => (
                        <li
                          key={`description-${idx}`}
                          className="flex items-start gap-3"
                        >
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: colors.primary }}
                          />
                          <span className="leading-relaxed">{desc}</span>
                        </li>
                      ))}
                    </ul>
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
            <h3
              className="text-lg font-bold mb-4 uppercase tracking-wide"
              style={{ color: colors.primary }}
            >
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="pl-6 border-l-4"
                  style={{ borderColor: colors.accent }}
                >
                  <h4 className="font-bold text-base">{edu.degree}</h4>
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
              className="text-lg font-bold mb-4 uppercase tracking-wide"
              style={{ color: colors.primary }}
            >
              Skills & Expertise
            </h3>
            <div className="space-y-3">
              {skills.map((skillGroup, idx) => (
                <div key={`skills-${idx}`}>
                  <h4 className="font-bold text-sm mb-2">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, skillIdx) => (
                      <span
                        key={skill}
                        className="px-3 py-1 text-xs rounded-full font-medium"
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
