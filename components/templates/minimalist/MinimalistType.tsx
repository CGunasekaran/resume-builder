import { ResumeData, StyleConfig } from '@/lib/types/resume';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function MinimalistType({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-16 shadow-lg"
      style={{ fontFamily: fontFamily, color: '#1a202c' }}
    >
      {/* Large Typography Header */}
      <header className="mb-16">
        <h1 className="text-8xl font-extralight leading-none mb-4" style={{ color: colors.primary }}>
          {personalInfo.name.split(' ')[0]}
        </h1>
        <h1 className="text-8xl font-bold leading-none mb-6" style={{ color: colors.primary }}>
          {personalInfo.name.split(' ')[1]}
        </h1>
        <h2 className="text-3xl font-light tracking-wide mb-8" style={{ color: colors.secondary }}>
          {personalInfo.title}
        </h2>
        <div className="flex gap-8 text-base font-light">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-14">
          <h3 className="text-sm uppercase tracking-[0.3em] mb-10 font-bold" style={{ color: colors.primary }}>
            Experience
          </h3>

          <div className="space-y-12">
            {experience.map((exp) => (
              <div key={exp.id}>
                <h4 className="text-3xl font-light mb-2">{exp.position}</h4>
                <p className="text-xl font-medium mb-1" style={{ color: colors.primary }}>
                  {exp.company}
                </p>
                <p className="text-sm font-light mb-6" style={{ color: colors.secondary }}>
                  {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                </p>
                <ul className="space-y-3 font-light text-base leading-relaxed">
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
      <div className="grid grid-cols-2 gap-16">
        {education.length > 0 && (
          <section>
            <h3 className="text-sm uppercase tracking-[0.3em] mb-8 font-bold" style={{ color: colors.primary }}>
              Education
            </h3>
            <div className="space-y-6">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h4 className="text-lg font-medium mb-1">{edu.degree}</h4>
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
            <h3 className="text-sm uppercase tracking-[0.3em] mb-8 font-bold" style={{ color: colors.primary }}>
              Skills
            </h3>
            <div className="space-y-4">
              {skills.map((skillGroup, idx) => (
                <div key={idx}>
                  <h4 className="font-medium mb-2">{skillGroup.category}</h4>
                  <p className="font-light text-sm" style={{ color: colors.secondary }}>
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
