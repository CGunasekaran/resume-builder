import { getComplementaryColors, isAccessibleColor } from "@/lib/utils/colorUtils";

export interface EnhancedStyleConfig {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}

/**
 * Generate an enhanced color palette with accessibility-compliant colors
 */
export function createAccessibleColorPalette(baseColors: {
  primary: string;
  secondary: string;
  accent: string;
  background: string;
  text: string;
}) {
  const primaryColors = getComplementaryColors(baseColors.primary);
  const secondaryColors = getComplementaryColors(baseColors.secondary);
  const accentColors = getComplementaryColors(baseColors.accent);
  
  return {
    // Original colors
    original: baseColors,
    
    // Primary color variations
    primary: {
      base: baseColors.primary,
      text: primaryColors.text,
      textSecondary: primaryColors.textSecondary,
      background: primaryColors.background,
      backgroundLight: primaryColors.backgroundLight,
      backgroundDark: primaryColors.backgroundDark,
    },
    
    // Secondary color variations
    secondary: {
      base: baseColors.secondary,
      text: secondaryColors.text,
      textSecondary: secondaryColors.textSecondary,
      background: secondaryColors.background,
      backgroundLight: secondaryColors.backgroundLight,
      backgroundDark: secondaryColors.backgroundDark,
    },
    
    // Accent color variations
    accent: {
      base: baseColors.accent,
      text: accentColors.text,
      textSecondary: accentColors.textSecondary,
      background: accentColors.background,
      backgroundLight: accentColors.backgroundLight,
      backgroundDark: accentColors.backgroundDark,
    },
    
    // Safe fallback colors
    safe: {
      lightText: "#f5f5f5",
      darkText: "#1a1a1a",
      lightBackground: "#ffffff",
      darkBackground: "#000000",
    }
  };
}

/**
 * Get text style that ensures readability on any background
 */
export function getReadableTextStyle(backgroundColor: string, isBold: boolean = false) {
  const colors = getComplementaryColors(backgroundColor);
  
  return {
    color: colors.text,
    fontWeight: isBold ? "bold" : "normal",
    textShadow: isAccessibleColor(colors.text, backgroundColor) 
      ? "none" 
      : colors.text === "#ffffff" 
        ? "0 1px 2px rgba(0,0,0,0.8)" 
        : "0 1px 2px rgba(255,255,255,0.8)",
  };
}

/**
 * Standard template sections with proper contrast
 */
export const TemplateStyles = {
  header: (backgroundColor: string) => {
    const colors = getComplementaryColors(backgroundColor);
    return {
      backgroundColor,
      color: colors.text,
      padding: "2rem",
    };
  },
  
  contactInfo: (backgroundColor: string) => {
    const colors = getComplementaryColors(backgroundColor);
    return {
      backgroundColor,
      color: colors.text,
      padding: "1rem",
    };
  },
  
  sectionTitle: (color: string) => {
    return {
      color,
      fontWeight: "bold",
      fontSize: "1.25rem",
      marginBottom: "1rem",
    };
  },
  
  iconBadge: (backgroundColor: string, size: "sm" | "md" | "lg" = "md") => {
    const colors = getComplementaryColors(backgroundColor);
    const sizes = {
      sm: { width: "2rem", height: "2rem", fontSize: "0.875rem" },
      md: { width: "3rem", height: "3rem", fontSize: "1rem" },
      lg: { width: "4rem", height: "4rem", fontSize: "1.5rem" },
    };
    
    return {
      ...sizes[size],
      backgroundColor,
      color: colors.text,
      borderRadius: "50%",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      fontWeight: "bold",
    };
  },
};