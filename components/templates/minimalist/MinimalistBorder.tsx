import { ResumeData, StyleConfig } from '@/lib/types/resume';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function MinimalistBorder({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-12 shadow-lg"
      style={{ fontFamily: fontFamily, color: '#2d3748' }}
    >
      <div className="border p-12" style={{ borderColor: colors.primary }}>
        {/* Header */}
        <header className="mb-12 pb-8 border-b" style={{ borderColor: `${colors.primary}30` }}>
          <h1 className="text-5xl font-light mb-3" style={{ color: colors.primary }}>
            {personalInfo.name}
          </h1>
          <h2 className="text-xl font-light mb-6" style={{ color: colors.secondary }}>
            {personalInfo.title}
          </h2>
          <div className="flex gap-6 text-sm font-light">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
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
            <h3 className="text-sm uppercase tracking-widest mb-8 font-medium" style={{ color: colors.primary }}>
              Experience
            </h3>

            <div className="space-y-8">
              {experience.map((exp) => (
                <div key={exp.id} className="pb-8 border-b last:border-0" style={{ borderColor: `${colors.primary}20` }}>
                  <div className="flex justify-between items-baseline mb-3">
                    <h4 className="text-xl font-medium">{exp.position}</h4>
                    <span className="text-sm font-light" style={{ color: colors.secondary }}>
                      {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                    </span>
                  </div>
                  <p className="font-medium mb-4" style={{ color: colors.primary }}>
                    {exp.company}
                  </p>
                  <ul className="space-y-2 font-light text-sm">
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
              <h3 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: colors.primary }}>
                Education
              </h3>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h4 className="font-medium">{edu.degree}</h4>
                    <p className="text-sm font-light" style={{ color: colors.secondary }}>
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
              <h3 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: colors.primary }}>
                Skills
              </h3>
              <div className="space-y-3">
                {skills.map((skillGroup, idx) => (
                  <div key={idx}>
                    <h4 className="font-medium text-sm mb-1">{skillGroup.category}</h4>
                    <p className="text-sm font-light" style={{ color: colors.secondary }}>
                      {skillGroup.items.join(', ')}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>
    </div>
  );
}
