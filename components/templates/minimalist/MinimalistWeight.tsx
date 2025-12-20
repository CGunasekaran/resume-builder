import { ResumeData, StyleConfig } from "@/lib/types/resume";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function MinimalistWeight({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-18 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#1a202c" }}
    >
      {/* Header with Weight Contrast */}
      <header className="mb-14">
        <h1 className="mb-3" style={{ color: colors.primary }}>
          <span className="text-6xl font-thin">
            {personalInfo.name.split(" ")[0]}{" "}
          </span>
          <span className="text-6xl font-black">
            {personalInfo.name.split(" ")[1]}
          </span>
        </h1>
        <h2
          className="text-2xl font-light mb-8"
          style={{ color: colors.secondary }}
        >
          {personalInfo.title}
        </h2>
        <div className="flex gap-6 text-sm font-light">
          {personalInfo.email && (
            <span className="font-normal">{personalInfo.email}</span>
          )}
          {personalInfo.phone && (
            <span className="font-normal">{personalInfo.phone}</span>
          )}
          {personalInfo.location && (
            <span className="font-normal">{personalInfo.location}</span>
          )}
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
            className="text-sm uppercase tracking-widest mb-8 font-bold"
            style={{ color: colors.primary }}
          >
            Experience
          </h3>

          <div className="space-y-10">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-3">
                  <h4 className="text-2xl">
                    <span className="font-light">
                      {exp.position.split(" ").slice(0, -1).join(" ")}{" "}
                    </span>
                    <span className="font-bold">
                      {exp.position.split(" ").slice(-1)}
                    </span>
                  </h4>
                  <span
                    className="text-sm font-light"
                    style={{ color: colors.secondary }}
                  >
                    {exp.startDate} –{" "}
                    <span className="font-semibold">
                      {exp.current ? "Present" : exp.endDate}
                    </span>
                  </span>
                </div>
                <p
                  className="text-lg font-semibold mb-4"
                  style={{ color: colors.primary }}
                >
                  {exp.company}
                </p>
                <ul className="space-y-2 font-light leading-relaxed">
                  {exp.description.map((desc, idx) => (
                    <li key={idx} className="pl-6 relative">
                      <span className="absolute left-0 font-bold">—</span>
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
      <div className="grid grid-cols-2 gap-12">
        {education.length > 0 && (
          <section>
            <h3
              className="text-sm uppercase tracking-widest mb-6 font-bold"
              style={{ color: colors.primary }}
            >
              Education
            </h3>
            <div className="space-y-5">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h4 className="font-semibold mb-1">{edu.degree}</h4>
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
              className="text-sm uppercase tracking-widest mb-6 font-bold"
              style={{ color: colors.primary }}
            >
              Skills
            </h3>
            <div className="space-y-4">
              {skills.map((skillGroup, idx) => (
                <div key={idx}>
                  <h4 className="font-semibold mb-2">{skillGroup.category}</h4>
                  <p
                    className="font-light text-sm"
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
