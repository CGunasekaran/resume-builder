import { ResumeData, StyleConfig } from '@/lib/types/resume';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function MinimalistGrid({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-12 shadow-lg relative"
      style={{ fontFamily: fontFamily, color: '#1a202c' }}
    >
      {/* Subtle grid background */}
      <div
        className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(${colors.primary} 1px, transparent 1px),
            linear-gradient(90deg, ${colors.primary} 1px, transparent 1px)
          `,
          backgroundSize: '40px 40px',
        }}
      />

      <div className="relative z-10">
        {/* Grid-aligned Header */}
        <header className="mb-12 grid grid-cols-12 gap-4">
          <div className="col-span-8">
            <h1 className="text-5xl font-light mb-3" style={{ color: colors.primary }}>
              {personalInfo.name}
            </h1>
            <h2 className="text-xl font-light" style={{ color: colors.secondary }}>
              {personalInfo.title}
            </h2>
          </div>
          <div className="col-span-4 text-sm space-y-1">
            {personalInfo.email && <div>{personalInfo.email}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {personalInfo.location && <div>{personalInfo.location}</div>}
          </div>
        </header>

        {/* Summary */}
        {personalInfo.summary && (
          <section className="mb-10 grid grid-cols-12 gap-4">
            <div className="col-span-12">
              <p className="leading-relaxed font-light">{personalInfo.summary}</p>
            </div>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section className="mb-10">
            <h3 className="text-sm uppercase tracking-widest mb-6 font-medium" style={{ color: colors.primary }}>
              Experience
            </h3>

            <div className="space-y-8">
              {experience.map((exp) => (
                <div key={exp.id} className="grid grid-cols-12 gap-4">
                  <div className="col-span-3 text-sm font-light" style={{ color: colors.secondary }}>
                    {exp.startDate}<br />
                    {exp.current ? 'Present' : exp.endDate}
                  </div>
                  <div className="col-span-9">
                    <h4 className="text-xl font-medium mb-1">{exp.position}</h4>
                    <p className="font-medium mb-3" style={{ color: colors.primary }}>
                      {exp.company}
                    </p>
                    <ul className="space-y-2 font-light text-sm">
                      {exp.description.map((desc, idx) => (
                        <li key={idx}>{desc}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Skills */}
        <div className="grid grid-cols-12 gap-4">
          {education.length > 0 && (
            <section className="col-span-6">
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
            <section className="col-span-6">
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
