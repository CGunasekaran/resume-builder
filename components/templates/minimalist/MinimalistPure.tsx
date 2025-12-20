import { ResumeData, StyleConfig } from "@/lib/types/resume";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function MinimalistPure({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-20 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#2d3748" }}
    >
      {/* Ultra Minimal Header */}
      <header className="mb-16">
        <h1
          className="text-6xl font-light mb-4 tracking-tight"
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
        <div className="flex gap-8 text-sm font-light">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-16">
          <p className="text-lg leading-relaxed font-light max-w-4xl">
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-16">
          <h3
            className="text-xs uppercase tracking-widest mb-10 font-medium"
            style={{ color: colors.primary }}
          >
            Experience
          </h3>
          <div className="space-y-12">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-4">
                  <h4 className="text-2xl font-light">{exp.position}</h4>
                  <span
                    className="text-sm font-light"
                    style={{ color: colors.secondary }}
                  >
                    {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <p
                  className="text-lg font-medium mb-4"
                  style={{ color: colors.primary }}
                >
                  {exp.company}
                </p>
                <ul className="space-y-2 font-light">
                  {exp.description.map((desc, idx) => (
                    <li key={idx} className="pl-6 relative">
                      <span className="absolute left-0">—</span>
                      {desc}
                    </li>
                  ))}
                </ul>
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
                  <h4 className="font-medium mb-1">{edu.degree}</h4>
                  <p className="font-light" style={{ color: colors.secondary }}>
                    {edu.institution}
                  </p>
                  <p
                    className="text-sm font-light"
                    style={{ color: colors.secondary }}
                  >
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
                <div key={idx}>
                  <h4 className="font-medium mb-2">{skillGroup.category}</h4>
                  <p
                    className="font-light text-sm leading-relaxed"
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
