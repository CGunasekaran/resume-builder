import { ResumeData } from "../types/resume";

export function parseResumeWithFallback(text: string): ResumeData {
  const lines = text.split("\n").filter((line) => line.trim() !== "");

  // Initialize structured data
  const data: ResumeData = {
    personalInfo: {
      name: "",
      title: "",
      email: "",
      phone: "",
      location: "",
      summary: "",
    },
    experience: [],
    education: [],
    skills: [],
    certifications: [],
    projects: [],
    awards: [],
    hobbies: [],
  };

  // Extract personal information
  extractPersonalInfo(lines, data);
  extractSections(lines, data);

  return data;
}

function extractPersonalInfo(lines: string[], data: ResumeData) {
  const emailRegex = /\b[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Z|a-z]{2,}\b/;
  const phoneRegex =
    /(\+?1?[-.\s]?)?\(?([0-9]{3})\)?[-.\s]?([0-9]{3})[-.\s]?([0-9]{4})/;
  const linkedinRegex = /linkedin\.com\/in\/[A-Za-z0-9-]+/;
  const websiteRegex = /https?:\/\/[^\s]+/;

  // Find name (usually the first line or a line in all caps)
  for (let i = 0; i < Math.min(10, lines.length); i++) {
    const line = lines[i].trim();
    if (line.length > 0 && !emailRegex.test(line) && !phoneRegex.test(line)) {
      // Check if it looks like a name (not containing numbers, common resume keywords)
      const nameKeywords = [
        "resume",
        "cv",
        "curriculum",
        "vitae",
        "experience",
        "education",
        "skills",
      ];
      const hasKeywords = nameKeywords.some((keyword) =>
        line.toLowerCase().includes(keyword.toLowerCase())
      );

      if (!hasKeywords && line.length < 50) {
        data.personalInfo.name = line;
        break;
      }
    }
  }

  // Extract contact information from the entire text
  const fullText = lines.join(" ");

  const emailMatch = fullText.match(emailRegex);
  if (emailMatch) {
    data.personalInfo.email = emailMatch[0];
  }

  const phoneMatch = fullText.match(phoneRegex);
  if (phoneMatch) {
    data.personalInfo.phone = phoneMatch[0];
  }

  const linkedinMatch = fullText.match(linkedinRegex);
  if (linkedinMatch) {
    data.personalInfo.linkedin = `https://${linkedinMatch[0]}`;
  }

  // Extract title (look for common job titles near the name)
  const titleKeywords = [
    "engineer",
    "developer",
    "designer",
    "manager",
    "analyst",
    "specialist",
    "director",
    "senior",
    "junior",
    "lead",
    "principal",
    "architect",
    "consultant",
    "coordinator",
    "administrator",
    "supervisor",
  ];

  for (let i = 0; i < Math.min(10, lines.length); i++) {
    const line = lines[i].trim().toLowerCase();
    if (titleKeywords.some((keyword) => line.includes(keyword))) {
      data.personalInfo.title = lines[i].trim();
      break;
    }
  }
}

function extractSections(lines: string[], data: ResumeData) {
  let currentSection = "";
  let sectionContent: string[] = [];

  const sectionHeaders = {
    experience: [
      "experience",
      "work history",
      "employment",
      "professional experience",
      "career",
    ],
    education: [
      "education",
      "academic",
      "qualifications",
      "university",
      "college",
    ],
    skills: [
      "skills",
      "technical skills",
      "competencies",
      "technologies",
      "programming",
    ],
    awards: [
      "awards",
      "achievements",
      "honors",
      "recognition",
      "accomplishments",
    ],
    hobbies: ["hobbies", "interests", "activities", "personal"],
    certifications: [
      "certifications",
      "certificates",
      "licenses",
      "credentials",
    ],
  };

  for (const line of lines) {
    const lineLower = line.trim().toLowerCase();

    // Check if this line is a section header
    let newSection = "";
    for (const [section, keywords] of Object.entries(sectionHeaders)) {
      if (keywords.some((keyword) => lineLower.includes(keyword))) {
        newSection = section;
        break;
      }
    }

    if (newSection) {
      // Process previous section
      if (currentSection && sectionContent.length > 0) {
        processSection(currentSection, sectionContent, data);
      }

      currentSection = newSection;
      sectionContent = [];
    } else if (currentSection && line.trim()) {
      sectionContent.push(line.trim());
    }
  }

  // Process the last section
  if (currentSection && sectionContent.length > 0) {
    processSection(currentSection, sectionContent, data);
  }
}

function processSection(section: string, content: string[], data: ResumeData) {
  switch (section) {
    case "experience":
      processExperience(content, data);
      break;
    case "education":
      processEducation(content, data);
      break;
    case "skills":
      processSkills(content, data);
      break;
    case "awards":
      processAwards(content, data);
      break;
    case "hobbies":
      processHobbies(content, data);
      break;
    case "certifications":
      processCertifications(content, data);
      break;
  }
}

function processExperience(content: string[], data: ResumeData) {
  // Simple experience parsing - look for patterns like:
  // Company Name
  // Position | Date Range
  // Description...

  for (let i = 0; i < content.length; i++) {
    const line = content[i];

    // Look for date patterns to identify job entries
    const datePattern = /\b(20\d{2}|19\d{2})\b|\bpresent\b|\bcurrent\b/i;
    if (datePattern.test(line)) {
      const experience: ResumeData["experience"][0] = {
        id: `exp_${data.experience.length + 1}`,
        company: i > 0 ? content[i - 1] : "Unknown Company",
        position: line.split("|")[0] || "Unknown Position",
        location: "",
        startDate: "",
        endDate: "",
        current: /present|current/i.test(line),
        description: [],
      };

      // Collect description lines
      for (let j = i + 1; j < content.length && j < i + 5; j++) {
        if (content[j] && !datePattern.test(content[j])) {
          experience.description.push(content[j]);
        } else {
          break;
        }
      }

      data.experience.push(experience);
    }
  }
}

function processEducation(content: string[], data: ResumeData) {
  for (const line of content) {
    if (line.length > 10) {
      // Avoid processing very short lines
      const education: ResumeData["education"][0] = {
        id: `edu_${data.education.length + 1}`,
        institution: line,
        degree: "",
        field: "",
        location: "",
        startDate: "",
        graduationDate: "",
        gpa: "",
      };

      data.education.push(education);
    }
  }
}

function processSkills(content: string[], data: ResumeData) {
  const allSkills = content
    .join(" ")
    .split(/[,\n•·-]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  const skillObject: ResumeData["skills"][0] = {
    category: "Technical Skills",
    items: allSkills,
  };

  data.skills.push(skillObject);
}

function processAwards(content: string[], data: ResumeData) {
  // Initialize awards array if it doesn't exist
  if (!data.awards) {
    data.awards = [];
  }

  for (const line of content) {
    if (line.length > 5) {
      const award: { title: string; issuer: string; date: string } = {
        title: line,
        issuer: "",
        date: "",
      };

      data.awards.push(award);
    }
  }
}

function processHobbies(content: string[], data: ResumeData) {
  const hobbies: string[] = content
    .join(" ")
    .split(/[,\n•·-]/)
    .map((s) => s.trim())
    .filter((s) => s.length > 0);

  // Assign the processed hobbies (this will initialize the optional field)
  data.hobbies = hobbies;
}

function processCertifications(content: string[], data: ResumeData) {
  for (const line of content) {
    if (line.length > 5) {
      const certification: ResumeData["certifications"][0] = {
        id: `cert_${data.certifications.length + 1}`,
        name: line,
        issuer: "",
        date: "",
        expiryDate: "",
        credentialId: "",
      };

      data.certifications.push(certification);
    }
  }
}
