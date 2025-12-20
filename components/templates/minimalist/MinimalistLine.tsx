import { ResumeData, StyleConfig } from '@/lib/types/resume';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function MinimalistLine({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-16 shadow-lg"
      style={{ fontFamily: fontFamily, color: '#2d3748' }}
    >
      {/* Header with Line */}
      <header className="mb-14">
        <h1 className="text-5xl font-light mb-2" style={{ color: colors.primary }}>
          {personalInfo.name}
        </h1>
        <div className="h-px w-full mb-4" style={{ backgroundColor: colors.primary }} />
        <h2 className="text-xl font-light mb-6" style={{ color: colors.secondary }}>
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
          <p className="leading-relaxed font-light">{personalInfo.summary}</p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-12">
          <div className="flex items-center gap-4 mb-8">
            <h3 className="text-sm uppercase tracking-widest font-medium" style={{ color: colors.primary }}>
              Experience
            </h3>
            <div className="h-px flex-1" style={{ backgroundColor: `${colors.primary}30` }} />
          </div>

          <div className="space-y-10">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="grid grid-cols-4 gap-8 mb-3">
                  <div className="col-span-1 text-sm font-light" style={{ color: colors.secondary }}>
                    {exp.startDate}<br />
                    {exp.current ? 'Present' : exp.endDate}
                  </div>
                  <div className="col-span-3">
                    <h4 className="text-xl font-medium mb-1">{exp.position}</h4>
                    <p className="font-medium mb-4" style={{ color: colors.primary }}>
                      {exp.company}
                    </p>
                    <ul className="space-y-2 text-sm font-light leading-relaxed">
                      {exp.description.map((desc, idx) => (
                        <li key={idx}>{desc}</li>
                      ))}
                    </ul>
                  </div>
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
              <h3 className="text-sm uppercase tracking-widest font-medium" style={{ color: colors.primary }}>
                Education
              </h3>
              <div className="h-px flex-1" style={{ backgroundColor: `${colors.primary}30` }} />
            </div>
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
            <div className="flex items-center gap-4 mb-6">
              <h3 className="text-sm uppercase tracking-widest font-medium" style={{ color: colors.primary }}>
                Skills
              </h3>
              <div className="h-px flex-1" style={{ backgroundColor: `${colors.primary}30` }} />
            </div>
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
  );
}
