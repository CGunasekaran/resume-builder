import { ResumeData, StyleConfig } from '@/lib/types/resume';
import { ContrastText, IconBadge } from '@/components/ui/ContrastText';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalTraditional({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-16 shadow-lg"
      style={{ fontFamily: "'Times New Roman', serif", color: '#000000' }}
    >
      {/* Traditional Header */}
      <header className="text-center mb-10 pb-6 border-b-2 border-black">
        <h1 className="text-4xl font-bold mb-2 uppercase tracking-wider">
          {personalInfo.name}
        </h1>
        <p className="text-lg mb-4">{personalInfo.title}</p>
        <div className="text-sm">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span> | {personalInfo.phone}</span>}
          {personalInfo.location && <span> | {personalInfo.location}</span>}
        </div>
      </header>

      {/* Objective/Summary */}
      {personalInfo.summary && (
        <section className="mb-8">
          <h3 className="text-base font-bold uppercase mb-3 pb-1 border-b border-black">
            Objective
          </h3>
          <p className="leading-relaxed text-justify">{personalInfo.summary}</p>
        </section>
      )}

      {/* Professional Experience */}
      {experience.length > 0 && (
        <section className="mb-8">
          <h3 className="text-base font-bold uppercase mb-4 pb-1 border-b border-black">
            Professional Experience
          </h3>
          <div className="space-y-6">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-1">
                  <h4 className="font-bold">{exp.position}</h4>
                  <span className="text-sm">
                    {exp.startDate} – {exp.current ? 'Present' : exp.endDate}
                  </span>
                </div>
                <p className="italic mb-2">
                  {exp.company}
                  {exp.location && `, ${exp.location}`}
                </p>
                <ul className="list-disc list-inside space-y-1">
                  {exp.description.map((desc, idx) => (
                    <li key={`description-${idx}`} className="leading-relaxed ml-2">{desc}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-8">
          <h3 className="text-base font-bold uppercase mb-4 pb-1 border-b border-black">
            Education
          </h3>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <div>
                    <h4 className="font-bold">
                      {edu.degree}{edu.field && ` in ${edu.field}`}
                    </h4>
                    <p className="italic">{edu.institution}</p>
                  </div>
                  <span className="text-sm">{edu.graduationDate}</span>
                </div>
                {edu.gpa && <p className="text-sm">GPA: {edu.gpa}</p>}
                {edu.honors && edu.honors.length > 0 && (
                  <p className="text-sm">Honors: {edu.honors.join(', ')}</p>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <h3 className="text-base font-bold uppercase mb-4 pb-1 border-b border-black">
            Skills & Competencies
          </h3>
          <div className="space-y-2">
            {skills.map((skillGroup, idx) => (
              <div key={`skills-${idx}`}>
                <span className="font-bold">{skillGroup.category}: </span>
                <span>{skillGroup.items.join(', ')}</span>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
