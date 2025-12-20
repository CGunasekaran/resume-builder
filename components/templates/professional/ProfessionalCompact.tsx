import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalCompact({ data, style }: Props) {
  const { personalInfo, experience, education, skills, certifications } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-10 shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000", fontSize: "10pt" }}
    >
      {/* Compact Header */}
      <header
        className="mb-6 pb-4 border-b-2"
        style={{ borderColor: colors.primary }}
      >
        <div className="flex justify-between items-start">
          <div>
            <h1
              className="text-4xl font-bold mb-1"
              style={{ color: colors.primary }}
            >
              {personalInfo.name}
            </h1>
            <h2 className="text-lg" style={{ color: colors.secondary }}>
              {personalInfo.title}
            </h2>
          </div>
          <div className="text-right text-xs space-y-0.5">
            {personalInfo.email && <div>{personalInfo.email}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {personalInfo.location && <div>{personalInfo.location}</div>}
            {personalInfo.linkedin && <div>{personalInfo.linkedin}</div>}
          </div>
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-5">
          <h3
            className="text-xs uppercase tracking-wide font-bold mb-2"
            style={{ color: colors.primary }}
          >
            Professional Summary
          </h3>
          <p className="text-sm leading-snug">{personalInfo.summary}</p>
        </section>
      )}

      {/* Two Column Layout */}
      <div className="grid grid-cols-3 gap-6">
        {/* Main Content - 2 columns */}
        <div className="col-span-2 space-y-5">
          {/* Experience */}
          {experience.length > 0 && (
            <section>
              <h3
                className="text-xs uppercase tracking-wide font-bold mb-3 pb-1 border-b"
                style={{ color: colors.primary, borderColor: colors.primary }}
              >
                Professional Experience
              </h3>
              <div className="space-y-4">
                {experience.map((exp) => (
                  <div key={exp.id}>
                    <div className="flex justify-between items-baseline mb-1">
                      <h4 className="font-bold text-sm">{exp.position}</h4>
                      <span
                        className="text-xs"
                        style={{ color: colors.secondary }}
                      >
                        {exp.startDate} -{" "}
                        {exp.current ? "Present" : exp.endDate}
                      </span>
                    </div>
                    <p
                      className="font-semibold text-xs mb-1"
                      style={{ color: colors.primary }}
                    >
                      {exp.company}
                    </p>
                    <ul className="space-y-0.5 text-xs">
                      {exp.description.map((desc, idx) => (
                        <li
                          key={`description-${idx}`}
                          className="flex items-start gap-1.5 leading-tight"
                        >
                          <span
                            className="mt-1 w-1 h-1 rounded-full flex-shrink-0"
                            style={{ backgroundColor: colors.primary }}
                          />
                          <span>{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Sidebar - 1 column */}
        <div className="space-y-5">
          {/* Skills */}
          {skills.length > 0 && (
            <section>
              <h3
                className="text-xs uppercase tracking-wide font-bold mb-3 pb-1 border-b"
                style={{ color: colors.primary, borderColor: colors.primary }}
              >
                Skills
              </h3>
              <div className="space-y-2">
                {skills.map((skillGroup, idx) => (
                  <div key={`skills-${idx}`}>
                    <h4 className="font-bold text-xs mb-1">
                      {skillGroup.category}
                    </h4>
                    <p
                      className="text-xs leading-tight"
                      style={{ color: colors.secondary }}
                    >
                      {skillGroup.items.join(", ")}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Education */}
          {education.length > 0 && (
            <section>
              <h3
                className="text-xs uppercase tracking-wide font-bold mb-3 pb-1 border-b"
                style={{ color: colors.primary, borderColor: colors.primary }}
              >
                Education
              </h3>
              <div className="space-y-2">
                {education.map((edu) => (
                  <div key={edu.id}>
                    <h4 className="font-bold text-xs">{edu.degree}</h4>
                    <p className="text-xs" style={{ color: colors.secondary }}>
                      {edu.institution}
                    </p>
                    <p className="text-xs" style={{ color: colors.secondary }}>
                      {edu.graduationDate}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Certifications */}
          {certifications && certifications.length > 0 && (
            <section>
              <h3
                className="text-xs uppercase tracking-wide font-bold mb-3 pb-1 border-b"
                style={{ color: colors.primary, borderColor: colors.primary }}
              >
                Certifications
              </h3>
              <div className="space-y-2">
                {certifications.map((cert) => (
                  <div key={cert.id}>
                    <h4 className="font-bold text-xs">{cert.name}</h4>
                    <p className="text-xs" style={{ color: colors.secondary }}>
                      {cert.issuer} • {cert.date}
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
