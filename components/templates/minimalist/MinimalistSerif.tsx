import { ResumeData, StyleConfig } from '@/lib/types/resume';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function MinimalistSerif({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-20 shadow-lg"
      style={{ fontFamily: "'Playfair Display', serif", color: '#1a202c' }}
    >
      {/* Elegant Serif Header */}
      <header className="mb-16 text-center">
        <h1 className="text-6xl font-normal mb-4 tracking-tight" style={{ color: colors.primary }}>
          {personalInfo.name}
        </h1>
        <div className="w-24 h-px mx-auto mb-6" style={{ backgroundColor: colors.primary }} />
        <h2 className="text-2xl font-light italic mb-8" style={{ color: colors.secondary }}>
          {personalInfo.title}
        </h2>
        <div className="flex justify-center gap-8 text-sm" style={{ fontFamily: "'Lora', serif" }}>
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-14">
          <p className="text-lg leading-loose text-center max-w-4xl mx-auto" style={{ fontFamily: "'Lora', serif" }}>
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Experience */}
      {experience.length > 0 && (
        <section className="mb-14">
          <h3 className="text-center text-sm uppercase tracking-widest mb-10" style={{ color: colors.primary }}>
            Experience
          </h3>

          <div className="space-y-12 max-w-4xl mx-auto">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="text-center mb-4">
                  <h4 className="text-2xl mb-2">{exp.position}</h4>
                  <p className="text-xl italic" style={{ color: colors.primary }}>
                    {exp.company}
                  </p>
                  <p className="text-sm mt-2" style={{ color: colors.secondary, fontFamily: "'Lora', serif" }}>
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </p>
                </div>
                <ul className="space-y-2 text-center" style={{ fontFamily: "'Lora', serif" }}>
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
      <div className="grid grid-cols-2 gap-16">
        {education.length > 0 && (
          <section>
            <h3 className="text-center text-sm uppercase tracking-widest mb-8" style={{ color: colors.primary }}>
              Education
            </h3>
            <div className="space-y-6 text-center">
              {education.map((edu) => (
                <div key={edu.id}>
                  <h4 className="text-lg mb-1">{edu.degree}</h4>
                  <p className="italic" style={{ color: colors.secondary, fontFamily: "'Lora', serif" }}>
                    {edu.institution}
                  </p>
                  <p className="text-sm" style={{ color: colors.secondary, fontFamily: "'Lora', serif" }}>
                    {edu.graduationDate}
                  </p>
                </div>
              ))}
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <h3 className="text-center text-sm uppercase tracking-widest mb-8" style={{ color: colors.primary }}>
              Skills
            </h3>
            <div className="space-y-4 text-center">
              {skills.map((skillGroup, idx) => (
                <div key={idx}>
                  <h4 className="mb-2">{skillGroup.category}</h4>
                  <p className="text-sm" style={{ color: colors.secondary, fontFamily: "'Lora', serif" }}>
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
