import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalExecutiveSingle({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-14 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Executive Header */}
      <header
        className="mb-12 pb-8 border-b-4"
        style={{ borderColor: colors.primary }}
      >
        <h1
          className="text-5xl font-bold mb-4 tracking-tight"
          style={{ color: colors.primary }}
        >
          {personalInfo.name}
        </h1>
        <h2 className="text-2xl mb-6" style={{ color: colors.secondary }}>
          {personalInfo.title}
        </h2>
        <div className="flex gap-8 text-sm">
          {personalInfo.email && (
            <div>
              <span className="font-bold" style={{ color: colors.primary }}>
                Email:{" "}
              </span>
              <span>{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div>
              <span className="font-bold" style={{ color: colors.primary }}>
                Phone:{" "}
              </span>
              <span>{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div>
              <span className="font-bold" style={{ color: colors.primary }}>
                Location:{" "}
              </span>
              <span>{personalInfo.location}</span>
            </div>
          )}
        </div>
      </header>

      {/* Executive Profile */}
      {personalInfo.summary && (
        <section className="mb-12">
          <h3
            className="text-sm uppercase tracking-widest mb-6 font-bold"
            style={{ color: colors.primary }}
          >
            Executive Profile
          </h3>
          <p className="text-lg leading-relaxed">{personalInfo.summary}</p>
        </section>
      )}

      {/* Core Competencies */}
      {skills.length > 0 && (
        <section className="mb-12">
          <h3
            className="text-sm uppercase tracking-widest mb-6 font-bold"
            style={{ color: colors.primary }}
          >
            Core Competencies
          </h3>
          <div className="grid grid-cols-3 gap-4">
            {skills
              .flatMap((s) => s.items)
              .map((skill, idx) => (
                <div key={idx} className="flex items-center gap-3">
                  <div
                    className="w-2 h-2 rotate-45"
                    style={{ backgroundColor: colors.primary }}
                  />
                  <span>{skill}</span>
                </div>
              ))}
          </div>
        </section>
      )}

      {/* Professional Experience */}
      {experience.length > 0 && (
        <section className="mb-12">
          <ContrastText
            backgroundColor={colors.primary}
            as="h3"
            className="text-sm uppercase tracking-widest mb-8 font-bold"
          >
            Professional Experience
          </ContrastText>
          <div className="space-y-10">
            {experience.map((exp) => (
              <div key={exp.id}>
                <div className="mb-4">
                  <div className="flex justify-between items-baseline mb-2">
                    <h4 className="text-2xl font-bold">{exp.position}</h4>
                    <span
                      className="font-bold"
                      style={{ color: colors.secondary }}
                    >
                      {exp.startDate} – {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  <p
                    className="text-xl font-semibold"
                    style={{ color: colors.primary }}
                  >
                    {exp.company}
                  </p>
                  {exp.location && (
                    <p style={{ color: colors.secondary }}>{exp.location}</p>
                  )}
                </div>
                <ul className="space-y-2.5">
                  {exp.description.map((desc, idx) => (
                    <li
                      key={`description-${idx}`}
                      className="flex items-start gap-4"
                    >
                      <span
                        className="mt-2 w-2 h-2 rounded-full flex-shrink-0"
                        style={{ backgroundColor: colors.primary }}
                      />
                      <span className="leading-relaxed text-base">{desc}</span>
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
        <section>
          <h3
            className="text-sm uppercase tracking-widest mb-6 font-bold"
            style={{ color: colors.primary }}
          >
            Education
          </h3>
          <div className="space-y-5">
            {education.map((edu) => (
              <div key={edu.id}>
                <h4 className="font-bold text-lg">
                  {edu.degree}
                  {edu.field && `, ${edu.field}`}
                </h4>
                <p className="font-semibold" style={{ color: colors.primary }}>
                  {edu.institution}
                </p>
                <div
                  className="flex gap-4 text-sm"
                  style={{ color: colors.secondary }}
                >
                  <span>{edu.graduationDate}</span>
                  {edu.gpa && <span>• GPA: {edu.gpa}</span>}
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
