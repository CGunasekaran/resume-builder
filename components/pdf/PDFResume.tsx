import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
  Font,
} from "@react-pdf/renderer";
import { ResumeData, StyleConfig } from "@/lib/types/resume";

// Register custom fonts with fallbacks for better PDF rendering
Font.register({
  family: "Inter",
  fonts: [
    {
      src: "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuLyfAZ9hiA.woff2",
      fontWeight: "normal",
    },
    {
      src: "https://fonts.gstatic.com/s/inter/v13/UcCO3FwrK3iLTeHuS_fvQtMwCp50KnMw2boKoduKmMEVuGKYAZ9hiA.woff2",
      fontWeight: "bold",
    },
  ],
});

// Fallback font registration
Font.register({
  family: "Roboto",
  fonts: [
    {
      src: "https://fonts.gstatic.com/s/roboto/v30/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2",
      fontWeight: "normal",
    },
    {
      src: "https://fonts.gstatic.com/s/roboto/v30/KFOlCnqEu92Fr1MmWUlfBBc4AMP6lQ.woff2",
      fontWeight: "bold",
    },
  ],
});

interface Props {
  data: ResumeData;
  style: StyleConfig;
  templateId: string;
}

// Create styles
const createStyles = (styleConfig: StyleConfig) =>
  StyleSheet.create({
    page: {
      backgroundColor: styleConfig.colors.background || "#ffffff",
      padding: 40,
      fontFamily: "Inter, Roboto, Helvetica, Arial",
      lineHeight: 1.6,
    },
    header: {
      marginBottom: 24,
      borderBottomWidth: 2,
      borderBottomColor: styleConfig.colors.primary,
      paddingBottom: 16,
    },
    name: {
      fontSize: Math.max(styleConfig.fontSize.name, 24),
      fontWeight: "bold",
      color: styleConfig.colors.primary,
      marginBottom: 10,
      lineHeight: 1.2,
    },
    title: {
      fontSize: Math.max(styleConfig.fontSize.heading, 16),
      color: styleConfig.colors.secondary,
      marginBottom: 14,
      lineHeight: 1.3,
    },
    contactRow: {
      flexDirection: "row",
      gap: 18,
      fontSize: 11,
      color: styleConfig.colors.text,
      lineHeight: 1.4,
    },
    section: {
      marginBottom: 24,
    },
    sectionTitle: {
      fontSize: Math.max(styleConfig.fontSize.heading, 14),
      fontWeight: "bold",
      color: styleConfig.colors.primary,
      textTransform: "uppercase",
      marginBottom: 14,
      letterSpacing: 0.5,
      lineHeight: 1.3,
    },
    experienceItem: {
      marginBottom: 18,
    },
    jobTitle: {
      fontSize: Math.max(styleConfig.fontSize.subheading, 14),
      fontWeight: "bold",
      marginBottom: 6,
      lineHeight: 1.3,
    },
    company: {
      fontSize: 12,
      color: styleConfig.colors.secondary,
      fontWeight: 600,
      marginBottom: 4,
      lineHeight: 1.4,
    },
    dateRange: {
      fontSize: 11,
      color: styleConfig.colors.secondary,
      marginBottom: 10,
      lineHeight: 1.4,
    },
    bulletPoint: {
      fontSize: Math.max(styleConfig.fontSize.body, 11),
      marginBottom: 6,
      paddingLeft: 15,
      color: styleConfig.colors.text,
      lineHeight: 1.5,
    },
    skillCategory: {
      marginBottom: 10,
    },
    skillCategoryName: {
      fontSize: 12,
      fontWeight: "bold",
      marginBottom: 6,
      lineHeight: 1.3,
    },
    skillsList: {
      fontSize: 11,
      color: styleConfig.colors.secondary,
      lineHeight: 1.4,
    },
    summaryText: {
      fontSize: 12,
      lineHeight: 1.7,
      color: styleConfig.colors.text,
    },
  });

export default function PDFResume({ data, style, templateId }: Props) {
  const styles = createStyles(style);
  const { personalInfo, experience, education, skills } = data;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          <Text style={styles.name}>{personalInfo.name}</Text>
          <Text style={styles.title}>{personalInfo.title}</Text>
          <View style={styles.contactRow}>
            {personalInfo.email && <Text>{personalInfo.email}</Text>}
            {personalInfo.phone && <Text>•</Text>}
            {personalInfo.phone && <Text>{personalInfo.phone}</Text>}
            {personalInfo.location && <Text>•</Text>}
            {personalInfo.location && <Text>{personalInfo.location}</Text>}
          </View>
        </View>

        {/* Summary */}
        {personalInfo.summary && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Summary</Text>
            <Text style={styles.summaryText}>{personalInfo.summary}</Text>
          </View>
        )}

        {/* Experience */}
        {experience.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Professional Experience</Text>
            {experience.map((exp) => (
              <View key={exp.id} style={styles.experienceItem}>
                <Text style={styles.jobTitle}>{exp.position}</Text>
                <Text style={styles.company}>{exp.company}</Text>
                <Text style={styles.dateRange}>
                  {exp.startDate} - {exp.current ? "Present" : exp.endDate}
                </Text>
                {exp.description.map((desc, idx) => (
                  <Text key={`description-${idx}`} style={styles.bulletPoint}>
                    • {desc}
                  </Text>
                ))}
              </View>
            ))}
          </View>
        )}

        {/* Education */}
        {education.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Education</Text>
            {education.map((edu) => (
              <View key={edu.id} style={{ marginBottom: 10 }}>
                <Text style={styles.jobTitle}>
                  {edu.degree} in {edu.field}
                </Text>
                <Text style={styles.company}>{edu.institution}</Text>
                <Text style={styles.dateRange}>{edu.graduationDate}</Text>
              </View>
            ))}
          </View>
        )}

        {/* Skills */}
        {skills.length > 0 && (
          <View style={styles.section}>
            <Text style={styles.sectionTitle}>Skills</Text>
            {skills.map((skillGroup, idx) => (
              <View key={`skills-${idx}`} style={styles.skillCategory}>
                <Text style={styles.skillCategoryName}>
                  {skillGroup.category}:
                </Text>
                <Text style={styles.skillsList}>
                  {skillGroup.items.join(", ")}
                </Text>
              </View>
            ))}
          </View>
        )}
      </Page>
    </Document>
  );
}
