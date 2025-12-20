import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ExperienceMagazine({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Magazine Cover Header */}
      <header className="relative h-64 overflow-hidden">
        {/* Background with large text */}
        <div
          className="absolute inset-0 flex items-center justify-center overflow-hidden"
          style={{ backgroundColor: colors.primary }}
        >
          <div className="opacity-10 font-black text-[20rem] leading-none">
            {personalInfo.name.charAt(0)}
          </div>
        </div>

        {/* Content */}
        <div className="relative z-10 p-12 h-full flex flex-col justify-between">
          <div>
            <div className="text-sm font-bold mb-2 tracking-widest">
              PROFESSIONAL PORTFOLIO
            </div>
            <h1 className="text-7xl font-black leading-none mb-4">
              {personalInfo.name.split(" ")[0]}
              <br />
              {personalInfo.name.split(" ")[1]}
            </h1>
            <div
              className="w-32 h-2 rounded-full mb-4"
              style={{ backgroundColor: colors.accent }}
            />
            <ContrastText
              backgroundColor={colors.primary}
              as="h2"
              className="text-2xl font-light"
            >
              {personalInfo.title}
            </ContrastText>
          </div>

          <div className="flex gap-8 text-sm">
            {personalInfo.email && <div>{personalInfo.email}</div>}
            {personalInfo.phone && <div>{personalInfo.phone}</div>}
            {personalInfo.location && <div>{personalInfo.location}</div>}
          </div>
        </div>
      </header>

      {/* Pull Quote - Summary */}
      {personalInfo.summary && (
        <section
          className="p-12 border-l-8 ml-12"
          style={{ borderColor: colors.accent }}
        >
          <div
            className="text-4xl font-black mb-4"
            style={{ color: colors.accent }}
          >
            "
          </div>
          <p
            className="text-2xl italic leading-relaxed mb-4"
            style={{ color: colors.primary }}
          >
            {personalInfo.summary}
          </p>
          <div
            className="text-4xl font-black text-right"
            style={{ color: colors.accent }}
          >
            "
          </div>
        </section>
      )}

      {/* FEATURE ARTICLES - EXPERIENCE SECTION */}
      {experience.length > 0 && (
        <section className="p-12">
          <div className="mb-12">
            <div className="flex items-end gap-6 mb-4">
              <h3
                className="text-8xl font-black leading-none"
                style={{ color: colors.primary }}
              >
                FEATURE
              </h3>
              <div
                className="pb-4 text-3xl font-bold"
                style={{ color: colors.secondary }}
              >
                Articles
              </div>
            </div>
            <div className="h-2" style={{ backgroundColor: colors.primary }} />
          </div>

          <div className="space-y-16">
            {experience.map((exp, idx) => (
              <article key={exp.id} className="relative">
                {/* Article Header */}
                <div className="mb-8">
                  {/* Category Tag */}
                  <div
                    className="inline-block px-6 py-2 font-black text-sm mb-6 skew-x-[-5deg]"
                    style={{ backgroundColor: colors.accent }}
                  >
                    <span className="skew-x-[5deg] inline-block">
                      STORY #{idx + 1} • {exp.current ? "ONGOING" : "COMPLETED"}
                    </span>
                  </div>

                  {/* Headline */}
                  <ContrastText
                    backgroundColor={colors.primary}
                    as="h4"
                    className="text-6xl font-black leading-tight mb-4"
                  >
                    {exp.position}
                  </ContrastText>

                  {/* Byline */}
                  <div className="flex items-center gap-6 text-lg">
                    <div
                      className="font-black"
                      style={{ color: colors.primary }}
                    >
                      AT {exp.company.toUpperCase()}
                    </div>
                    <div
                      className="w-2 h-2 rounded-full"
                      style={{ backgroundColor: colors.accent }}
                    />
                    <div style={{ color: colors.secondary }}>
                      {exp.startDate} - {exp.current ? "PRESENT" : exp.endDate}
                    </div>
                    {exp.location && (
                      <>
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: colors.accent }}
                        />
                        <div style={{ color: colors.secondary }}>
                          {exp.location}
                        </div>
                      </>
                    )}
                  </div>
                </div>

                {/* Article Body - Multi-column layout */}
                <div className="grid grid-cols-12 gap-8">
                  {/* Large Initial Letter */}
                  <div className="col-span-2">
                    <div
                      className="text-[12rem] font-black leading-none text-center"
                      style={{ color: `${colors.primary}20` }}
                    >
                      {idx + 1}
                    </div>
                  </div>

                  {/* Content Columns */}
                  <div className="col-span-10">
                    <div className="space-y-6">
                      {exp.description.map((desc, descIdx) => (
                        <div key={`${exp.id}-desc-${descIdx}`}>
                          {/* Drop cap for first paragraph */}
                          {descIdx === 0 ? (
                            <div className="flex gap-4">
                              <ContrastText
                                backgroundColor={colors.primary}
                                className="w-16 h-16 flex items-center justify-center text-3xl font-black flex-shrink-0"
                              >
                                {descIdx + 1}
                              </ContrastText>
                              <p className="text-lg leading-relaxed pt-2">
                                {desc}
                              </p>
                            </div>
                          ) : (
                            <div className="flex gap-4">
                              <ContrastText
                                backgroundColor={colors.accent}
                                className="w-16 h-16 flex items-center justify-center text-2xl font-black flex-shrink-0"
                              >
                                {descIdx + 1}
                              </ContrastText>
                              <p className="text-lg leading-relaxed pt-3">
                                {desc}
                              </p>
                            </div>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Sidebar callout */}
                    <div
                      className="mt-8 p-6 border-l-4"
                      style={{
                        backgroundColor: `${colors.accent}10`,
                        borderColor: colors.accent,
                      }}
                    >
                      <div
                        className="font-black text-sm mb-3"
                        style={{ color: colors.accent }}
                      >
                        KEY TAKEAWAY
                      </div>
                      <p
                        className="font-bold text-xl"
                        style={{ color: colors.primary }}
                      >
                        {exp.description.length} major contributions delivered
                        across {exp.current ? "ongoing" : "completed"} tenure
                      </p>
                    </div>
                  </div>
                </div>

                {/* Article Footer */}
                <div
                  className="mt-8 pt-8 border-t-2"
                  style={{ borderColor: `${colors.primary}20` }}
                >
                  <div className="flex justify-between items-center">
                    <div className="flex gap-3">
                      {skills
                        .flatMap((s) => s.items)
                        .slice(0, 5)
                        .map((skill, skillIdx) => (
                          <span
                            key={skillIdx}
                            className="px-4 py-2 font-bold text-sm"
                            style={{
                              backgroundColor: `${colors.primary}15`,
                              color: colors.primary,
                            }}
                          >
                            #{skill}
                          </span>
                        ))}
                    </div>
                    {exp.current && (
                      <ContrastText
                        backgroundColor={colors.accent}
                        className="px-6 py-3 font-black"
                      >
                        ⭐ CURRENT POSITION
                      </ContrastText>
                    )}
                  </div>
                </div>

                {/* Page separator */}
                {idx < experience.length - 1 && (
                  <div className="my-12 flex items-center gap-4">
                    <div
                      className="flex-1 h-px"
                      style={{ backgroundColor: colors.primary }}
                    />
                    <div className="text-4xl" style={{ color: colors.accent }}>
                      ✦
                    </div>
                    <div
                      className="flex-1 h-px"
                      style={{ backgroundColor: colors.primary }}
                    />
                  </div>
                )}
              </article>
            ))}
          </div>
        </section>
      )}

      {/* Back Matter - Education & Skills */}
      <footer className="p-12 bg-gray-50">
        <div className="grid grid-cols-2 gap-12">
          {education.length > 0 && (
            <section>
              <h3
                className="text-3xl font-black mb-6"
                style={{ color: colors.primary }}
              >
                CREDENTIALS
              </h3>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-5 bg-white border-l-4"
                    style={{ borderColor: colors.primary }}
                  >
                    <h4 className="font-black text-lg">{edu.degree}</h4>
                    <p className="font-bold" style={{ color: colors.primary }}>
                      {edu.institution}
                    </p>
                    <p style={{ color: colors.secondary }}>
                      {edu.field && `${edu.field} • `}
                      {edu.graduationDate}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <h3
                className="text-3xl font-black mb-6"
                style={{ color: colors.primary }}
              >
                EXPERTISE
              </h3>
              <div className="space-y-4">
                {skills.map((skillGroup, idx) => (
                  <div key={`experience-${idx}`} className="p-5 bg-white">
                    <h4 className="font-black mb-3">{skillGroup.category}</h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, skillIdx) => (
                        <span
                          key={skill}
                          className="px-3 py-1 text-sm font-bold"
                          style={{
                            backgroundColor: `${colors.primary}20`,
                            color: colors.primary,
                          }}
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
      </footer>
    </div>
  );
}
