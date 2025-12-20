import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalMinimal({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-16 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Minimal Header */}
      <header className="mb-12">
        <h1
          className="text-6xl font-light mb-3 tracking-tight"
          style={{ color: colors.primary }}
        >
          {personalInfo.name}
        </h1>
        <h2
          className="text-xl font-light mb-8 tracking-wide"
          style={{ color: colors.secondary }}
        >
          {personalInfo.title}
        </h2>
        <div className="flex gap-8 text-sm">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-12">
          <p className="text-lg leading-relaxed font-light">
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-12">
          <h3
            className="text-xs uppercase tracking-widest mb-8 font-medium"
            style={{ color: colors.primary }}
          >
            Experience
          </h3>
          <div className="space-y-10">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="grid grid-cols-4 gap-8 mb-4">
                  <div className="col-span-1">
                    <p
                      className="text-sm font-medium"
                      style={{ color: colors.secondary }}
                    >
                      {exp.startDate}—<br />
                      {exp.current ? "Present" : exp.endDate}
                    </p>
                  </div>
                  <div className="col-span-3">
                    <h4 className="text-2xl font-light mb-1">{exp.position}</h4>
                    <p
                      className="text-lg font-medium mb-4"
                      style={{ color: colors.primary }}
                    >
                      {exp.company}
                    </p>
                    <ul className="space-y-2">
                      {exp.description.map((desc, idx) => (
                        <li
                          key={`description-${idx}`}
                          className="leading-relaxed pl-4 relative"
                        >
                          <span
                            className="absolute left-0"
                            style={{ color: colors.primary }}
                          >
                            —
                          </span>
                          {desc}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Skills */}
      <div className="grid grid-cols-2 gap-16">
        {education.length > 0 && (
          <section>
            <h3
              className="text-xs uppercase tracking-widest mb-6 font-medium"
              style={{ color: colors.primary }}
            >
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h4 className="text-lg font-medium mb-1">{edu.degree}</h4>
                  <p style={{ color: colors.secondary }}>{edu.institution}</p>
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
              className="text-xs uppercase tracking-widest mb-6 font-medium"
              style={{ color: colors.primary }}
            >
              Skills
            </h3>
            <div className="space-y-4">
              {skills.map((skillGroup, idx) => (
                <div key={`skills-${idx}`}>
                  <h4 className="font-medium mb-2">{skillGroup.category}</h4>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: colors.secondary }}
                  >
                    {skillGroup.items.join(" · ")}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
