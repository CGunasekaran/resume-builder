import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalElegantSingle({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-16 shadow-lg"
      style={{ fontFamily: "'Garamond', serif", color: "#000000" }}
    >
      {/* Elegant Header */}
      <header className="text-center mb-12">
        <h1
          className="text-6xl font-light mb-4"
          style={{ color: colors.primary }}
        >
          {personalInfo.name}
        </h1>
        <div className="flex items-center justify-center gap-4 mb-6">
          <div
            className="h-px w-20"
            style={{ backgroundColor: colors.accent }}
          />
          <ContrastText
            backgroundColor={colors.accent}
            as="h2"
            className="text-xl italic"
          >
            {personalInfo.title}
          </ContrastText>
          <div
            className="h-px w-20"
            style={{ backgroundColor: colors.accent }}
          />
        </div>
        <div className="flex justify-center gap-6 text-sm">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>•</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>•</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
      </header>

      {/* Professional Summary */}
      {personalInfo.summary && (
        <section className="mb-12">
          <h3
            className="text-center text-sm uppercase tracking-widest mb-6 font-semibold"
            style={{ color: colors.primary }}
          >
            Professional Profile
          </h3>
          <p className="text-center leading-relaxed text-lg italic max-w-4xl mx-auto">
            "{personalInfo.summary}"
          </p>
        </section>
      )}

      {/* Professional Experience */}
      {experience.length > 0 && (
        <section className="mb-12">
          <h3
            className="text-center text-sm uppercase tracking-widest mb-8 font-semibold"
            style={{ color: colors.primary }}
          >
            Professional Experience
          </h3>
          <div className="space-y-10">
            {experience.map((exp) => (
              <div key={exp.id} className="text-center">
                <h4 className="text-2xl font-bold mb-2">{exp.position}</h4>
                <p
                  className="text-xl italic mb-2"
                  style={{ color: colors.primary }}
                >
                  {exp.company}
                </p>
                <p className="text-sm mb-4" style={{ color: colors.secondary }}>
                  {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                  {exp.location && ` • ${exp.location}`}
                </p>
                <ul className="space-y-2 text-left max-w-3xl mx-auto">
                  {exp.description.map((desc, idx) => (
                    <li key={`description-${idx}`} className="leading-relaxed">
                      • {desc}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education */}
      {education.length > 0 && (
        <section className="mb-12">
          <h3
            className="text-center text-sm uppercase tracking-widest mb-6 font-semibold"
            style={{ color: colors.primary }}
          >
            Education
          </h3>
          <div className="space-y-6">
            {education.map((edu) => (
              <div key={edu.id} className="text-center">
                <h4 className="font-bold text-lg">
                  {edu.degree}
                  {edu.field && ` in ${edu.field}`}
                </h4>
                <p className="italic" style={{ color: colors.primary }}>
                  {edu.institution}
                </p>
                <p className="text-sm" style={{ color: colors.secondary }}>
                  {edu.graduationDate}
                </p>
                {edu.gpa && <p className="text-sm">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Skills */}
      {skills.length > 0 && (
        <section>
          <h3
            className="text-center text-sm uppercase tracking-widest mb-6 font-semibold"
            style={{ color: colors.primary }}
          >
            Expertise
          </h3>
          <div className="space-y-4">
            {skills.map((skillGroup, idx) => (
              <div key={`skills-${idx}`} className="text-center">
                <h4 className="font-bold mb-2">{skillGroup.category}</h4>
                <p className="text-sm" style={{ color: colors.secondary }}>
                  {skillGroup.items.join(" • ")}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
