import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalVerticalTimeline({ data, style }: Props) {
  const { personalInfo, experience, education, skills, certifications } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-12 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Header */}
      <header className="mb-12 text-center">
        <h1
          className="text-5xl font-bold mb-3"
          style={{ color: colors.primary }}
        >
          {personalInfo.name}
        </h1>
        <div className="flex items-center justify-center gap-4 mb-6">
          <div
            className="h-px w-16"
            style={{ backgroundColor: colors.accent }}
          />
          <ContrastText
            backgroundColor={colors.accent}
            as="h2"
            className="text-2xl"
          >
            {personalInfo.title}
          </ContrastText>
          <div
            className="h-px w-16"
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
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-4 uppercase tracking-wide text-center"
            style={{ color: colors.primary }}
          >
            Professional Summary
          </h3>
          <p className="leading-relaxed text-center max-w-4xl mx-auto">
            {personalInfo.summary}
          </p>
        </section>
      )}

      {/* Skills Overview */}
      {skills.length > 0 && (
        <section className="mb-12">
          <h3
            className="text-lg font-bold mb-6 uppercase tracking-wide text-center"
            style={{ color: colors.primary }}
          >
            Core Competencies
          </h3>
          <div className="flex flex-wrap justify-center gap-3 max-w-4xl mx-auto">
            {skills
              .flatMap((s) => s.items)
              .slice(0, 10)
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

      {/* Career Timeline */}
      {experience.length > 0 && (
        <section className="mb-12">
          <h3
            className="text-lg font-bold mb-10 uppercase tracking-wide text-center"
            style={{ color: colors.primary }}
          >
            Career Timeline
          </h3>

          <div className="relative max-w-4xl mx-auto">
            {/* Vertical Timeline Line */}
            <div
              className="absolute left-8 top-0 bottom-0 w-0.5"
              style={{ backgroundColor: `${colors.primary}30` }}
            />

            <div className="space-y-12">
              {experience.map((exp, idx) => (
                <div key={exp.id} className="relative pl-20">
                  {/* Timeline Node */}
                  <div
                    className="absolute left-0 top-6 w-16 h-16 rounded-full flex flex-col items-center justify-center font-bold border-4 border-white shadow-lg"
                    style={{ backgroundColor: colors.primary }}
                  >
                    <span className="text-xs">
                      {exp.startDate.split("-")[0]}
                    </span>
                    <span className="text-xs opacity-75">
                      {exp.current ? "Now" : exp.endDate.split("-")[0]}
                    </span>
                  </div>

                  {/* Content */}
                  <div>
                    <div className="mb-4">
                      <div className="flex items-baseline gap-3 mb-2">
                        <h4 className="text-xl font-bold">{exp.position}</h4>
                        <ContrastText
                          backgroundColor={colors.accent}
                          className="px-3 py-1 rounded-full text-xs font-bold"
                        >
                          {exp.current
                            ? "Current"
                            : `${calculateDuration(
                                exp.startDate,
                                exp.endDate
                              )}`}
                        </ContrastText>
                      </div>
                      <p
                        className="text-lg font-semibold mb-1"
                        style={{ color: colors.primary }}
                      >
                        {exp.company}
                      </p>
                      {exp.location && (
                        <p
                          className="text-sm"
                          style={{ color: colors.secondary }}
                        >
                          📍 {exp.location}
                        </p>
                      )}
                    </div>

                    <ul className="space-y-2">
                      {exp.description.map((desc, descIdx) => (
                        <li
                          key={`${exp.id}-desc-${descIdx}`}
                          className="flex items-start gap-3"
                        >
                          <span
                            className="mt-2 w-1.5 h-1.5 rounded-full flex-shrink-0"
                            style={{ backgroundColor: colors.accent }}
                          />
                          <span className="leading-relaxed">{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Education Timeline */}
      {education.length > 0 && (
        <section className="mb-10">
          <h3
            className="text-lg font-bold mb-8 uppercase tracking-wide text-center"
            style={{ color: colors.primary }}
          >
            Education
          </h3>
          <div className="max-w-3xl mx-auto space-y-6">
            {education.map((edu) => (
              <div
                key={edu.id}
                className="flex items-start gap-6 p-5 rounded-lg"
                style={{ backgroundColor: `${colors.primary}05` }}
              >
                <ContrastText
                  backgroundColor={colors.secondary}
                  className="w-16 h-16 rounded-full flex items-center justify-center text-2xl flex-shrink-0"
                >
                  🎓
                </ContrastText>
                <div className="flex-1">
                  <h4 className="font-bold text-lg mb-1">{edu.degree}</h4>
                  <p
                    className="font-semibold"
                    style={{ color: colors.primary }}
                  >
                    {edu.institution}
                  </p>
                  <p className="text-sm" style={{ color: colors.secondary }}>
                    {edu.field && `${edu.field} • `}
                    {edu.graduationDate}
                  </p>
                  {edu.gpa && <p className="text-sm mt-1">GPA: {edu.gpa}</p>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Certifications */}
      {certifications && certifications.length > 0 && (
        <section>
          <h3
            className="text-lg font-bold mb-6 uppercase tracking-wide text-center"
            style={{ color: colors.primary }}
          >
            Certifications
          </h3>
          <div className="max-w-3xl mx-auto grid grid-cols-2 gap-4">
            {certifications.map((cert) => (
              <div
                key={cert.id}
                className="p-4 rounded-lg border-l-4"
                style={{
                  borderColor: colors.accent,
                  backgroundColor: `${colors.accent}10`,
                }}
              >
                <h4 className="font-bold text-sm">{cert.name}</h4>
                <p className="text-xs" style={{ color: colors.secondary }}>
                  {cert.issuer} • {cert.date}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

// Helper function to calculate duration
function calculateDuration(startDate: string, endDate: string): string {
  const start = new Date(startDate);
  const end = endDate === "Present" ? new Date() : new Date(endDate);
  const months =
    (end.getFullYear() - start.getFullYear()) * 12 +
    (end.getMonth() - start.getMonth());
  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  if (years === 0) return `${remainingMonths}mo`;
  if (remainingMonths === 0) return `${years}yr`;
  return `${years}yr ${remainingMonths}mo`;
}
