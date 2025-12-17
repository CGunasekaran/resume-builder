import { ResumeData, StyleConfig } from '@/lib/types/resume';
import { ContrastText, IconBadge } from '@/components/ui/ContrastText';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function CreativeImpactTimeline({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white p-12 shadow-lg"
      style={{ fontFamily: fontFamily, color: colors.text }}
    >
      {/* Header */}
      <header className="mb-12 relative">
        <div
          className="absolute -top-6 -left-6 w-32 h-32 rounded-full opacity-10"
          style={{ backgroundColor: colors.primary }}
        />
        <div
          className="absolute -bottom-6 -right-6 w-24 h-24 rounded-full opacity-10"
          style={{ backgroundColor: colors.accent }}
        />

        <div className="relative z-10">
          <h1 className="text-6xl font-black mb-3" style={{ color: colors.primary }}>
            {personalInfo.name}
          </h1>
          <div className="flex items-center gap-4 mb-6">
            <div
              className="h-2 w-20 rounded-full"
              style={{ backgroundColor: colors.accent }}
            />
            <h2 className="text-2xl" style={{ color: colors.secondary }}>
              {personalInfo.title}
            </h2>
          </div>
          <div className="flex gap-6 text-sm">
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
          </div>
        </div>
      </header>

      {/* Summary */}
      {personalInfo.summary && (
        <section className="mb-12">
          <div className="flex items-start gap-6">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center text-3xl flex-shrink-0 transform -rotate-6"
              style={{ backgroundColor: colors.primary, color: 'white' }}
            >
              💫
            </div>
            <div className="flex-1">
              <h3 className="text-2xl font-black mb-4" style={{ color: colors.primary }}>
                Impact Summary
              </h3>
              <p className="text-lg leading-relaxed">{personalInfo.summary}</p>
            </div>
          </div>
        </section>
      )}

      {/* Impact Timeline - Experience */}
      {experience.length > 0 && (
        <section className="mb-12">
          <h3 className="text-3xl font-black mb-10 text-center" style={{ color: colors.primary }}>
            Career Impact Timeline
          </h3>

          <div className="relative">
            {/* Central Timeline */}
            <div
              className="absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-1"
              style={{
                background: `linear-gradient(180deg, ${colors.primary}, ${colors.accent})`,
              }}
            />

            <div className="space-y-16">
              {experience.map((exp, idx) => (
                <div
                  key={exp.id}
                  className={`relative flex items-start gap-8 ${
                    idx % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                  }`}
                >
                  {/* Content Side */}
                  <div className="w-1/2">
                    <div
                      className={`p-6 rounded-2xl ${
                        idx % 2 === 0 ? 'mr-8' : 'ml-8'
                      }`}
                      style={{
                        backgroundColor: `${colors.primary}05`,
                        border: `2px solid ${colors.primary}30`,
                      }}
                    >
                      {/* Date badge */}
                      <div className="flex items-center gap-3 mb-4">
                        <div
                          className="px-4 py-2 rounded-full font-bold text-sm"
                          style={{
                            background: `linear-gradient(90deg, ${colors.primary}, ${colors.accent})`,
                          }}
                        >
                          {exp.startDate} → {exp.current ? 'Now' : exp.endDate}
                        </div>
                        {exp.current && (
                          <div className="flex items-center gap-2">
                            <div
                              className="w-3 h-3 rounded-full animate-pulse"
                              style={{ backgroundColor: colors.accent }}
                            />
                            <span className="text-sm font-bold" style={{ color: colors.accent }}>
                              Current Role
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Position */}
                      <h4 className="text-2xl font-black mb-2">{exp.position}</h4>
                      <p className="text-xl font-bold mb-4" style={{ color: colors.primary }}>
                        {exp.company}
                      </p>

                      {/* Impact metrics */}
                      <div className="mb-4">
                        <div
                          className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-bold mb-3"
                          style={{
                            backgroundColor: colors.accent,
                            color: 'white',
                          }}
                        >
                          <span>📊</span>
                          <span>KEY IMPACTS</span>
                        </div>
                      </div>

                      {/* Achievements */}
                      <div className="space-y-3">
                        {exp.description.map((desc, descIdx) => (
                          <div
                            key={descIdx}
                            className="flex items-start gap-3 p-3 rounded-xl bg-white"
                          >
                            <div
                              className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                              style={{ backgroundColor: colors.accent }}
                            >
                              ✓
                            </div>
                            <p className="leading-relaxed text-sm">{desc}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Empty side for spacing */}
                  <div className="w-1/2" />

                  {/* Timeline Node */}
                  <div
                    className="absolute left-1/2 -translate-x-1/2 top-0 w-16 h-16 rounded-full flex items-center justify-center font-black text-2xl shadow-lg z-10"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}, ${colors.accent})`,
                    }}
                  >
                    {experience.length - idx}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Education & Skills */}
      <div className="grid grid-cols-2 gap-10">
        {education.length > 0 && (
          <section>
            <div className="flex items-center gap-4 mb-6">
              <div
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transform -rotate-3"
                style={{ backgroundColor: colors.secondary, color: 'white' }}
              >
                🎓
              </div>
              <h3 className="text-2xl font-black" style={{ color: colors.primary }}>
                Education
              </h3>
            </div>
            <div className="space-y-4">
              {education.map((edu) => (
                <div
                  key={edu.id}
                  className="p-5 rounded-2xl border-l-4"
                  style={{
                    borderColor: colors.secondary,
                    backgroundColor: `${colors.secondary}10`,
                  }}
                >
                  <h4 className="font-bold text-lg">{edu.degree}</h4>
                  <p className="font-semibold" style={{ color: colors.primary }}>
                    {edu.institution}
                  </p>
                  <p className="text-sm" style={{ color: colors.secondary }}>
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
                className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl transform rotate-3"
                style={{ backgroundColor: colors.accent, color: 'white' }}
              >
                ⚡
              </div>
              <h3 className="text-2xl font-black" style={{ color: colors.primary }}>
                Skills
              </h3>
            </div>
            <div className="space-y-4">
              {skills.map((skillGroup, idx) => (
                <div key={idx}>
                  <h4 className="font-bold mb-3">{skillGroup.category}</h4>
                  <div className="flex flex-wrap gap-2">
                    {skillGroup.items.map((skill, skillIdx) => (
                      <span
                        key={skillIdx}
                        className="px-4 py-2 rounded-xl font-medium text-sm"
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
