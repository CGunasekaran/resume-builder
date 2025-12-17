import { ResumeData, StyleConfig } from '@/lib/types/resume';
import { ContrastText, IconBadge } from '@/components/ui/ContrastText';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function CreativeExperienceCards({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-gradient-to-br from-gray-50 to-white p-10 shadow-lg"
      style={{ fontFamily: fontFamily, color: colors.text }}
    >
      {/* Modern Header */}
      <header className="mb-10">
        <div className="flex items-center gap-6 mb-8">
          <div
            className="w-24 h-24 rounded-3xl flex items-center justify-center text-4xl font-black transform rotate-3"
            style={{
              background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
            }}
          >
            {personalInfo.name.split(' ').map(n => n[0]).join('')}
          </div>
          <div>
            <h1 className="text-5xl font-black mb-2" style={{ color: colors.primary }}>
              {personalInfo.name}
            </h1>
            <h2 className="text-2xl" style={{ color: colors.secondary }}>
              {personalInfo.title}
            </h2>
          </div>
        </div>

        <div className="flex gap-4">
          {personalInfo.email && (
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm">
              <span>📧</span>
              <span className="text-sm">{personalInfo.email}</span>
            </div>
          )}
          {personalInfo.phone && (
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm">
              <span>📱</span>
              <span className="text-sm">{personalInfo.phone}</span>
            </div>
          )}
          {personalInfo.location && (
            <div className="flex items-center gap-2 px-4 py-2 bg-white rounded-xl shadow-sm">
              <span>📍</span>
              <span className="text-sm">{personalInfo.location}</span>
            </div>
          )}
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-10">
          <div
            className="p-6 rounded-2xl"
            style={{
              background: `linear-gradient(135deg, ${colors.primary}10, ${colors.accent}10)`,
            }}
          >
            <p className="text-lg leading-relaxed">{personalInfo.summary}</p>
          </div>
        </section>
      )}

      {/* Experience Cards - Main Focus */}
      {experience.length > 0 && (
        <section className="mb-10">
          <h3 className="text-3xl font-black mb-8 flex items-center gap-4" style={{ color: colors.primary }}>
            <span className="text-4xl">💼</span>
            Work Experience
          </h3>

          <div className="space-y-6">
            {experience.map((exp, idx) => (
              <div
                key={exp.id}
                className="relative group"
              >
                {/* Main Card */}
                <div
                  className="bg-white rounded-3xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1"
                  style={{
                    border: `3px solid ${exp.current ? colors.accent : 'transparent'}`,
                  }}
                >
                  {/* Card Header */}
                  <div
                    className="p-6 relative overflow-hidden"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}15, ${colors.accent}15)`,
                    }}
                  >
                    {/* Decorative pattern */}
                    <div className="absolute top-0 right-0 text-7xl opacity-5">
                      {idx % 3 === 0 ? '🚀' : idx % 3 === 1 ? '⭐' : '💡'}
                    </div>

                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-3">
                        <div className="flex-1">
                          <h4 className="text-2xl font-black mb-2">{exp.position}</h4>
                          <p className="text-xl font-bold" style={{ color: colors.primary }}>
                            {exp.company}
                          </p>
                        </div>
                        
                        {/* Status badge */}
                        {exp.current && (
                          <ContrastText backgroundColor={colors.accent} className="px-4 py-2 rounded-full font-bold text-sm animate-pulse">
                            ✨ CURRENT
                          </ContrastText>
                        )}
                      </div>

                      <div className="flex gap-4 text-sm">
                        <div
                          className="flex items-center gap-2 px-3 py-1 rounded-full bg-white"
                          style={{ color: colors.secondary }}
                        >
                          <span>📅</span>
                          <span className="font-semibold">
                            {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                          </span>
                        </div>
                        {exp.location && (
                          <div
                            className="flex items-center gap-2 px-3 py-1 rounded-full bg-white"
                            style={{ color: colors.secondary }}
                          >
                            <span>📍</span>
                            <span className="font-semibold">{exp.location}</span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-6">
                    <div className="space-y-3">
                      {exp.description.map((desc, descIdx) => (
                        <div
                          key={`${exp.id}-desc-${descIdx}`}
                          className="flex items-start gap-4 p-4 rounded-xl hover:bg-gray-50 transition-colors"
                        >
                          <div
                            className="w-8 h-8 rounded-lg flex items-center justify-center font-bold flex-shrink-0"
                            style={{
                              background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                            }}
                          >
                            {descIdx + 1}
                          </div>
                          <p className="leading-relaxed pt-1">{desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Card Footer - Skills used */}
                  <div
                    className="px-6 py-4 border-t"
                    style={{ borderColor: `${colors.primary}20` }}
                  >
                    <div className="flex items-center gap-2 text-sm font-semibold mb-2" style={{ color: colors.secondary }}>
                      <span>🎯</span>
                      <span>Key Skills Applied:</span>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      {skills.flatMap(s => s.items).slice(0, 5).map((skill, skillIdx) => (
                        <span
                          key={skillIdx}
                          className="px-3 py-1 rounded-full text-xs font-medium"
                          style={{
                            backgroundColor: `${colors.primary}10`,
                            color: colors.primary,
                          }}
                        >
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Connecting line to next card */}
                {idx < experience.length - 1 && (
                  <div className="flex justify-center my-4">
                    <div className="flex flex-col items-center">
                      <div className="w-1 h-6" style={{ backgroundColor: `${colors.primary}30` }} />
                      <div
                        className="w-3 h-3 rounded-full"
                        style={{ backgroundColor: colors.primary }}
                      />
                      <div className="w-1 h-6" style={{ backgroundColor: `${colors.primary}30` }} />
                    </div>
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Education & Skills - Compact */}
      <div className="grid grid-cols-2 gap-6">
        {education.length > 0 && (
          <section>
            <h3 className="text-xl font-black mb-4 flex items-center gap-3" style={{ color: colors.primary }}>
              <span className="text-2xl">🎓</span>
              Education
            </h3>
            <div className="space-y-3">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="bg-white p-4 rounded-xl shadow-sm"
                >
                  <ContrastText backgroundColor={colors.primary} as="h4" className="font-bold">{edu.degree}</ContrastText>
                  <p className="text-sm" style={{ color: colors.primary }}>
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

        {skills.length > 0 && (
          <section>
            <h3 className="text-xl font-black mb-4 flex items-center gap-3" style={{ color: colors.primary }}>
              <span className="text-2xl">⚡</span>
              Skills
            </h3>
            <div className="space-y-3">
              {skills.map((skillGroup, idx) => (
                <div key={`experience-${idx}`} className="bg-white p-4 rounded-xl shadow-sm">
                  <h4 className="font-bold text-sm mb-2">{skillGroup.category}</h4>
                  <div className="flex flex-wrap gap-1">
                    {skillGroup.items.slice(0, 4).map((skill, skillIdx) => (
                      <span
                        key={skillIdx}
                        className="px-2 py-1 rounded text-xs"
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
  );
}
