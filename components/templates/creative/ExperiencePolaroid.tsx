import { ResumeData, StyleConfig } from "@/lib/types/resume";
import { ContrastText, IconBadge } from "@/components/ui/ContrastText";

interface Props {
  data: ResumeData;
  style: StyleConfig;
}

export default function ExperiencePolaroid({ data, style }: Props) {
  const { personalInfo, experience, education, skills } = data;
  const { colors, fontSize, fontFamily } = style;

  // Rotation angles for polaroid effect
  const rotations = [2, -1, 3, -2, 1, -3, 2, -1];

  return (
    <div
      className="w-[210mm] min-h-[297mm] bg-gradient-to-br from-gray-100 to-gray-200 p-10 shadow-lg"
      style={{ fontFamily: "'Permanent Marker', cursive", color: "#000000" }}
    >
      {/* Pinboard Header */}
      <header className="relative mb-10">
        <div className="bg-white p-8 shadow-xl transform -rotate-1">
          <div
            className="absolute -top-3 left-1/2 -translate-x-1/2 w-16 h-6 rounded-sm"
            style={{ backgroundColor: "#e0b050", opacity: 0.7 }}
          />
          <h1
            className="text-5xl font-black mb-2 text-center"
            style={{ color: colors.primary, fontFamily: fontFamily }}
          >
            {personalInfo.name}
          </h1>
          <h2
            className="text-xl text-center"
            style={{ color: colors.secondary, fontFamily: fontFamily }}
          >
            {personalInfo.title}
          </h2>
          <div
            className="flex justify-center gap-4 mt-4 text-sm"
            style={{ fontFamily: "Arial, sans-serif" }}
          >
            {personalInfo.email && <span>{personalInfo.email}</span>}
            {personalInfo.phone && <span>•</span>}
            {personalInfo.phone && <span>{personalInfo.phone}</span>}
            {personalInfo.location && <span>•</span>}
            {personalInfo.location && <span>{personalInfo.location}</span>}
          </div>
        </div>
      </header>

      {/* Summary Note */}
      {personalInfo.summary && (
        <section className="mb-10">
          <div
            className="bg-yellow-100 p-6 shadow-lg transform rotate-1 relative"
            style={{
              fontFamily: "'Kalam', cursive",
              boxShadow: "0 4px 6px rgba(0,0,0,0.1)",
            }}
          >
            {/* Tape effect */}
            <div
              className="absolute -top-3 left-10 w-20 h-6 bg-white opacity-50"
              style={{ transform: "rotate(-5deg)" }}
            />
            <div
              className="absolute -top-3 right-10 w-20 h-6 bg-white opacity-50"
              style={{ transform: "rotate(5deg)" }}
            />
            <p
              className="text-lg leading-relaxed"
              style={{ fontFamily: "Arial, sans-serif" }}
            >
              {personalInfo.summary}
            </p>
          </div>
        </section>
      )}

      {/* POLAROID GALLERY - EXPERIENCE */}
      {experience.length > 0 && (
        <section className="mb-10">
          <div className="text-center mb-8">
            <h3
              className="text-4xl font-black inline-block px-6 py-2 bg-white shadow-lg transform -rotate-1"
              style={{ color: colors.primary, fontFamily: fontFamily }}
            >
              MY JOURNEY 📸
            </h3>
          </div>

          <div className="space-y-8">
            {experience.map((exp, idx) => (
              <div key={exp.id} className="relative">
                {/* Polaroid Card */}
                <div
                  className="bg-white p-6 pb-16 shadow-2xl hover:shadow-3xl transition-all duration-300 hover:scale-105 relative"
                  style={{
                    transform: `rotate(${
                      rotations[idx % rotations.length]
                    }deg)`,
                  }}
                >
                  {/* Pin effect */}
                  <div
                    className="absolute -top-4 left-1/2 -translate-x-1/2 w-8 h-8 rounded-full shadow-lg"
                    style={{ backgroundColor: "#c0392b" }}
                  >
                    <div className="absolute inset-2 rounded-full bg-white opacity-30" />
                  </div>

                  {/* Photo area - Gradient background */}
                  <div
                    className="h-64 mb-6 rounded-lg flex items-center justify-center overflow-hidden relative"
                    style={{
                      background: `linear-gradient(135deg, ${colors.primary}40, ${colors.accent}40)`,
                    }}
                  >
                    {/* Large role number */}
                    <div className="text-[15rem] font-black opacity-10 absolute">
                      {idx + 1}
                    </div>

                    {/* Content overlay */}
                    <div className="relative z-10 text-center p-6">
                      {exp.current && (
                        <ContrastText
                          backgroundColor={colors.accent}
                          className="inline-block px-6 py-3 rounded-full font-black mb-4 animate-pulse"
                        >
                          ⚡ CURRENT ROLE
                        </ContrastText>
                      )}
                      <h4
                        className="text-4xl font-black mb-2 leading-tight"
                        style={{
                          color: colors.primary,
                          fontFamily: fontFamily,
                        }}
                      >
                        {exp.position}
                      </h4>
                      <p
                        className="text-2xl font-bold"
                        style={{
                          color: colors.secondary,
                          fontFamily: fontFamily,
                        }}
                      >
                        @ {exp.company}
                      </p>
                    </div>
                  </div>

                  {/* Polaroid caption */}
                  <div className="text-center mb-6">
                    <div
                      className="text-2xl font-bold mb-2"
                      style={{
                        fontFamily: "'Kalam', cursive",
                        color: colors.primary,
                      }}
                    >
                      {exp.startDate} - {exp.current ? "Now" : exp.endDate}
                    </div>
                    {exp.location && (
                      <div
                        style={{
                          fontFamily: "'Kalam', cursive",
                          color: colors.secondary,
                        }}
                      >
                        📍 {exp.location}
                      </div>
                    )}
                  </div>

                  {/* Flip to see details */}
                  <ContrastText
                    backgroundColor={colors.primary}
                    className="absolute bottom-4 right-4 px-4 py-2 text-xs font-bold rounded-full"
                  >
                    Details Below ↓
                  </ContrastText>
                </div>

                {/* Details Card (attached to polaroid) */}
                <div
                  className="bg-white p-8 shadow-xl -mt-4 relative z-10"
                  style={{
                    transform: `rotate(${
                      rotations[idx % rotations.length] * -0.5
                    }deg)`,
                  }}
                >
                  <h5
                    className="text-2xl font-black mb-4 flex items-center gap-3"
                    style={{ color: colors.primary, fontFamily: fontFamily }}
                  >
                    <span className="text-3xl">📝</span>
                    What I Did Here:
                  </h5>

                  <div className="space-y-4">
                    {exp.description.map((desc, descIdx) => (
                      <div
                        key={`${exp.id}-desc-${descIdx}`}
                        className="flex items-start gap-4 p-4 rounded-lg hover:shadow-md transition-shadow"
                        style={{ backgroundColor: `${colors.primary}05` }}
                      >
                        {/* Polaroid-style number */}
                        <ContrastText
                          backgroundColor={colors.accent}
                          className="w-12 h-12 flex-shrink-0 flex items-center justify-center font-black text-xl shadow-md transform -rotate-3"
                        >
                          {descIdx + 1}
                        </ContrastText>
                        <p
                          className="leading-relaxed pt-2"
                          style={{ fontFamily: "Arial, sans-serif" }}
                        >
                          {desc}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Handwritten note style */}
                  <div
                    className="mt-6 p-4 bg-yellow-50 border-l-4"
                    style={{ borderColor: colors.accent }}
                  >
                    <p
                      style={{
                        fontFamily: "'Kalam', cursive",
                        color: colors.secondary,
                      }}
                    >
                      ✍️ Skills I used:{" "}
                      {skills
                        .flatMap((s) => s.items)
                        .slice(0, 5)
                        .join(", ")}
                    </p>
                  </div>
                </div>

                {/* String connecting polaroids */}
                {idx < experience.length - 1 && (
                  <div className="flex justify-center my-6">
                    <div
                      className="w-1 h-8 bg-gray-400"
                      style={{ boxShadow: "2px 0 4px rgba(0,0,0,0.2)" }}
                    />
                  </div>
                )}
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Bottom Section - Sticky Notes */}
      <div className="grid grid-cols-2 gap-6">
        {education.length > 0 && (
          <section>
            <div className="bg-pink-100 p-6 shadow-lg transform -rotate-1">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-white opacity-50" />
              <h3
                className="text-2xl font-black mb-4"
                style={{ color: colors.primary, fontFamily: fontFamily }}
              >
                🎓 Education
              </h3>
              <div
                className="space-y-3"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                {education.map((edu) => (
                  <div key={edu.id} className="bg-white p-3 rounded shadow-sm">
                    <h4 className="font-bold">{edu.degree}</h4>
                    <p className="text-sm" style={{ color: colors.primary }}>
                      {edu.institution}
                    </p>
                    <p className="text-sm" style={{ color: colors.secondary }}>
                      {edu.graduationDate}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {skills.length > 0 && (
          <section>
            <div className="bg-blue-100 p-6 shadow-lg transform rotate-1">
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-16 h-4 bg-white opacity-50" />
              <h3
                className="text-2xl font-black mb-4"
                style={{ color: colors.primary, fontFamily: fontFamily }}
              >
                ⚡ My Superpowers
              </h3>
              <div
                className="flex flex-wrap gap-2"
                style={{ fontFamily: "Arial, sans-serif" }}
              >
                {skills
                  .flatMap((s) => s.items)
                  .map((skill, idx) => (
                    <span
                      key={`experience-${idx}`}
                      className="px-3 py-1 bg-white rounded-full shadow-sm text-sm font-medium"
                      style={{ color: colors.primary }}
                    >
                      {skill}
                    </span>
                  ))}
              </div>
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
