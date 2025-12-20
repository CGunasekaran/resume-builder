import { StyleConfig } from "@/lib/types/resume";

/**
 * Text readability utility for resume templates
 * Ensures consistent, readable text sizes and spacing across all templates
 */

export interface ReadableTextProps {
  colors: StyleConfig["colors"];
  fontSize: StyleConfig["fontSize"];
  type?: "body" | "heading" | "subheading" | "small" | "large";
  variant?: "primary" | "secondary" | "accent" | "text";
}

export const getReadableTextStyles = ({
  colors,
  fontSize,
  type = "body",
  variant = "text",
}: ReadableTextProps) => {
  const minSizes = {
    body: 14,
    heading: 18,
    subheading: 16,
    small: 12,
    large: 20,
  };

  const lineHeights = {
    body: 1.6,
    heading: 1.3,
    subheading: 1.4,
    small: 1.5,
    large: 1.2,
  };

  const colorMap = {
    primary: colors.primary,
    secondary: colors.secondary,
    accent: colors.accent || colors.primary,
    text: colors.text,
  };

  // Ensure minimum readable font size
  const baseFontSize =
    type === "body"
      ? fontSize.body
      : type === "heading"
      ? fontSize.heading
      : type === "subheading"
      ? fontSize.subheading
      : fontSize.body;

  const finalFontSize = Math.max(baseFontSize, minSizes[type]);

  return {
    fontSize: `${finalFontSize}px`,
    lineHeight: lineHeights[type],
    color: colorMap[variant],
  };
};

/**
 * Generates style props for better contrast and readability
 */
export const getContrastStyle = (
  backgroundColor: string,
  textColor: string
) => {
  // Calculate contrast ratio and adjust if needed
  // This is a simplified version - in production you might want to use a proper contrast calculation library
  return {
    color: textColor,
    backgroundColor: backgroundColor,
    padding: "4px 8px",
    borderRadius: "4px",
  };
};

/**
 * Standard spacing for resume elements
 */
export const resumeSpacing = {
  section: "24px",
  subsection: "16px",
  element: "12px",
  small: "8px",
  large: "32px",
};

/**
 * PDF-safe font stacks that work across different systems
 */
export const pdfSafeFonts = {
  serif: "'Times New Roman', Times, serif",
  sansSerif: "Arial, 'Helvetica Neue', Helvetica, sans-serif",
  monospace: "'Courier New', Courier, monospace",
  modern:
    "'Segoe UI', 'Roboto', 'Oxygen', 'Ubuntu', 'Cantarell', 'Open Sans', 'Helvetica Neue', sans-serif",
};

/**
 * Accessibility-compliant color contrast ratios
 */
export const ensureContrast = (foreground: string, background: string) => {
  // This would ideally calculate actual contrast ratios
  // For now, we return safe defaults
  if (background === "#ffffff" || background === "white") {
    return foreground === "#ffffff" ? "#000000" : foreground;
  }
  if (background === "#000000" || background === "black") {
    return foreground === "#000000" ? "#ffffff" : foreground;
  }
  return foreground;
};
