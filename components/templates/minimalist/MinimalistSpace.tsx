import { ResumeData, StyleConfig } from '@/lib/types/resume';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function MinimalistSpace({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-24 shadow-lg"
      style={{ fontFamily: fontFamily, color: '#2d3748' }}
    >
      {/* Centered Header with Maximum Space */}
      <header className="text-center mb-20">
        <h1 className="text-6xl font-extralight mb-6 tracking-tight" style={{ color: colors.primary }}>
          {personalInfo.name}
        </h1>
        <h2 className="text-2xl font-light mb-8" style={{ color: colors.secondary }}>
          {personalInfo.title}
        </h2>
        <div className="flex justify-center gap-8 text-sm font-light">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-20">
          <p className="text-center leading-loose font-light max-w-3xl mx-auto">
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-20">
          <h3 className="text-center text-xs uppercase tracking-widest mb-12 font-medium" style={{ color: colors.primary }}>
            Experience
          </h3>

          <div className="space-y-16 max-w-3xl mx-auto">
            {experience.map((exp) => (
              <div key={exp.id} className="text-center">
                <h4 className="text-2xl font-light mb-2">{exp.position}</h4>
                <p className="font-medium mb-2" style={{ color: colors.primary }}>
                  {exp.company}
                </p>
                <p className="text-sm font-light mb-6" style={{ color: colors.secondary }}>
                  {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                </p>
                <ul className="space-y-3 text-left font-light">
                  {exp.description.map((desc, idx) => (
                    <li key={idx} className="leading-relaxed">{desc}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Skills */}
      <div className="grid grid-cols-2 gap-20">
        {education.length > 0 && (
          <section>
            <h3 className="text-center text-xs uppercase tracking-widest mb-8 font-medium" style={{ color: colors.primary }}>
              Education
            </h3>
            <div className="space-y-6 text-center">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h4 className="font-medium mb-1">{edu.degree}</h4>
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
            <h3 className="text-center text-xs uppercase tracking-widest mb-8 font-medium" style={{ color: colors.primary }}>
              Skills
            </h3>
            <div className="space-y-5 text-center">
              {skills.map((skillGroup, idx) => (
                <div key={idx}>
                  <h4 className="font-medium mb-2">{skillGroup.category}</h4>
                  <p className="text-sm font-light" style={{ color: colors.secondary }}>
                    {skillGroup.items.join(' · ')}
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
