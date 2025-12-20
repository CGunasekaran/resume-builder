import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ModernTechStack({ data, style }: Props) {
  const { personalInfo, experience, education, skills, projects } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-slate-900 p-10 shadow-lg"
      style={{ fontFamily: "'Fira Code', monospace", color: "#000000" }}
    >
      {/* Terminal-style Header */}
      <header className="mb-8">
        <ContrastText
          backgroundColor="#0f172a"
          className="mb-4 text-base"
          style={{ color: colors.accent }}
        >
          <span className="opacity-60">user@resume:~$</span> cat profile.json
        </ContrastText>
        <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
          <ContrastText
            backgroundColor="#1e293b"
            className="text-base mb-2"
            style={{ color: colors.accent }}
          >
            {"{"}
          </ContrastText>
          <div className="pl-4 space-y-1 text-sm">
            <ContrastText backgroundColor="#1e293b">
              <span style={{ color: colors.accent }}>"name":</span>{" "}
              <span className="text-green-400">"{personalInfo.name}"</span>,
            </ContrastText>
            <ContrastText backgroundColor="#1e293b">
              <span style={{ color: colors.accent }}>"title":</span>{" "}
              <span className="text-green-400">"{personalInfo.title}"</span>,
            </ContrastText>
            <div>
              <span style={{ color: colors.accent }}>"contact":</span> {"{"}
            </div>
            <div className="pl-4">
              {personalInfo.email && (
                <div>
                  <span style={{ color: colors.accent }}>"email":</span>{" "}
                  <span className="text-green-400">"{personalInfo.email}"</span>
                  ,
                </div>
              )}
              {personalInfo.phone && (
                <div>
                  <span style={{ color: colors.accent }}>"phone":</span>{" "}
                  <span className="text-green-400">"{personalInfo.phone}"</span>
                  ,
                </div>
              )}
              {personalInfo.location && (
                <div>
                  <span style={{ color: colors.accent }}>"location":</span>{" "}
                  <span className="text-green-400">
                    "{personalInfo.location}"
                  </span>
                </div>
              )}
            </div>
            <div>{"}"},</div>
          </div>
          <div className="text-base" style={{ color: colors.accent }}>
            {"}"}
          </div>
        </div>
      </header>

      {/* Summary as Comment Block */}
      {personalInfo.summary && (
        <section className="mb-8">
          <div className="text-sm mb-2" style={{ color: colors.accent }}>
            <span className="opacity-60">user@resume:~$</span> cat about.md
          </div>
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="text-base opacity-60 mb-2">
              // Professional Summary
            </div>
            <p
              className="leading-relaxed text-base"
              style={{ lineHeight: 1.6 }}
            >
              {personalInfo.summary}
            </p>
          </div>
        </section>
      )}

      {/* Experience as Code Blocks */}
      {experience.length > 0 && (
        <section className="mb-8">
          <div className="text-base mb-2" style={{ color: colors.accent }}>
            <span className="opacity-60">user@resume:~$</span> cat experience.js
          </div>
          <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
            <div className="space-y-6">
              {experience.map((exp, idx) => (
                <div key={exp.id}>
                  <div className="text-base opacity-60 mb-2">
                    {"// Experience #" + (idx + 1)}
                  </div>
                  <div className="text-base mb-2">
                    <span className="text-purple-400">const</span>{" "}
                    <span style={{ color: colors.accent }}>
                      experience{idx + 1}
                    </span>{" "}
                    = {"{"}
                  </div>
                  <div
                    className="pl-4 space-y-1 text-base leading-relaxed"
                    style={{ lineHeight: 1.6 }}
                  >
                    <div>
                      <span style={{ color: colors.accent }}>position:</span>{" "}
                      <span className="text-green-400">'{exp.position}'</span>,
                    </div>
                    <div>
                      <span style={{ color: colors.accent }}>company:</span>{" "}
                      <span className="text-green-400">'{exp.company}'</span>,
                    </div>
                    <div>
                      <span style={{ color: colors.accent }}>period:</span>{" "}
                      <span className="text-green-400">
                        '{exp.startDate} -{" "}
                        {exp.current ? "Present" : exp.endDate}'
                      </span>
                      ,
                    </div>
                    <div>
                      <span style={{ color: colors.accent }}>
                        achievements:
                      </span>{" "}
                      [
                    </div>
                    <div className="pl-4">
                      {exp.description.map((desc, descIdx) => (
                        <div key={`${exp.id}-desc-${descIdx}`}>
                          <span className="text-green-400">'{desc}'</span>
                          {descIdx < exp.description.length - 1 ? "," : ""}
                        </div>
                      ))}
                    </div>
                    <div>]</div>
                  </div>
                  <div className="text-base">{"};"};</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Skills & Education Grid */}
      <div className="grid grid-cols-2 gap-6">
        {skills.length > 0 && (
          <section>
            <div className="text-base mb-2" style={{ color: colors.accent }}>
              <span className="opacity-60">user@resume:~$</span> cat skills.yml
            </div>
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <div className="space-y-3">
                {skills.map((skillGroup, idx) => (
                  <div key={`experience-${idx}`} className="text-sm">
                    <div style={{ color: colors.accent }}>
                      {skillGroup.category}:
                    </div>
                    <div className="pl-4">
                      {skillGroup.items.map((skill, skillIdx) => (
                        <div key={skill}>
                          - <span className="text-green-400">{skill}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {education.length > 0 && (
          <section>
            <div className="text-sm mb-2" style={{ color: colors.accent }}>
              <span className="opacity-60">user@resume:~$</span> cat
              education.json
            </div>
            <div className="bg-slate-800 rounded-lg p-6 border border-slate-700">
              <div className="space-y-4">
                {education.map((edu) => (
                  <div key={edu.id} className="text-sm">
                    <div>
                      {"{"}
                      <div className="pl-4">
                        <div>
                          <span style={{ color: colors.accent }}>
                            "degree":
                          </span>{" "}
                          <span className="text-green-400">"{edu.degree}"</span>
                          ,
                        </div>
                        <div>
                          <span style={{ color: colors.accent }}>
                            "institution":
                          </span>{" "}
                          <span className="text-green-400">
                            "{edu.institution}"
                          </span>
                          ,
                        </div>
                        <div>
                          <span style={{ color: colors.accent }}>"year":</span>{" "}
                          <span className="text-green-400">
                            "{edu.graduationDate}"
                          </span>
                        </div>
                      </div>
                      {"}"}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
