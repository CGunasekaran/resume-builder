import { ResumeData, StyleConfig } from '@/lib/types/resume';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function MinimalistDot({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-16 shadow-lg"
      style={{ fontFamily: fontFamily, color: '#2d3748' }}
    >
      {/* Header */}
      <header className="mb-14">
        <h1 className="text-5xl font-light mb-3" style={{ color: colors.primary }}>
          {personalInfo.name}
        </h1>
        <div className="flex items-center gap-4 mb-6">
          <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.primary }} />
          <h2 className="text-xl font-light" style={{ color: colors.secondary }}>
            {personalInfo.title}
          </h2>
        </div>
        <div className="flex gap-6 text-sm">
          {personalInfo.email && (
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.primary }} />
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.primary }} />
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-2">
              <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.primary }} />
              <span>{personalInfo.location}</span>
            </div>
          )}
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
          <h3 className="text-sm uppercase tracking-widest mb-8 font-medium flex items-center gap-3" style={{ color: colors.primary }}>
            <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.primary }} />
            Experience
          </h3>

          <div className="space-y-10">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-3">
                  <h4 className="text-2xl font-light">{exp.position}</h4>
                  <span className="text-sm font-light" style={{ color: colors.secondary }}>
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="font-medium mb-4" style={{ color: colors.primary }}>
                  {exp.company}
                </p>
                <ul className="space-y-2 font-light">
                  {exp.description.map((desc, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <div className="w-1.5 h-1.5 rounded-full mt-2 flex-shrink-0" style={{ backgroundColor: colors.primary }} />
                      <span>{desc}</span>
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
            <h3 className="text-sm uppercase tracking-widest mb-6 font-medium flex items-center gap-3" style={{ color: colors.primary }}>
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.primary }} />
              Education
            </h3>
            <div className="space-y-5">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h4 className="font-medium">{edu.degree}</h4>
                  <p className="font-light" style={{ color: colors.secondary }}>
                    {edu.institution}
                  </p>
                  <p className="text-sm font-light" style={{ color: colors.secondary }}>
                    {edu.graduationDate}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h3 className="text-sm uppercase tracking-widest mb-6 font-medium flex items-center gap-3" style={{ color: colors.primary }}>
              <div className="w-2 h-2 rounded-full" style={{ backgroundColor: colors.primary }} />
              Skills
            </h3>
            <div className="space-y-4">
              {skills.map((skillGroup, idx) => (
                <div key={idx}>
                  <h4 className="font-medium mb-2">{skillGroup.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, skillIdx) => (
                      <div key={skillIdx} className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full" style={{ backgroundColor: colors.primary }} />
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
