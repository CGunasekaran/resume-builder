import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ExperienceBlueprint({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] shadow-lg overflow-hidden"
      style={{
        fontFamily: "'Courier New', monospace",
        background: "#0a4c7a",
        color: "#000000",
      }}
    >
      {/* Grid background */}
      <div
        className="absolute inset-0 opacity-20"
        style={{
          backgroundImage: `
            linear-gradient(0deg, rgba(255,255,255,0.1) 1px, transparent 1px),
            linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)
          `,
          backgroundSize: "20px 20px",
        }}
      />

      <div className="relative z-10 p-10">
        {/* Blueprint Title Block */}
        <header className="border-4 border-white p-6 mb-8">
          <div className="flex justify-between items-start mb-4">
            <div>
              <div className="text-xs mb-2">PROFESSIONAL BLUEPRINT</div>
              <h1 className="text-5xl font-bold mb-2">{personalInfo.name}</h1>
              <h2 className="text-2xl">{personalInfo.title}</h2>
            </div>
            <div className="text-right text-sm">
              <div className="mb-2">
                PROJECT ID: {Date.now().toString().slice(-6)}
              </div>
              <div>VERSION: 1.0</div>
              <div>STATUS: ACTIVE</div>
            </div>
          </div>
          <div className="border-t-2 border-white pt-4 mt-4 grid grid-cols-3 gap-4 text-sm">
            <div>
              <div className="text-xs opacity-70">EMAIL</div>
              <div>{personalInfo.email}</div>
            </div>
            <div>
              <div className="text-xs opacity-70">PHONE</div>
              <div>{personalInfo.phone}</div>
            </div>
            <div>
              <div className="text-xs opacity-70">LOCATION</div>
              <div>{personalInfo.location}</div>
            </div>
          </div>
        </header>

        {/* Summary Section */}
        {personalInfo.summary && (
          <section className="border-2 border-white p-6 mb-8">
            <div className="text-xs mb-3">SECTION 1.0 - OVERVIEW</div>
            <p className="leading-relaxed">{personalInfo.summary}</p>
          </section>
        )}

        {/* BLUEPRINT DRAWINGS - EXPERIENCE */}
        {experience.length > 0 && (
          <section className="mb-8">
            <div className="border-4 border-white p-4 mb-6">
              <h3 className="text-3xl font-bold">
                SECTION 2.0 - CAREER SPECIFICATIONS
              </h3>
            </div>

            <div className="space-y-10">
              {experience.map((exp, idx) => (
                <div
                  key={exp.id}
                  className="border-2 border-white p-8 relative"
                >
                  {/* Drawing Number */}
                  <div className="absolute top-0 right-0 bg-white text-blue-900 px-4 py-2 font-bold">
                    DWG #{idx + 1}
                  </div>

                  {/* Technical Header */}
                  <div className="grid grid-cols-12 gap-4 mb-6">
                    <div className="col-span-8 border-r-2 border-white pr-6">
                      <div className="text-xs opacity-70 mb-1">
                        POSITION TITLE
                      </div>
                      <h4 className="text-3xl font-bold mb-2">
                        {exp.position}
                      </h4>
                      <div className="text-xs opacity-70 mb-1">
                        ORGANIZATION
                      </div>
                      <p className="text-xl font-bold">{exp.company}</p>
                      {exp.location && (
                        <>
                          <div className="text-xs opacity-70 mb-1 mt-2">
                            LOCATION
                          </div>
                          <p>{exp.location}</p>
                        </>
                      )}
                    </div>

                    <div className="col-span-4">
                      <div className="space-y-3">
                        <div>
                          <div className="text-xs opacity-70 mb-1">
                            START DATE
                          </div>
                          <div className="font-bold">{exp.startDate}</div>
                        </div>
                        <div>
                          <div className="text-xs opacity-70 mb-1">
                            END DATE
                          </div>
                          <div className="font-bold">
                            {exp.current ? "ONGOING" : exp.endDate}
                          </div>
                        </div>
                        {exp.current && (
                          <div className="bg-white text-blue-900 px-3 py-2 text-center font-bold text-sm">
                            ⚡ ACTIVE
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Specifications Grid */}
                  <div className="border-t-2 border-white pt-6">
                    <div className="text-xs mb-4 opacity-70">
                      DETAILED SPECIFICATIONS
                    </div>

                    <div className="space-y-4">
                      {exp.description.map((desc, descIdx) => (
                        <div
                          key={`${exp.id}-desc-${descIdx}`}
                          className="grid grid-cols-12 gap-4"
                        >
                          {/* Spec Number */}
                          <div className="col-span-1">
                            <div className="w-12 h-12 border-2 border-white flex items-center justify-center font-bold">
                              {idx + 1}.{descIdx + 1}
                            </div>
                          </div>

                          {/* Spec Content */}
                          <div className="col-span-11 border-l-2 border-white pl-6">
                            <p className="leading-relaxed">{desc}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Technical Notes */}
                  <div className="mt-6 border-t-2 border-white pt-4">
                    <div className="flex justify-between items-center text-xs">
                      <div>
                        <span className="opacity-70">ACHIEVEMENT COUNT: </span>
                        <span className="font-bold">
                          {exp.description.length}
                        </span>
                      </div>
                      <div>
                        <span className="opacity-70">SKILLS DEPLOYED: </span>
                        <span className="font-bold">
                          {skills
                            .flatMap((s) => s.items)
                            .slice(0, 3)
                            .join(", ")}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Measurement scale */}
                  <div className="absolute bottom-2 left-8 right-8 flex justify-between text-xs opacity-50">
                    <div>0</div>
                    <div>1</div>
                    <div>2</div>
                    <div>3</div>
                    <div>4</div>
                    <div>5</div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Additional Sections */}
        <div className="grid grid-cols-2 gap-6">
          {education.length > 0 && (
            <section className="border-2 border-white p-6">
              <div className="text-xs mb-3 opacity-70">
                SECTION 3.0 - QUALIFICATIONS
              </div>
              <h3 className="text-xl font-bold mb-4">EDUCATION</h3>
              <div className="space-y-4">
                {education.map((edu, idx) => (
                  <div key={edu.id} className="border-l-2 border-white pl-4">
                    <div className="text-xs opacity-70">EDU-{idx + 1}</div>
                    <h4 className="font-bold">{edu.degree}</h4>
                    <p className="text-sm">{edu.institution}</p>
                    <p className="text-sm opacity-70">{edu.graduationDate}</p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section className="border-2 border-white p-6">
              <div className="text-xs mb-3 opacity-70">
                SECTION 4.0 - TECHNICAL SPECS
              </div>
              <h3 className="text-xl font-bold mb-4">SKILLS</h3>
              <div className="space-y-3">
                {skills.map((skillGroup, idx) => (
                  <div key={`experience-${idx}`}>
                    <div className="text-xs opacity-70 mb-1">
                      CAT-{idx + 1}: {skillGroup.category}
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, skillIdx) => (
                        <span
                          key={skill}
                          className="px-2 py-1 border border-white text-xs"
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>

        {/* Blueprint footer */}
        <footer className="mt-8 border-t-2 border-white pt-4 text-xs opacity-70 text-center">
          <div>CONFIDENTIAL DOCUMENT • FOR PROFESSIONAL USE ONLY</div>
          <div className="mt-2">
            © {new Date().getFullYear()} {personalInfo.name} • ALL RIGHTS
            RESERVED
          </div>
        </footer>
      </div>
    </div>
  );
}
