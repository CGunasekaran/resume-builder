import { ResumeData, StyleConfig } from '@/lib/types/resume';
import { ContrastText, IconBadge } from '@/components/ui/ContrastText';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function CreativeIllustrated({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white shadow-lg"
      style={{ fontFamily: fontFamily }}
    >
      {/* Creative Header with Illustrations */}
      <header
        className="relative p-12 overflow-hidden"
        style={{
          background: `linear-gradient(135deg, ${colors.primary}20 0%, ${colors.accent}20 100%)`,
        }}
      >
        {/* Decorative illustrations */}
        <div className="absolute top-0 right-0 text-9xl opacity-10">✨</div>
        <div className="absolute bottom-0 left-0 text-7xl opacity-10">🚀</div>

        <div className="relative z-10">
          <div className="flex items-start gap-8">
            <div
              className="w-32 h-32 rounded-full flex items-center justify-center text-5xl"
              style={{
                background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
              }}
            >
              👨‍💼
            </div>
            <div className="flex-1">
              <h1 className="text-5xl font-black mb-3" style={{ color: colors.primary }}>
                {personalInfo.name}
              </h1>
              <h2 className="text-2xl mb-6" style={{ color: colors.secondary }}>
                {personalInfo.title}
              </h2>
              <div className="flex flex-wrap gap-4 text-sm">
                {personalInfo.email && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
                    <span>📧</span>
                    <span>{personalInfo.email}</span>
                  </div>
                )}
                {personalInfo.phone && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
                    <span>📱</span>
                    <span>{personalInfo.phone}</span>
                  </div>
                )}
                {personalInfo.location && (
                  <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-sm">
                    <span>📍</span>
                    <span>{personalInfo.location}</span>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="p-12">
        {/* Summary with Illustration */}
        {personalInfo.summary && (
          <section className="mb-10">
            <div className="flex items-start gap-4">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-3xl flex-shrink-0"
                style={{ backgroundColor: `${colors.primary}20` }}
              >
                💡
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-black mb-4" style={{ color: colors.primary }}>
                  MY STORY
                </h3>
                <p className="leading-relaxed text-lg">{personalInfo.summary}</p>
              </div>
            </div>
          </section>
        )}

        {/* Experience with Icons */}
        {experience.length > 0 && (
          <section className="mb-10">
            <div className="flex items-center gap-4 mb-8">
              <div
                className="w-16 h-16 rounded-full flex items-center justify-center text-3xl"
                style={{ backgroundColor: `${colors.accent}20` }}
              >
                💼
              </div>
              <h3 className="text-3xl font-black" style={{ color: colors.primary }}>
                MY JOURNEY
              </h3>
            </div>

            <div className="space-y-8">
              {experience.map((exp, idx) => (
                <div key={exp.id} className="relative">
                  <div
                    className="absolute -left-12 top-0 w-12 h-12 rounded-full flex items-center justify-center font-black text-xl"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                    }}
                  >
                    {idx + 1}
                  </div>

                  <div
                    className="p-6 rounded-2xl"
                    style={{ backgroundColor: `${colors.primary}05` }}
                  >
                    <div className="flex justify-between items-start mb-3">
                      <div>
                        <h4 className="text-2xl font-bold mb-1">{exp.position}</h4>
                        <p className="text-xl font-semibold" style={{ color: colors.primary }}>
                          {exp.company}
                        </p>
                      </div>
                      <div
                        className="px-4 py-2 rounded-full text-sm font-bold"
                        style={{
                          backgroundColor: colors.accent,
                          color: 'white',
                        }}
                      >
                        {exp.startDate} - {exp.current ? 'Now' : exp.endDate}
                      </div>
                    </div>
                    <ul className="space-y-2">
                      {exp.description.map((desc, descIdx) => (
                        <li key={descIdx} className="flex items-start gap-3">
                          <span className="text-xl" style={{ color: colors.accent }}>✓</span>
                          <span className="leading-relaxed">{desc}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Education & Skills with Illustrations */}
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
                <h3 className="text-2xl font-black" style={{ color: colors.primary }}>
                  LEARNING
                </h3>
              </div>
              <div className="space-y-4">
                {education.map((edu) => (
                  <div
                    key={edu.id}
                    className="p-4 rounded-xl"
                    style={{ backgroundColor: `${colors.secondary}10` }}
                  >
                    <h4 className="font-bold text-lg">{edu.degree}</h4>
                    <p className="font-semibold" style={{ color: colors.primary }}>
                      {edu.institution}
                    </p>
                    <p style={{ color: colors.secondary }}>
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
                <h3 className="text-2xl font-black" style={{ color: colors.primary }}>
                  POWERS
                </h3>
              </div>
              <div className="space-y-4">
                {skills.map((skillGroup, idx) => (
                  <div key={idx}>
                    <h4 className="font-bold mb-3 flex items-center gap-2">
                      <span className="text-xl">🔹</span>
                      {skillGroup.category}
                    </h4>
                    <div className="flex flex-wrap gap-2">
                      {skillGroup.items.map((skill, skillIdx) => (
                        <span
                          key={skillIdx}
                          className="px-4 py-2 rounded-full font-medium"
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
