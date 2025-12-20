import { ResumeData, StyleConfig } from "@/lib/types/resume";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function MinimalistCircle({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-16 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#1a202c" }}
    >
      {/* Header with Circles */}
      <header className="mb-14">
        <div className="flex items-center gap-4 mb-6">
          <div
            className="w-4 h-4 rounded-full"
            style={{ backgroundColor: colors.primary }}
          />
          <h1 className="text-5xl font-light" style={{ color: colors.primary }}>
            {personalInfo.name}
          </h1>
        </div>
        <div className="flex items-center gap-4 mb-8">
          <div
            className="w-3 h-3 rounded-full"
            style={{ backgroundColor: colors.secondary }}
          />
          <h2
            className="text-xl font-light"
            style={{ color: colors.secondary }}
          >
            {personalInfo.title}
          </h2>
        </div>
        <div className="flex gap-6 text-sm">
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-2">
              <div
                className="w-1.5 h-1.5 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />
              <span>{personalInfo.location}</span>
            </div>
          )}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-12">
          <div className="leading-relaxed font-light pl-8 relative">
            <div
              className="absolute left-0 top-2 w-3 h-3 rounded-full"
              style={{ backgroundColor: `${colors.primary}30` }}
            />
            {personalInfo.summary}
          </div>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center gap-4 mb-8">
            <div
              className="w-3 h-3 rounded-full"
              style={{ backgroundColor: colors.primary }}
            />
            <h3
              className="text-sm uppercase tracking-widest font-medium"
              style={{ color: colors.primary }}
            >
              Experience
            </h3>
          </div>

          <div className="space-y-10 relative">
            {/* Vertical dotted line */}
            <div
              className="absolute left-2 top-4 bottom-4 w-px border-l-2 border-dotted"
              style={{ borderColor: `${colors.primary}20` }}
            />

            {experience.map((exp) => (
              <div key={exp.id} className="flex gap-6">
                <div
                  className="w-5 h-5 rounded-full border-4 border-white flex-shrink-0 relative z-10"
                  style={{ backgroundColor: colors.primary }}
                />
                <div className="flex-1 -mt-1">
                  <div className="flex justify-between items-baseline mb-3">
                    <h4 className="text-xl font-medium">{exp.position}</h4>
                    <span
                      className="text-sm font-light"
                      style={{ color: colors.secondary }}
                    >
                      {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  <p
                    className="font-medium mb-4"
                    style={{ color: colors.primary }}
                  >
                    {exp.company}
                  </p>
                  <ul className="space-y-2 font-light text-sm">
                    {exp.description.map((desc, idx) => (
                      <li key={idx} className="flex gap-3">
                        <div
                          className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0"
                          style={{ backgroundColor: colors.primary }}
                        />
                        <span>{desc}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Skills */}
      <div className="grid grid-cols-2 gap-12">
        {education.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />
              <h3
                className="text-sm uppercase tracking-widest font-medium"
                style={{ color: colors.primary }}
              >
                Education
              </h3>
            </div>
            <div className="space-y-4 pl-7">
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
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: colors.primary }}
              />
              <h3
                className="text-sm uppercase tracking-widest font-medium"
                style={{ color: colors.primary }}
              >
                Skills
              </h3>
            </div>
            <div className="space-y-3 pl-7">
              {skills.map((skillGroup, idx) => (
                <div key={idx}>
                  <h4 className="font-medium text-sm mb-2">
                    {skillGroup.category}
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, skillIdx) => (
                      <div key={skillIdx} className="flex items-center gap-2">
                        <div
                          className="w-1 h-1 rounded-full"
                          style={{ backgroundColor: colors.primary }}
                        />
                        <span className="text-sm font-light">{skill}</span>
                      </div>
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
