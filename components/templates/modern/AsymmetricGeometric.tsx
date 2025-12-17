import { ResumeData, StyleConfig } from '@/lib/types/resume';
import { ContrastText, IconBadge } from '@/components/ui/ContrastText';

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function AsymmetricGeometric({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-white shadow-lg overflow-hidden"
      style={{ fontFamily: fontFamily }}
    >
      {/* Diagonal Split Background */}
      <div
        className="absolute inset-0"
        style={{
          background: `linear-gradient(165deg, ${colors.primary} 0%, ${colors.primary} 35%, white 35%, white 100%)`,
        }}
      />

      {/* Floating Geometric Shapes */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {/* Circle */}
        <div
          className="absolute top-20 right-10 w-24 h-24 rounded-full opacity-10"
          style={{ backgroundColor: colors.accent }}
        />
        {/* Square rotated */}
        <div
          className="absolute bottom-32 left-20 w-16 h-16 transform rotate-45 opacity-10"
          style={{ backgroundColor: colors.accent }}
        />
        {/* Triangle */}
        <div
          className="absolute top-64 left-1/3 opacity-10"
          style={{
            width: 0,
            height: 0,
            borderLeft: '40px solid transparent',
            borderRight: '40px solid transparent',
            borderBottom: `60px solid ${colors.accent}`,
          }}
        />
      </div>

      <div className="relative z-10 p-12">
        {/* Header in diagonal area */}
        <header className="mb-16">
          <div className="flex items-center gap-6">
            {/* Geometric avatar container */}
            <div className="relative">
              <div
                className="w-28 h-28 flex items-center justify-center text-3xl font-black"
                style={{
                  backgroundColor: colors.accent,
                  clipPath: 'polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%)',
                }}
              >
                {personalInfo.name.charAt(0)}
              </div>
              {/* Orbiting small circle */}
              <div
                className="absolute -top-2 -right-2 w-6 h-6 rounded-full"
                style={{ backgroundColor: 'white' }}
              />
            </div>

            <div>
              <h1 className="text-5xl font-black mb-2">{personalInfo.name}</h1>
              <h2 className="text-xl font-light">{personalInfo.title}</h2>
            </div>
          </div>

          {/* Contact bar with geometric separators */}
          <div className="flex gap-4 mt-6 text-sm">
            {personalInfo.email && (
              <>
                <span>{personalInfo.email}</span>
                <div
                  className="w-1 h-1 rounded-full self-center"
                  style={{ backgroundColor: colors.accent }}
                />
              </>
            )}
            {personalInfo.phone && (
              <>
                <span>{personalInfo.phone}</span>
                <div
                  className="w-1 h-1 rounded-full self-center"
                  style={{ backgroundColor: colors.accent }}
                />
              </>
            )}
            {personalInfo.location && <span>{personalInfo.location}</span>}
          </div>
        </header>

        {/* Content Grid */}
        <div className="grid grid-cols-3 gap-10">
          {/* Main Content - 2 columns */}
          <div className="col-span-2 space-y-8">
            {/* Summary with geometric frame */}
            {personalInfo.summary && (
              <section>
                <div className="flex items-center gap-4 mb-4">
                  <div
                    className="w-12 h-12 flex items-center justify-center font-black text-xl"
                    style={{
                      backgroundColor: colors.primary,
                      clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    }}
                  >
                    1
                  </div>
                  <h3
                    className="text-2xl font-black uppercase"
                    style={{ color: colors.primary }}
                  >
                    About
                  </h3>
                </div>
                <p className="leading-relaxed pl-16">{personalInfo.summary}</p>
              </section>
            )}

            {/* Experience */}
            {experience.length > 0 && (
              <section>
                <div className="flex items-center gap-4 mb-6">
                  <div
                    className="w-12 h-12 flex items-center justify-center font-black text-xl"
                    style={{
                      backgroundColor: colors.primary,
                      clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
                    }}
                  >
                    2
                  </div>
                  <h3
                    className="text-2xl font-black uppercase"
                    style={{ color: colors.primary }}
                  >
                    Experience
                  </h3>
                </div>

                <div className="space-y-6 pl-16">
                  {experience.map((exp) => (
                    <div key={exp.id} className="relative">
                      {/* Geometric bullet point */}
                      <div
                        className="absolute -left-8 top-2 w-4 h-4 transform rotate-45"
                        style={{ backgroundColor: colors.accent }}
                      />

                      <h4 className="font-bold text-lg">{exp.position}</h4>
                      <p className="font-semibold" style={{ color: colors.primary }}>
                        {exp.company}
                      </p>
                      <p className="text-sm mb-2" style={{ color: colors.secondary }}>
                        {exp.startDate} - {exp.current ? 'Present' : exp.endDate}
                      </p>
                      <ul className="space-y-1 text-sm">
                        {exp.description.map((desc, idx) => (
                          <li key={idx} className="flex items-start gap-2">
                            <span style={{ color: colors.accent }}>▸</span>
                            <span>{desc}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>

          {/* Sidebar - 1 column */}
          <div className="space-y-8">
            {/* Skills with circular progress */}
            {skills.length > 0 && (
              <section>
                <h3
                  className="text-xl font-black mb-4 uppercase"
                  style={{ color: colors.primary }}
                >
                  Skills
                </h3>
                <div className="space-y-4">
                  {skills.map((skillGroup) => (
                    <div key={skillGroup.category}>
                      <h4 className="font-bold text-sm mb-2">{skillGroup.category}</h4>
                      <div className="space-y-2">
                        {skillGroup.items.map((skill, idx) => (
                          <div key={idx} className="flex items-center gap-2">
                            <div
                              className="w-2 h-2 rounded-full flex-shrink-0"
                              style={{ backgroundColor: colors.accent }}
                            />
                            <span className="text-sm">{skill}</span>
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
                  className="text-xl font-black mb-4 uppercase"
                  style={{ color: colors.primary }}
                >
                  Education
                </h3>
                <div className="space-y-4">
                  {education.map((edu) => (
                    <div
                      key={edu.id}
                      className="p-3 rounded-lg border-l-4"
                      style={{
                        borderColor: colors.accent,
                        backgroundColor: `${colors.primary}05`,
                      }}
                    >
                      <h4 className="font-bold text-sm">{edu.degree}</h4>
                      <p className="text-sm" style={{ color: colors.secondary }}>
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
          </div>
        </div>
      </div>
    </div>
  );
}
