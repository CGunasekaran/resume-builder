import {
  Document,
  Packer,
  Paragraph,
  TextRun,
  HeadingLevel,
  AlignmentType,
  Table,
  TableRow,
  TableCell,
  WidthType,
  BorderStyle,
} from "docx";
import { saveAs } from "file-saver";
import { ResumeData } from "@/lib/types/resume";

export interface DocxOptions {
  filename?: string;
  includeFormatting?: boolean;
}

export async function generateDocxFromResumeData(
  resumeData: ResumeData,
  options: DocxOptions = {}
): Promise<void> {
  const { filename = "resume.docx", includeFormatting = true } = options;

  try {
    // Create document sections
    const children: Paragraph[] = [];

    // Header with name and title
    children.push(
      new Paragraph({
        children: [
          new TextRun({
            text: resumeData.personalInfo.name || "",
            bold: true,
            size: 32,
          }),
        ],
        heading: HeadingLevel.TITLE,
        alignment: AlignmentType.CENTER,
      }),
      new Paragraph({
        children: [
          new TextRun({
            text: resumeData.personalInfo.title || "",
            size: 24,
          }),
        ],
        alignment: AlignmentType.CENTER,
        spacing: { after: 200 },
      })
    );

    // Contact Information
    const contactInfo = [
      resumeData.personalInfo.email,
      resumeData.personalInfo.phone,
      resumeData.personalInfo.location,
      resumeData.personalInfo.linkedin,
      resumeData.personalInfo.website,
    ].filter(Boolean);

    if (contactInfo.length > 0) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: contactInfo.join(" | "),
              size: 20,
            }),
          ],
          alignment: AlignmentType.CENTER,
          spacing: { after: 300 },
        })
      );
    }

    // Summary
    if (resumeData.personalInfo.summary) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: "SUMMARY",
              bold: true,
              size: 24,
            }),
          ],
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 200, after: 100 },
        }),
        new Paragraph({
          children: [
            new TextRun({
              text: resumeData.personalInfo.summary,
              size: 22,
            }),
          ],
          spacing: { after: 300 },
        })
      );
    }

    // Experience
    if (resumeData.experience && resumeData.experience.length > 0) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: "EXPERIENCE",
              bold: true,
              size: 24,
            }),
          ],
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 200, after: 100 },
        })
      );

      resumeData.experience.forEach((exp) => {
        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text: exp.position || "",
                bold: true,
                size: 22,
              }),
              new TextRun({
                text: ` at ${exp.company || ""}`,
                size: 22,
              }),
            ],
            spacing: { after: 50 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `${exp.startDate || ""} - ${exp.endDate || "Present"}`,
                italics: true,
                size: 20,
              }),
            ],
            spacing: { after: 100 },
          })
        );

        if (exp.description && exp.description.length > 0) {
          exp.description.forEach((desc) => {
            children.push(
              new Paragraph({
                children: [
                  new TextRun({
                    text: `• ${desc}`,
                    size: 20,
                  }),
                ],
                spacing: { after: 50 },
                indent: { left: 360 },
              })
            );
          });
        }

        children.push(
          new Paragraph({
            children: [new TextRun({ text: "", size: 20 })],
            spacing: { after: 200 },
          })
        );
      });
    }

    // Education
    if (resumeData.education && resumeData.education.length > 0) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: "EDUCATION",
              bold: true,
              size: 24,
            }),
          ],
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 200, after: 100 },
        })
      );

      resumeData.education.forEach((edu) => {
        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `${edu.degree || ""} in ${edu.field || ""}`,
                bold: true,
                size: 22,
              }),
            ],
            spacing: { after: 50 },
          }),
          new Paragraph({
            children: [
              new TextRun({
                text: `${edu.institution || ""} | ${edu.graduationDate || ""}`,
                size: 20,
              }),
            ],
            spacing: { after: 200 },
          })
        );
      });
    }

    // Skills
    if (resumeData.skills && resumeData.skills.length > 0) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: "SKILLS",
              bold: true,
              size: 24,
            }),
          ],
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 200, after: 100 },
        })
      );

      const skillsByCategory = resumeData.skills.reduce((acc, skill) => {
        const category = skill.category || "General";
        if (!acc[category]) {
          acc[category] = [];
        }
        acc[category].push(...skill.items);
        return acc;
      }, {} as Record<string, string[]>);

      Object.entries(skillsByCategory).forEach(([category, skills]) => {
        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text: `${category}: `,
                bold: true,
                size: 20,
              }),
              new TextRun({
                text: skills.join(", "),
                size: 20,
              }),
            ],
            spacing: { after: 100 },
          })
        );
      });
    }

    // Projects
    if (resumeData.projects && resumeData.projects.length > 0) {
      children.push(
        new Paragraph({
          children: [
            new TextRun({
              text: "PROJECTS",
              bold: true,
              size: 24,
            }),
          ],
          heading: HeadingLevel.HEADING_1,
          spacing: { before: 200, after: 100 },
        })
      );

      resumeData.projects.forEach((project) => {
        children.push(
          new Paragraph({
            children: [
              new TextRun({
                text: project.name || "",
                bold: true,
                size: 22,
              }),
            ],
            spacing: { after: 50 },
          })
        );

        if (project.description) {
          children.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: project.description,
                  size: 20,
                }),
              ],
              spacing: { after: 100 },
            })
          );
        }

        if (project.technologies && project.technologies.length > 0) {
          children.push(
            new Paragraph({
              children: [
                new TextRun({
                  text: "Technologies: ",
                  bold: true,
                  size: 20,
                }),
                new TextRun({
                  text: project.technologies.join(", "),
                  size: 20,
                }),
              ],
              spacing: { after: 200 },
            })
          );
        }
      });
    }

    // Create the document
    const doc = new Document({
      sections: [
        {
          properties: {},
          children: children,
        },
      ],
    });

    // Generate and save the document
    const blob = await Packer.toBlob(doc);
    saveAs(blob, filename);
  } catch (error) {
    console.error("Error generating DOCX:", error);
    throw new Error("Failed to generate DOCX document");
  }
}
