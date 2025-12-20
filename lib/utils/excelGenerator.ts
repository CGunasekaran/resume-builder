import * as XLSX from "xlsx";
import { ResumeData } from "@/lib/types/resume";

export interface ExcelOptions {
  filename?: string;
  includeFormatting?: boolean;
}

export async function generateExcelFromResumeData(
  resumeData: ResumeData,
  options: ExcelOptions = {}
): Promise<void> {
  const { filename = "resume.xlsx", includeFormatting = true } = options;

  try {
    // Create a new workbook
    const workbook = XLSX.utils.book_new();

    // Create Personal Information sheet
    const personalInfoData = [
      ["Personal Information", ""],
      ["Name", resumeData.personalInfo.name || ""],
      ["Title", resumeData.personalInfo.title || ""],
      ["Email", resumeData.personalInfo.email || ""],
      ["Phone", resumeData.personalInfo.phone || ""],
      ["Location", resumeData.personalInfo.location || ""],
      ["LinkedIn", resumeData.personalInfo.linkedin || ""],
      ["Website", resumeData.personalInfo.website || ""],
      ["Summary", resumeData.personalInfo.summary || ""],
    ];

    const personalInfoWS = XLSX.utils.aoa_to_sheet(personalInfoData);

    // Create Experience sheet
    const experienceData = [
      ["Work Experience", "", "", "", ""],
      [
        "Company",
        "Position",
        "Location",
        "Start Date",
        "End Date",
        "Description",
      ],
    ];

    resumeData.experience.forEach((exp) => {
      experienceData.push([
        exp.company || "",
        exp.position || "",
        exp.location || "",
        exp.startDate || "",
        exp.current ? "Present" : exp.endDate || "",
        exp.description.join(" • ") || "",
      ]);
    });

    const experienceWS = XLSX.utils.aoa_to_sheet(experienceData);

    // Create Education sheet
    const educationData = [
      ["Education", "", "", "", ""],
      ["Institution", "Degree", "Field", "Location", "Graduation Date", "GPA"],
    ];

    resumeData.education.forEach((edu) => {
      educationData.push([
        edu.institution || "",
        edu.degree || "",
        edu.field || "",
        edu.location || "",
        edu.graduationDate || "",
        edu.gpa || "",
      ]);
    });

    const educationWS = XLSX.utils.aoa_to_sheet(educationData);

    // Create Skills sheet
    const skillsData = [
      ["Skills", ""],
      ["Category", "Skills"],
    ];

    resumeData.skills.forEach((skillGroup) => {
      skillsData.push([
        skillGroup.category || "",
        skillGroup.items.join(", ") || "",
      ]);
    });

    const skillsWS = XLSX.utils.aoa_to_sheet(skillsData);

    // Create Certifications sheet
    const certificationsData = [
      ["Certifications", "", "", ""],
      ["Name", "Issuer", "Date", "Expiry Date", "Credential ID"],
    ];

    resumeData.certifications.forEach((cert) => {
      certificationsData.push([
        cert.name || "",
        cert.issuer || "",
        cert.date || "",
        cert.expiryDate || "",
        cert.credentialId || "",
      ]);
    });

    const certificationsWS = XLSX.utils.aoa_to_sheet(certificationsData);

    // Create Projects sheet (if available)
    const projectsData = [
      ["Projects", "", "", ""],
      ["Name", "Description", "Technologies", "URL", "Start Date", "End Date"],
    ];

    if (resumeData.projects && resumeData.projects.length > 0) {
      resumeData.projects.forEach((project) => {
        projectsData.push([
          project.name || "",
          project.description || "",
          project.technologies?.join(", ") || "",
          project.url || "",
          project.startDate || "",
          project.endDate || "",
        ]);
      });
    }

    const projectsWS = XLSX.utils.aoa_to_sheet(projectsData);

    // Create Awards sheet (if available)
    const awardsData = [
      ["Awards & Honors", "", ""],
      ["Title", "Issuer", "Date"],
    ];

    if (resumeData.awards && resumeData.awards.length > 0) {
      resumeData.awards.forEach((award) => {
        awardsData.push([
          award.title || "",
          award.issuer || "",
          award.date || "",
        ]);
      });
    }

    const awardsWS = XLSX.utils.aoa_to_sheet(awardsData);

    // Add worksheets to workbook
    XLSX.utils.book_append_sheet(workbook, personalInfoWS, "Personal Info");
    XLSX.utils.book_append_sheet(workbook, experienceWS, "Experience");
    XLSX.utils.book_append_sheet(workbook, educationWS, "Education");
    XLSX.utils.book_append_sheet(workbook, skillsWS, "Skills");
    XLSX.utils.book_append_sheet(workbook, certificationsWS, "Certifications");

    if (resumeData.projects && resumeData.projects.length > 0) {
      XLSX.utils.book_append_sheet(workbook, projectsWS, "Projects");
    }

    if (resumeData.awards && resumeData.awards.length > 0) {
      XLSX.utils.book_append_sheet(workbook, awardsWS, "Awards");
    }

    // Apply basic formatting if requested
    if (includeFormatting) {
      // Set column widths for better readability
      const sheets = [
        { sheet: personalInfoWS, cols: [{ wch: 20 }, { wch: 50 }] },
        {
          sheet: experienceWS,
          cols: [
            { wch: 25 },
            { wch: 25 },
            { wch: 20 },
            { wch: 12 },
            { wch: 12 },
            { wch: 60 },
          ],
        },
        {
          sheet: educationWS,
          cols: [
            { wch: 30 },
            { wch: 25 },
            { wch: 25 },
            { wch: 20 },
            { wch: 15 },
            { wch: 10 },
          ],
        },
        { sheet: skillsWS, cols: [{ wch: 25 }, { wch: 60 }] },
        {
          sheet: certificationsWS,
          cols: [
            { wch: 35 },
            { wch: 25 },
            { wch: 12 },
            { wch: 12 },
            { wch: 20 },
          ],
        },
      ];

      sheets.forEach(({ sheet, cols }) => {
        sheet["!cols"] = cols;
      });
    }

    // Generate Excel file and trigger download
    XLSX.writeFile(workbook, filename);
  } catch (error) {
    console.error("Excel generation error:", error);
    throw new Error("Failed to generate Excel file");
  }
}
