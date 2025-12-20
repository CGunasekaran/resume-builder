import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function GeometricSplit({ data, style }: Props) {
  const {
    personalInfo,
    experience,
    education,
    skills,
    projects,
    certifications,
  } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white shadow-lg overflow-hidden relative"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Background Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Large circle top right */}
        <div
          className="absolute -top-32 -right-32 w-80 h-80 rounded-full opacity-5"
          style={{ backgroundColor: colors.primary }}
        />
        {/* Triangle bottom left */}
        <div
          className="absolute -bottom-20 -left-20 w-0 h-0 opacity-5"
          style={{
            borderLeft: "200px solid transparent",
            borderRight: "200px solid transparent",
            borderBottom: `200px solid ${colors.accent}`,
          }}
        />
        {/* Small hexagon */}
        <div
          className="absolute top-1/2 right-20 w-16 h-16 opacity-10"
          style={{
            backgroundColor: colors.accent,
            clipPath:
              "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
          }}
        />
      </div>

      {/* Split Screen Layout */}
      <div className="flex h-full relative z-10">
        {/* LEFT SIDE - Dark Geometric Panel (40%) */}
        <aside
          className="w-[40%] relative overflow-hidden"
          style={{
            background: `linear-gradient(135deg, ${colors.primary} 0%, ${colors.secondary} 100%)`,
            clipPath: "polygon(0 0, 100% 0, 85% 100%, 0 100%)",
          }}
        >
          {/* Geometric decorative elements */}
          <div className="absolute top-0 right-0 w-32 h-32 opacity-10">
            <div
              className="w-full h-full"
              style={{
                backgroundColor: "white",
                clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
              }}
            />
          </div>

          <div className="absolute bottom-20 left-10 w-20 h-20 opacity-10">
            <div
              className="w-full h-full rounded-full"
              style={{ backgroundColor: "white" }}
            />
          </div>

          <div className="p-10 relative z-10">
            {/* Profile Section with Hexagon */}
            <div className="mb-10">
              <div
                className="w-32 h-32 mx-auto mb-6 flex items-center justify-center text-4xl font-black relative"
                style={{
                  background: `linear-gradient(135deg, ${colors.accent}, white)`,
                  clipPath:
                    "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                }}
              >
                <span style={{ color: colors.primary }}>
                  {personalInfo.name
                    .split(" ")
                    .map((n) => n[0])
                    .join("")}
                </span>
              </div>

              <h1 className="text-3xl font-black text-center mb-2 leading-tight">
                {personalInfo.name}
              </h1>
              <div
                className="h-1 w-20 mx-auto mb-4"
                style={{ backgroundColor: colors.accent }}
              />
              <h2 className="text-lg text-center font-light opacity-90">
                {personalInfo.title}
              </h2>
            </div>

            {/* Contact Info with Geometric Icons */}
            <section className="mb-10">
              <div className="flex items-center gap-3 mb-4">
                <div
                  className="w-8 h-8 rounded-lg flex items-center justify-center transform rotate-45"
                  style={{ backgroundColor: colors.accent }}
                >
                  <span className="transform -rotate-45 text-sm">✉</span>
                </div>
                <h3 className="text-xs uppercase tracking-widest font-bold opacity-70">
                  Contact
                </h3>
              </div>

              <div className="space-y-3 text-sm pl-2">
                {personalInfo.email && (
                  <div className="flex items-center gap-3">
                    <div
                      className="w-1 h-1 rounded-full"
                      style={{ backgroundColor: colors.accent }}
                    />
                    <span className="break-all">{personalInfo.email}</span>
                  </div>
                )}
                {personalInfo.phone && (
                  <div className="flex items-center gap-3">
                    <div
                      className="w-1 h-1 rounded-full"
                      style={{ backgroundColor: colors.accent }}
                    />
                    <span>{personalInfo.phone}</span>
                  </div>
                )}
                {personalInfo.location && (
                  <div className="flex items-center gap-3">
                    <div
                      className="w-1 h-1 rounded-full"
                      style={{ backgroundColor: colors.accent }}
                    />
                    <span>{personalInfo.location}</span>
                  </div>
                )}
                {personalInfo.linkedin && (
                  <div className="flex items-center gap-3">
                    <div
                      className="w-1 h-1 rounded-full"
                      style={{ backgroundColor: colors.accent }}
                    />
                    <span className="break-all">{personalInfo.linkedin}</span>
                  </div>
                )}
                {personalInfo.website && (
                  <div className="flex items-center gap-3">
                    <div
                      className="w-1 h-1 rounded-full"
                      style={{ backgroundColor: colors.accent }}
                    />
                    <span className="break-all">{personalInfo.website}</span>
                  </div>
                )}
              </div>
            </section>

            {/* Skills with Geometric Containers */}
            {skills.length > 0 && (
              <section className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-8 h-8 flex items-center justify-center"
                    style={{
                      backgroundColor: colors.accent,
                      clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                    }}
                  >
                    <span className="text-sm">⚡</span>
                  </div>
                  <h3 className="text-xs uppercase tracking-widest font-bold opacity-70">
                    Skills
                  </h3>
                </div>

                <div className="space-y-5 pl-2">
                  {skills.map((skillGroup, idx) => (
                    <div key={`skills-${idx}`}>
                      <h4 className="font-bold text-sm mb-3 flex items-center gap-2">
                        <div
                          className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                          style={{
                            backgroundColor: colors.accent,
                            color: colors.primary,
                          }}
                        >
                          {idx + 1}
                        </div>
                        {skillGroup.category}
                      </h4>
                      <div className="space-y-2">
                        {skillGroup.items.map((skill, skillIdx) => (
                          <div key={skill} className="flex items-center gap-2">
                            <div className="flex-1">
                              <div className="text-xs mb-1 opacity-90">
                                {skill}
                              </div>
                              <div className="h-1 bg-white bg-opacity-20 rounded-full overflow-hidden">
                                <div
                                  className="h-full rounded-full transition-all"
                                  style={{
                                    width: `${85 + ((skillIdx * 3) % 15)}%`,
                                    backgroundColor: colors.accent,
                                  }}
                                />
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Education with Triangle Bullets */}
            {education.length > 0 && (
              <section className="mb-10">
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-0 h-0 border-l-[16px] border-l-transparent border-r-[16px] border-r-transparent"
                    style={{ borderBottom: `16px solid ${colors.accent}` }}
                  />
                  <h3 className="text-xs uppercase tracking-widest font-bold opacity-70">
                    Education
                  </h3>
                </div>

                <div className="space-y-4 pl-2">
                  {education.map((edu) => (
                    <div key={edu.id}>
                      <div
                        className="text-xs mb-1 px-2 py-1 inline-block rounded"
                        style={{ backgroundColor: colors.accent }}
                      >
                        {edu.graduationDate}
                      </div>
                      <h4 className="font-bold text-sm mt-1">{edu.degree}</h4>
                      <p className="text-sm opacity-90">{edu.field}</p>
                      <p className="text-xs opacity-75">{edu.institution}</p>
                      {edu.gpa && (
                        <p className="text-xs opacity-75 mt-1">
                          GPA: {edu.gpa}
                        </p>
                      )}
                    </div>
                  ))}
                </div>
              </section>
            )}

            {/* Certifications */}
            {certifications && certifications.length > 0 && (
              <section>
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-8 h-8 rounded-full flex items-center justify-center border-2"
                    style={{ borderColor: colors.accent }}
                  >
                    <span className="text-sm">🏆</span>
                  </div>
                  <h3 className="text-xs uppercase tracking-widest font-bold opacity-70">
                    Certifications
                  </h3>
                </div>

                <div className="space-y-3 pl-2">
                  {certifications.map((cert) => (
                    <div key={cert.id}>
                      <h4 className="font-bold text-sm">{cert.name}</h4>
                      <p className="text-xs opacity-75">{cert.issuer}</p>
                      <p className="text-xs opacity-75">{cert.date}</p>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </aside>

        {/* RIGHT SIDE - Light Content Area (60%) */}
        <main className="w-[60%] p-12 pl-20" style={{ color: colors.text }}>
          {/* Profile Summary with Geometric Border */}
          {personalInfo.summary && (
            <section className="mb-10">
              <div className="relative">
                {/* Geometric accent */}
                <div
                  className="absolute -left-12 top-0 w-8 h-8"
                  style={{
                    backgroundColor: colors.accent,
                    clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                  }}
                />

                <h3
                  className="text-2xl font-black mb-4 uppercase tracking-tight"
                  style={{ color: colors.primary }}
                >
                  Profile
                </h3>

                <div
                  className="p-5 rounded-r-2xl border-l-4 relative"
                  style={{
                    borderColor: colors.accent,
                    backgroundColor: `${colors.primary}05`,
                  }}
                >
                  {/* Small geometric decoration */}
                  <div
                    className="absolute -top-2 -right-2 w-6 h-6 rounded-full"
                    style={{ backgroundColor: colors.accent }}
                  />

                  <p className="leading-relaxed text-base">
                    {personalInfo.summary}
                  </p>
                </div>
              </div>
            </section>
          )}

          {/* Professional Experience with Timeline */}
          {experience.length > 0 && (
            <section className="mb-10">
              <div className="relative mb-6">
                {/* Geometric accent */}
                <div
                  className="absolute -left-12 top-0 w-8 h-8"
                  style={{
                    backgroundColor: colors.primary,
                    clipPath: "polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)",
                  }}
                />

                <h3
                  className="text-2xl font-black uppercase tracking-tight"
                  style={{ color: colors.primary }}
                >
                  Experience
                </h3>
              </div>

              <div className="space-y-8">
                {experience.map((exp, idx) => (
                  <div key={exp.id} className="relative">
                    {/* Timeline line */}
                    {idx !== experience.length - 1 && (
                      <div
                        className="absolute left-0 top-14 bottom-0 w-0.5"
                        style={{
                          background: `linear-gradient(180deg, ${colors.accent}, transparent)`,
                        }}
                      />
                    )}

                    {/* Timeline node - hexagon */}
                    <div
                      className="absolute left-0 top-5 w-3 h-3 -translate-x-[5px]"
                      style={{
                        backgroundColor: colors.accent,
                        clipPath:
                          "polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)",
                      }}
                    />

                    <div className="ml-6">
                      {/* Date badge with geometric shape */}
                      <div className="flex items-center gap-3 mb-3">
                        <div
                          className="px-4 py-1 text-xs font-bold rounded-r-full"
                          style={{ backgroundColor: colors.accent }}
                        >
                          {exp.startDate} —{" "}
                          {exp.current ? "Present" : exp.endDate}
                        </div>
                        {exp.current && (
                          <div
                            className="w-2 h-2 rounded-full animate-pulse"
                            style={{ backgroundColor: colors.accent }}
                          />
                        )}
                      </div>

                      <h4 className="text-xl font-bold mb-1">{exp.position}</h4>
                      <p
                        className="text-lg font-semibold mb-1"
                        style={{ color: colors.primary }}
                      >
                        {exp.company}
                      </p>
                      {exp.location && (
                        <p
                          className="text-sm mb-3"
                          style={{ color: colors.secondary }}
                        >
                          📍 {exp.location}
                        </p>
                      )}

                      <ul className="space-y-2">
                        {exp.description.map((desc, descIdx) => (
                          <li
                            key={`${exp.id}-desc-${descIdx}`}
                            className="flex items-start gap-3"
                          >
                            {/* Geometric bullet */}
                            <div
                              className="mt-2 w-2 h-2 flex-shrink-0 transform rotate-45"
                              style={{ backgroundColor: colors.primary }}
                            />
                            <span className="leading-relaxed text-sm">
                              {desc}
                            </span>
                          </li>
                        ))}
                      </ul>

                      {/* Highlight achievements with geometric cards */}
                      {exp.highlights && exp.highlights.length > 0 && (
                        <div className="mt-4 flex flex-wrap gap-2">
                          {exp.highlights.map((highlight, hIdx) => (
                            <span
                              key={hIdx}
                              className="px-3 py-1 text-xs font-medium rounded-full"
                              style={{
                                backgroundColor: `${colors.accent}20`,
                                color: colors.accent,
                              }}
                            >
                              ✨ {highlight}
                            </span>
                          ))}
                        </div>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}

          {/* Projects Section with Card Layout */}
          {projects && projects.length > 0 && (
            <section>
              <div className="relative mb-6">
                {/* Geometric accent */}
                <div
                  className="absolute -left-12 top-0 w-8 h-8 rounded-lg transform rotate-45"
                  style={{ backgroundColor: colors.accent }}
                />

                <h3
                  className="text-2xl font-black uppercase tracking-tight"
                  style={{ color: colors.primary }}
                >
                  Projects
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-4">
                {projects.map((project, idx) => (
                  <div
                    key={project.id}
                    className="p-4 rounded-xl border-2 relative overflow-hidden group hover:shadow-lg transition-shadow"
                    style={{ borderColor: `${colors.primary}20` }}
                  >
                    {/* Geometric corner decoration */}
                    <div
                      className="absolute -top-2 -right-2 w-12 h-12 opacity-10 group-hover:opacity-20 transition-opacity"
                      style={{
                        backgroundColor: colors.accent,
                        clipPath: "polygon(100% 0, 100% 100%, 0 0)",
                      }}
                    />

                    {/* Project number badge */}
                    <div
                      className="absolute top-3 left-3 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black"
                      style={{ backgroundColor: colors.primary }}
                    >
                      {idx + 1}
                    </div>

                    <div className="mt-8">
                      <h4 className="font-bold text-base mb-2">
                        {project.name}
                      </h4>
                      <p
                        className="text-sm leading-relaxed mb-3"
                        style={{ color: colors.secondary }}
                      >
                        {project.description}
                      </p>

                      {project.technologies && (
                        <div className="flex flex-wrap gap-1">
                          {project.technologies.map((tech, techIdx) => (
                            <span
                              key={techIdx}
                              className="text-xs px-2 py-1 rounded"
                              style={{
                                backgroundColor: `${colors.primary}10`,
                                color: colors.primary,
                              }}
                            >
                              {tech}
                            </span>
                          ))}
                        </div>
                      )}

                      {project.url && (
                        <a
                          href={project.url}
                          className="text-xs mt-2 inline-flex items-center gap-1 font-semibold"
                          style={{ color: colors.accent }}
                        >
                          View Project →
                        </a>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </section>
          )}
        </main>
      </div>

      {/* Geometric Footer Accent */}
      <div className="absolute bottom-0 right-0 w-32 h-32 pointer-events-none">
        <div
          className="w-full h-full opacity-10"
          style={{
            background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
            clipPath: "polygon(100% 0, 100% 100%, 0 100%)",
          }}
        />
      </div>
    </div>
  );
}
