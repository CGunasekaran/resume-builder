import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function CreativeStorytelling({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white shadow-lg overflow-hidden"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Creative Header */}
      <header
        className="relative p-12 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${colors.primary}20 0%, ${colors.accent}20 100%)`,
        }}
      >
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 text-9xl opacity-5">📖</div>
        <div className="absolute bottom-0 left-0 text-7xl opacity-5">✨</div>

        <div className="relative z-10">
          <div className="inline-block mb-4">
            <ContrastText
              backgroundColor={colors.accent}
              className="px-6 py-2 rounded-full text-sm font-bold"
            >
              MY STORY
            </ContrastText>
          </div>
          <h1
            className="text-6xl font-black mb-4"
            style={{ color: colors.primary }}
          >
            {personalInfo.name}
          </h1>
          <h2
            className="text-3xl mb-8 font-light"
            style={{ color: colors.secondary }}
          >
            {personalInfo.title}
          </h2>
          <div className="flex flex-wrap gap-4">
            {personalInfo.email && (
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
                <span>📧</span>
                <span className="text-sm">{personalInfo.email}</span>
              </div>
            )}
            {personalInfo.phone && (
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
                <span>📱</span>
                <span className="text-sm">{personalInfo.phone}</span>
              </div>
            )}
            {personalInfo.location && (
              <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
                <span>📍</span>
                <span className="text-sm">{personalInfo.location}</span>
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="p-12">
        {/* Opening Chapter - Summary */}
        {personalInfo.summary && (
          <section className="mb-12">
            <div className="flex items-start gap-6">
              <div
                className="w-20 h-20 rounded-full flex items-center justify-center text-4xl flex-shrink-0"
                style={{ backgroundColor: `${colors.primary}20` }}
              >
                💭
              </div>
              <div className="flex-1">
                <h3
                  className="text-3xl font-black mb-4"
                  style={{ color: colors.primary }}
                >
                  Chapter One: The Beginning
                </h3>
                <p className="text-lg leading-relaxed italic">
                  "{personalInfo.summary}"
                </p>
              </div>
            </div>
          </section>
        )}

        {/* The Journey - Experience Stories */}
        {experience.length > 0 && (
          <section className="mb-12">
            <div className="text-center mb-10">
              <h3
                className="text-4xl font-black mb-3"
                style={{ color: colors.primary }}
              >
                The Journey
              </h3>
              <p className="text-lg" style={{ color: colors.secondary }}>
                A story of growth, challenges, and achievements
              </p>
            </div>

            <div className="space-y-12">
              {experience.map((exp, idx) => (
                <div key={exp.id} className="relative">
                  {/* Story Card */}
                  <div
                    className="p-8 rounded-3xl relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}05, ${colors.accent}05)`,
                      border: `3px solid ${colors.primary}20`,
                    }}
                  >
                    {/* Chapter number decoration */}
                    <ContrastText
                      backgroundColor={colors.primary}
                      className="absolute -top-6 -right-6 w-32 h-32 rounded-full flex items-center justify-center opacity-10 font-black text-6xl"
                    >
                      {idx + 2}
                    </ContrastText>

                    {/* Story badge */}
                    <div className="flex items-center gap-4 mb-6">
                      <div
                        className="px-6 py-2 rounded-full font-bold"
                        style={{
                          background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                        }}
                      >
                        Chapter {idx + 2}
                      </div>
                      <div
                        className="px-4 py-2 rounded-full text-sm font-bold"
                        style={{
                          backgroundColor: exp.current
                            ? colors.accent
                            : `${colors.secondary}30`,
                          color: exp.current ? "white" : colors.secondary,
                        }}
                      >
                        {exp.startDate} -{" "}
                        {exp.current ? "✨ Current Chapter" : exp.endDate}
                      </div>
                    </div>

                    {/* Title */}
                    <h4 className="text-3xl font-black mb-2">{exp.position}</h4>
                    <p
                      className="text-2xl font-bold mb-1"
                      style={{ color: colors.primary }}
                    >
                      @ {exp.company}
                    </p>
                    {exp.location && (
                      <p
                        className="text-lg mb-6"
                        style={{ color: colors.secondary }}
                      >
                        📍 {exp.location}
                      </p>
                    )}

                    {/* Story content */}
                    <div className="space-y-4">
                      <p className="font-bold text-lg flex items-center gap-2">
                        <span className="text-2xl">📝</span>
                        Key Highlights:
                      </p>
                      {exp.description.map((desc, descIdx) => (
                        <div
                          key={`${exp.id}-desc-${descIdx}`}
                          className="flex items-start gap-4 p-4 rounded-xl"
                          style={{ backgroundColor: "white" }}
                        >
                          <ContrastText
                            backgroundColor={colors.accent}
                            className="w-8 h-8 rounded-full flex items-center justify-center font-bold flex-shrink-0"
                          >
                            {descIdx + 1}
                          </ContrastText>
                          <p className="leading-relaxed pt-1">{desc}</p>
                        </div>
                      ))}
                    </div>

                    {/* Story divider */}
                    <div className="mt-8 flex items-center gap-4">
                      <div className="flex gap-2">
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: colors.primary }}
                        />
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: colors.accent }}
                        />
                        <div
                          className="w-2 h-2 rounded-full"
                          style={{ backgroundColor: colors.secondary }}
                        />
                      </div>
                      <div
                        className="h-px flex-1"
                        style={{ backgroundColor: `${colors.primary}20` }}
                      />
                    </div>
                  </div>

                  {/* Connector to next chapter */}
                  {idx < experience.length - 1 && (
                    <div className="flex justify-center my-6">
                      <div className="flex flex-col items-center gap-2">
                        <div className="text-3xl">⬇️</div>
                        <span
                          className="text-sm font-bold"
                          style={{ color: colors.secondary }}
                        >
                          Then came...
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Supporting Cast - Education & Skills */}
        <div className="grid grid-cols-2 gap-10">
          {education.length > 0 && (
            <section>
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                  style={{ backgroundColor: `${colors.secondary}20` }}
                >
                  🎓
                </div>
                <ContrastText
                  backgroundColor={colors.primary}
                  as="h3"
                  className="text-2xl font-black"
                >
                  Education
                </ContrastText>
              </div>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-5 rounded-2xl"
                    style={{
                      backgroundColor: `${colors.secondary}10`,
                      borderLeft: `4px solid ${colors.secondary}`,
                    }}
                  >
                    <h4 className="font-bold text-lg">{edu.degree}</h4>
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
                  </div>
                ))}
              </div>
            </section>
          )}

          {skills.length > 0 && (
            <section>
              <div className="flex items-center gap-4 mb-6">
                <div
                  className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                  style={{ backgroundColor: `${colors.accent}20` }}
                >
                  ⚡
                </div>
                <h3
                  className="text-2xl font-black"
                  style={{ color: colors.primary }}
                >
                  Superpowers
                </h3>
              </div>
              <div className="space-y-4">
                {skills.map((skillGroup, idx) => (
                  <div key={`experience-${idx}`}>
                    <h4 className="font-bold mb-3 flex items-center gap-2">
                      <span className="text-xl">🔹</span>
                      {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, skillIdx) => (
                        <span
                          key={skill}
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
                  </div>
                ))}
              </div>
            </section>
          )}
        </div>
      </div>

      {/* The End */}
      <footer className="p-8 text-center">
        <div className="text-4xl mb-3">✨</div>
        <p className="text-lg font-bold" style={{ color: colors.primary }}>
          To be continued...
        </p>
      </footer>
    </div>
  );
}
