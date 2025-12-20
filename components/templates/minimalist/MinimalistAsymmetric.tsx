import { ResumeData, StyleConfig } from '@/lib/types/resume';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function MinimalistAsymmetric({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-16 shadow-lg"
      style={{ fontFamily: fontFamily, color: '#1a202c' }}
    >
      {/* Asymmetric Header */}
      <header className="mb-14">
        <div className="max-w-md">
          <h1 className="text-5xl font-light mb-3 leading-tight" style={{ color: colors.primary }}>
            {personalInfo.name}
          </h1>
          <div className="w-32 h-px mb-6" style={{ backgroundColor: colors.primary }} />
          <h2 className="text-xl font-light mb-8" style={{ color: colors.secondary }}>
            {personalInfo.title}
          </h2>
        </div>
        <div className="flex flex-col gap-2 text-sm ml-auto max-w-xs">
          {personalInfo.email && <div className="text-right">{personalInfo.email}</div>}
          {personalInfo.phone && <div className="text-right">{personalInfo.phone}</div>}
          {personalInfo.location && <div className="text-right">{personalInfo.location}</div>}
        </div>
      </header>

      {/* Summary - Offset */}
      {personalInfo.summary && (
        <section className="mb-12 ml-20">
          <p className="leading-relaxed font-light max-w-3xl">{personalInfo.summary}</p>
        </section>
      )}

      {/* Experience - Alternating Layout */}
      {experience.length > 0 && (
        <section className="mb-12">
          <h3 className="text-sm uppercase tracking-widest mb-8 font-medium" style={{ color: colors.primary }}>
            Experience
          </h3>

          <div className="space-y-10">
            {experience.map((exp, idx) => (
              <div
                key={exp.id}
                className={idx % 2 === 0 ? '' : 'ml-20'}
              >
                <div className="flex justify-between items-baseline mb-3">
                  <h4 className="text-2xl font-light">{exp.position}</h4>
                  <span className="text-sm font-light" style={{ color: colors.secondary }}>
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="font-medium mb-4" style={{ color: colors.primary }}>
                  {exp.company}
                </p>
                <ul className="space-y-2 font-light text-sm max-w-2xl">
                  {exp.description.map((desc, descIdx) => (
                    <li key={descIdx}>{desc}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Skills - Offset */}
      <div className="space-y-10">
        {education.length > 0 && (
          <section>
            <h3 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: colors.primary }}>
              Education
            </h3>
            <div className="space-y-4 ml-20 max-w-md">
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
            <div className="space-y-3 ml-40 max-w-md">
              {skills.map((skillGroup, idx) => (
                <div key={idx}>
                  <h4 className="font-medium text-sm mb-1">{skillGroup.category}</h4>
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
