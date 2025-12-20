import { ResumeData, StyleConfig } from "@/lib/types/resume";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function MinimalistAlign({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-16 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#1a202c" }}
    >
      {/* Perfectly Aligned Header */}
      <header className="mb-14">
        <div className="grid grid-cols-3 gap-8 items-end mb-8">
          <div className="col-span-2">
            <h1
              className="text-5xl font-light leading-none"
              style={{ color: colors.primary }}
            >
              {personalInfo.name}
            </h1>
          </div>
          <div className="text-right">
            <div
              className="text-xs uppercase tracking-widest font-medium mb-2"
              style={{ color: colors.secondary }}
            >
              Resume
            </div>
          </div>
        </div>
        <div
          className="h-px w-full mb-8"
          style={{ backgroundColor: colors.primary }}
        />
        <div className="grid grid-cols-3 gap-8">
          <div className="col-span-2">
            <h2
              className="text-xl font-light"
              style={{ color: colors.secondary }}
            >
              {personalInfo.title}
            </h2>
          </div>
          <div className="text-right text-sm space-y-1">
            {personalInfo.email && <div>{personalInfo.email}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {personalInfo.location && <div>{personalInfo.location}</div>}
          </div>
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-12">
          <p className="leading-relaxed font-light">{personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-12">
          <h3
            className="text-xs uppercase tracking-widest mb-8 font-medium pb-2 border-b"
            style={{ color: colors.primary, borderColor: colors.primary }}
          >
            Professional Experience
          </h3>

          <div className="space-y-10">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="grid grid-cols-3 gap-8 mb-3">
                  <div className="col-span-2">
                    <h4 className="text-xl font-medium mb-1">{exp.position}</h4>
                    <p
                      className="font-medium"
                      style={{ color: colors.primary }}
                    >
                      {exp.company}
                    </p>
                  </div>
                  <div
                    className="text-right text-sm font-light"
                    style={{ color: colors.secondary }}
                  >
                    {exp.startDate}
                    <br />
                    {exp.current ? "Present" : exp.endDate}
                  </div>
                </div>
                <ul className="space-y-2 font-light text-sm leading-relaxed">
                  {exp.description.map((desc, idx) => (
                    <li key={idx}>{desc}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Skills */}
      <div className="grid grid-cols-2 gap-12">
        {education.length > 0 && (
          <section>
            <h3
              className="text-xs uppercase tracking-widest mb-6 font-medium pb-2 border-b"
              style={{ color: colors.primary, borderColor: colors.primary }}
            >
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h4 className="font-medium">{edu.degree}</h4>
                  <p
                    className="text-sm font-light"
                    style={{ color: colors.secondary }}
                  >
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
              className="text-xs uppercase tracking-widest mb-6 font-medium pb-2 border-b"
              style={{ color: colors.primary, borderColor: colors.primary }}
            >
              Skills
            </h3>
            <div className="space-y-3">
              {skills.map((skillGroup, idx) => (
                <div key={idx}>
                  <h4 className="font-medium text-sm mb-1">
                    {skillGroup.category}
                  </h4>
                  <p
                    className="text-sm font-light"
                    style={{ color: colors.secondary }}
                  >
                    {skillGroup.items.join(", ")}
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
