import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalCleanSingle({ data, style }: Props) {
  const { personalInfo, experience, education, skills, certifications } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-16 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Header */}
      <header className="mb-10 text-center">
        <h1
          className="text-5xl font-bold mb-3"
          style={{ color: colors.primary }}
        >
          {personalInfo.name}
        </h1>
        <h2 className="text-2xl mb-6" style={{ color: colors.secondary }}>
          {personalInfo.title}
        </h2>
        <div className="flex justify-center gap-6 text-sm mb-6">
          {personalInfo.email && <span>{personalInfo.email}</span>}
          {personalInfo.phone && <span>|</span>}
          {personalInfo.phone && <span>{personalInfo.phone}</span>}
          {personalInfo.location && <span>|</span>}
          {personalInfo.location && <span>{personalInfo.location}</span>}
        </div>
        <div
          className="w-24 h-1 mx-auto"
          style={{ backgroundColor: colors.primary }}
        />
      </header>

      {/* Professional Summary */}
      {personalInfo.summary && (
        <section className="mb-10">
          <ContrastText
            backgroundColor={colors.primary}
            as="h3"
            className="text-lg font-bold mb-4 uppercase tracking-wide"
          >
            Professional Summary
          </ContrastText>
          <p className="leading-relaxed text-justify">{personalInfo.summary}</p>
        </section>
      )}

      {/* Core Competencies */}
      {skills.length > 0 && (
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-4 uppercase tracking-wide"
            style={{ color: colors.primary }}
          >
            Core Competencies
          </h3>
          <div className="flex flex-wrap gap-3">
            {skills
              .flatMap((s) => s.items)
              .map((skill, idx) => (
                <span
                  key={idx}
                  className="px-4 py-2 rounded-full text-sm font-medium"
                  style={{
                    backgroundColor: `${colors.primary}15`,
                    color: colors.primary,
                  }}
                >
                  {skill}
                </span>
              ))}
          </div>
        </section>
      )}

      {/* Professional Experience */}
      {experience.length > 0 && (
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-6 uppercase tracking-wide"
            style={{ color: colors.primary }}
          >
            Professional Experience
          </h3>
          <div className="space-y-8">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="flex justify-between items-baseline mb-2">
                  <h4 className="text-xl font-bold">{exp.position}</h4>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: colors.secondary }}
                  >
                    {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                  </span>
                </div>
                <p
                  className="text-lg font-semibold mb-3"
                  style={{ color: colors.primary }}
                >
                  {exp.company}
                  {exp.location && ` • ${exp.location}`}
                </p>
                <ul className="space-y-2">
                  {exp.description.map((desc, idx) => (
                    <li
                      key={`description-${idx}`}
                      className="flex items-start gap-3"
                    >
                      <span
                        className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                        style={{ backgroundColor: colors.primary }}
                      />
                      <span className="leading-relaxed">{desc}</span>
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
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-4 uppercase tracking-wide"
            style={{ color: colors.primary }}
          >
            Education
          </h3>
          <div className="space-y-4">
            {education.map((edu) => (
              <div key={edu.id}>
                <div className="flex justify-between items-baseline">
                  <div>
                    <h4 className="font-bold text-base">
                      {edu.degree}
                      {edu.field && `, ${edu.field}`}
                    </h4>
                    <p style={{ color: colors.secondary }}>{edu.institution}</p>
                  </div>
                  <span
                    className="text-sm font-semibold"
                    style={{ color: colors.secondary }}
                  >
                    {edu.graduationDate}
                  </span>
                </div>
                {edu.gpa && <p className="text-sm mt-1">GPA: {edu.gpa}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <section>
          <h3
            className="text-lg font-bold mb-4 uppercase tracking-wide"
            style={{ color: colors.primary }}
          >
            Certifications
          </h3>
          <div className="space-y-2">
            {certifications.map((cert) => (
              <div key={cert.id}>
                <span className="font-bold">{cert.name}</span> – {cert.issuer},{" "}
                {cert.date}
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
