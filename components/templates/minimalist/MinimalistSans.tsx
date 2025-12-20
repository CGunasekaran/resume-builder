import { ResumeData, StyleConfig } from '@/lib/types/resume';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function MinimalistSans({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-16 shadow-lg"
      style={{ fontFamily: "'Inter', sans-serif", color: '#1a202c' }}
    >
      {/* Clean Sans Header */}
      <header className="mb-14">
        <h1 className="text-6xl font-semibold mb-3 tracking-tight" style={{ color: colors.primary }}>
          {personalInfo.name}
        </h1>
        <h2 className="text-xl font-normal mb-8 tracking-wide" style={{ color: colors.secondary }}>
          {personalInfo.title}
        </h2>
        <div className="flex gap-6 text-sm">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-12">
          <p className="text-base leading-relaxed">{personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-12">
          <h3 className="text-xs uppercase tracking-wider mb-8 font-semibold" style={{ color: colors.primary }}>
            Professional Experience
          </h3>

          <div className="space-y-10">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-3">
                  <h4 className="text-xl font-semibold">{exp.position}</h4>
                  <span className="text-sm" style={{ color: colors.secondary }}>
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="font-medium mb-4" style={{ color: colors.primary }}>
                  {exp.company}
                </p>
                <ul className="space-y-2 text-sm leading-relaxed">
                  {exp.description.map((desc, idx) => (
                    <li key={idx} className="pl-4 relative">
                      <span className="absolute left-0">•</span>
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
            <h3 className="text-xs uppercase tracking-wider mb-6 font-semibold" style={{ color: colors.primary }}>
              Education
            </h3>
            <div className="space-y-5">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h4 className="font-semibold">{edu.degree}</h4>
                  <p className="text-sm" style={{ color: colors.secondary }}>
                    {edu.institution}
                  </p>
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
            <h3 className="text-xs uppercase tracking-wider mb-6 font-semibold" style={{ color: colors.primary }}>
              Skills
            </h3>
            <div className="space-y-4">
              {skills.map((skillGroup, idx) => (
                <div key={idx}>
                  <h4 className="font-semibold text-sm mb-2">{skillGroup.category}</h4>
                  <p className="text-sm" style={{ color: colors.secondary }}>
                    {skillGroup.items.join(', ')}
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
