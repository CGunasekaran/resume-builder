import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ProfessionalSidebar({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white shadow-lg flex"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Left Sidebar */}
      <aside
        className="w-[35%] p-8"
        style={{ backgroundColor: `${colors.primary}10` }}
      >
        {/* Profile */}
        <div className="mb-8">
          <div
            className="w-32 h-32 rounded-full mx-auto mb-6 flex items-center justify-center text-4xl font-bold"
            style={{
              backgroundColor: colors.primary,
              color: "#000000",
            }}
          >
            {personalInfo.name
              .split(" ")
              .map((n) => n[0])
              .join("")}
          </div>
          <h1
            className="text-2xl font-bold text-center mb-2"
            style={{ color: colors.primary }}
          >
            {personalInfo.name}
          </h1>
          <h2 className="text-center" style={{ color: colors.secondary }}>
            {personalInfo.title}
          </h2>
        </div>

        {/* Contact */}
        <section className="mb-8">
          <h3
            className="font-bold text-sm uppercase mb-4 pb-2 border-b"
            style={{ color: colors.primary, borderColor: colors.primary }}
          >
            Contact
          </h3>
          <div className="space-y-3 text-sm">
            {personalInfo.email && (
              <div>
                <div className="font-bold mb-1">Email</div>
                <div className="break-words">{personalInfo.email}</div>
              </div>
            )}
            {personalInfo.phone && (
              <div>
                <div className="font-bold mb-1">Phone</div>
                <div>{personalInfo.phone}</div>
              </div>
            )}
            {personalInfo.location && (
              <div>
                <div className="font-bold mb-1">Location</div>
                <div>{personalInfo.location}</div>
              </div>
            )}
          </div>
        </section>

        {/* Skills */}
        {skills.length > 0 && (
          <section className="mb-8">
            <h3
              className="font-bold text-sm uppercase mb-4 pb-2 border-b"
              style={{ color: colors.primary, borderColor: colors.primary }}
            >
              Skills
            </h3>
            <div className="space-y-4">
              {skills.map((skillGroup, idx) => (
                <div key={`skills-${idx}`}>
                  <h4 className="font-bold text-xs mb-2">
                    {skillGroup.category}
                  </h4>
                  <div className="space-y-2">
                    {skillGroup.items.map((skill, skillIdx) => (
                      <div key={skill}>
                        <div className="text-xs mb-1">{skill}</div>
                        <div className="h-1.5 bg-white rounded-full overflow-hidden">
                          <div
                            className="h-full rounded-full"
                            style={{
                              width: `${85 + ((skillIdx * 3) % 15)}%`,
                              backgroundColor: colors.primary,
                            }}
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <h3
              className="font-bold text-sm uppercase mb-4 pb-2 border-b"
              style={{ color: colors.primary, borderColor: colors.primary }}
            >
              Education
            </h3>
            <div className="space-y-4">
              {education.map((edu) => (
                <div key={edu.id} className="text-sm">
                  <div className="font-bold">{edu.degree}</div>
                  <div style={{ color: colors.secondary }}>
                    {edu.institution}
                  </div>
                  <div className="text-xs" style={{ color: colors.secondary }}>
                    {edu.graduationDate}
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </aside>

      {/* Main Content */}
      <main className="w-[65%] p-10" style={{ color: "#000000" }}>
        {/* Summary */}
        {personalInfo.summary && (
          <section className="mb-8">
            <h3
              className="text-lg font-bold mb-4 uppercase tracking-wide"
              style={{ color: colors.primary }}
            >
              Professional Summary
            </h3>
            <p className="leading-relaxed">{personalInfo.summary}</p>
          </section>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <section>
            <h3
              className="text-lg font-bold mb-6 uppercase tracking-wide"
              style={{ color: colors.primary }}
            >
              Professional Experience
            </h3>
            <div className="space-y-6">
              {experience.map((exp) => (
                <div key={exp.id}>
                  <div className="flex justify-between items-baseline mb-2">
                    <h4 className="font-bold text-lg">{exp.position}</h4>
                    <span
                      className="text-sm"
                      style={{ color: colors.secondary }}
                    >
                      {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                    </span>
                  </div>
                  <p
                    className="font-semibold mb-3"
                    style={{ color: colors.primary }}
                  >
                    {exp.company}
                  </p>
                  <ul className="space-y-1.5">
                    {exp.description.map((desc, idx) => (
                      <li
                        key={`description-${idx}`}
                        className="flex items-start gap-2"
                      >
                        <span
                          className="mt-1.5 w-1.5 h-1.5 rounded-full flex-shrink-0"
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
      </main>
    </div>
  );
}
