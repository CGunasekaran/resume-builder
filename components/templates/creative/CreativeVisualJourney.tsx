import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function CreativeVisualJourney({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  const icons = ["🚀", "⭐", "💡", "🎯", "🏆", "🌟", "✨", "💫"];

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white shadow-lg"
      style={{ fontFamily: fontFamily, color: "#000000" }}
    >
      {/* Hero Header */}
      <header
        className="relative p-12 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
          color: "white",
        }}
      >
        {/* Background pattern */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-10 left-10 text-8xl">🎨</div>
          <div className="absolute bottom-10 right-10 text-8xl">✨</div>
          <div className="absolute top-1/2 left-1/3 text-6xl">💼</div>
        </div>

        <div className="relative z-10">
          <div className="mb-4">
            <div className="inline-block px-4 py-2 bg-white bg-opacity-20 rounded-full text-sm font-bold">
              PROFESSIONAL JOURNEY
            </div>
          </div>
          <h1 className="text-6xl font-black mb-4">{personalInfo.name}</h1>
          <h2 className="text-3xl font-light mb-8">{personalInfo.title}</h2>
          <div className="flex gap-6">
            {personalInfo.email && <span>✉️ {personalInfo.email}</span>}
            {personalInfo.phone && <span>📱 {personalInfo.phone}</span>}
            {personalInfo.location && <span>📍 {personalInfo.location}</span>}
          </div>
        </div>
      </header>

      <div className="p-12">
        {/* Summary */}
        {personalInfo.summary && (
          <section className="mb-12">
            <div
              className="p-8 rounded-3xl text-center"
              style={{
                background: `linear-gradient(135deg, ${colors.primary}10, ${colors.accent}10)`,
              }}
            >
              <div className="text-5xl mb-4">💬</div>
              <p className="text-xl leading-relaxed font-medium">
                {personalInfo.summary}
              </p>
            </div>
          </section>
        )}

        {/* The Journey - Experience */}
        {experience.length > 0 && (
          <section className="mb-12">
            <h3
              className="text-4xl font-black text-center mb-12"
              style={{ color: colors.primary }}
            >
              My Professional Journey
            </h3>

            <div className="space-y-10">
              {experience.map((exp, idx) => (
                <div key={exp.id} className="relative">
                  {/* Journey Step */}
                  <div className="flex items-start gap-8">
                    {/* Visual Icon */}
                    <div
                      className="w-24 h-24 rounded-3xl flex items-center justify-center text-5xl flex-shrink-0 shadow-xl transform hover:scale-110 transition-transform"
                      style={{
                        background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                      }}
                    >
                      {icons[idx % icons.length]}
                    </div>

                    {/* Content */}
                    <div className="flex-1">
                      {/* Header */}
                      <div className="mb-4">
                        <div className="flex items-center gap-3 mb-3">
                          <h4 className="text-3xl font-black">
                            {exp.position}
                          </h4>
                          {exp.current && (
                            <ContrastText
                              backgroundColor={colors.accent}
                              className="px-4 py-2 rounded-full text-sm font-bold animate-pulse"
                            >
                              🔥 NOW
                            </ContrastText>
                          )}
                        </div>

                        <div className="flex items-center gap-4 flex-wrap">
                          <p
                            className="text-2xl font-bold"
                            style={{ color: colors.primary }}
                          >
                            {exp.company}
                          </p>
                          <div
                            className="px-4 py-1 rounded-full text-sm font-bold"
                            style={{
                              backgroundColor: `${colors.secondary}20`,
                              color: colors.secondary,
                            }}
                          >
                            {exp.startDate} -{" "}
                            {exp.current ? "Present" : exp.endDate}
                          </div>
                          {exp.location && (
                            <div
                              className="text-sm"
                              style={{ color: colors.secondary }}
                            >
                              📍 {exp.location}
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Achievements Grid */}
                      <div className="grid grid-cols-1 gap-4">
                        {exp.description.map((desc, descIdx) => (
                          <div
                            key={`${exp.id}-desc-${descIdx}`}
                            className="flex items-start gap-4 p-5 rounded-2xl hover:shadow-md transition-shadow"
                            style={{
                              backgroundColor: `${colors.primary}05`,
                              borderLeft: `4px solid ${colors.accent}`,
                            }}
                          >
                            <ContrastText
                              backgroundColor={colors.accent}
                              className="w-10 h-10 rounded-xl flex items-center justify-center font-black flex-shrink-0"
                            >
                              {descIdx + 1}
                            </ContrastText>
                            <p className="leading-relaxed pt-2">{desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Path connector */}
                  {idx < experience.length - 1 && (
                    <div className="ml-12 my-8 flex items-center gap-4">
                      <div
                        className="w-1 h-12"
                        style={{
                          background: `linear-gradient(180deg, ${colors.primary}, ${colors.accent})`,
                        }}
                      />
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
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Skills */}
        <div className="grid grid-cols-2 gap-10">
          {education.length > 0 && (
            <section>
              <h3
                className="text-2xl font-black mb-6 flex items-center gap-3"
                style={{ color: colors.primary }}
              >
                <span className="text-3xl">🎓</span>
                Education
              </h3>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-5 rounded-2xl"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}10, ${colors.accent}10)`,
                    }}
                  >
                    <ContrastText
                      backgroundColor={colors.primary}
                      as="h4"
                      className="font-bold text-lg"
                    >
                      {edu.degree}
                    </ContrastText>
                    <p
                      className="font-semibold"
                      style={{ color: colors.primary }}
                    >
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
                className="text-2xl font-black mb-6 flex items-center gap-3"
                style={{ color: colors.primary }}
              >
                <span className="text-3xl">⚡</span>
                Skills
              </h3>
              <div className="space-y-4">
                {skills.map((skillGroup, idx) => (
                  <div key={`experience-${idx}`}>
                    <h4 className="font-bold mb-3 text-lg">
                      {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, skillIdx) => (
                        <span
                          key={skill}
                          className="px-4 py-2 rounded-xl font-medium"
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
    </div>
  );
}
