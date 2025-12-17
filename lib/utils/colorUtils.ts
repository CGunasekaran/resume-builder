/**
 * Utility functions for color manipulation and contrast checking
 */

/**
 * Convert hex color to RGB values
 */
export function hexToRgb(
  hex: string
): { r: number; g: number; b: number } | null {
  const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
  return result
    ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16),
      }
    : null;
}

/**
 * Calculate relative luminance of a color
 */
export function getLuminance(r: number, g: number, b: number): number {
  const rsRGB = r / 255;
  const gsRGB = g / 255;
  const bsRGB = b / 255;

  const rLinear =
    rsRGB <= 0.03928 ? rsRGB / 12.92 : Math.pow((rsRGB + 0.055) / 1.055, 2.4);
  const gLinear =
    gsRGB <= 0.03928 ? gsRGB / 12.92 : Math.pow((gsRGB + 0.055) / 1.055, 2.4);
  const bLinear =
    bsRGB <= 0.03928 ? bsRGB / 12.92 : Math.pow((bsRGB + 0.055) / 1.055, 2.4);

  return 0.2126 * rLinear + 0.7152 * gLinear + 0.0722 * bLinear;
}

/**
 * Calculate contrast ratio between two colors
 */
export function getContrastRatio(color1: string, color2: string): number {
  const rgb1 = hexToRgb(color1);
  const rgb2 = hexToRgb(color2);

  if (!rgb1 || !rgb2) return 1;

  const lum1 = getLuminance(rgb1.r, rgb1.g, rgb1.b);
  const lum2 = getLuminance(rgb2.r, rgb2.g, rgb2.b);

  const lightest = Math.max(lum1, lum2);
  const darkest = Math.min(lum1, lum2);

  return (lightest + 0.05) / (darkest + 0.05);
}

/**
 * Check if a color combination meets WCAG AA standards (4.5:1 ratio)
 */
export function isAccessibleColor(
  foreground: string,
  background: string
): boolean {
  return getContrastRatio(foreground, background) >= 4.5;
}

/**
 * Get the best text color (black or white) for a given background
 */
export function getOptimalTextColor(backgroundColor: string): string {
  const whiteContrast = getContrastRatio("#ffffff", backgroundColor);
  const blackContrast = getContrastRatio("#000000", backgroundColor);

  return whiteContrast > blackContrast ? "#ffffff" : "#000000";
}

/**
 * Get a high contrast text color with fallback
 */
export function getHighContrastTextColor(backgroundColor: string): string {
  const optimalColor = getOptimalTextColor(backgroundColor);

  // Ensure we meet AA standards
  if (getContrastRatio(optimalColor, backgroundColor) >= 4.5) {
    return optimalColor;
  }

  // Fallback to ensure readability
  const rgb = hexToRgb(backgroundColor);
  if (!rgb) return "#000000";

  const luminance = getLuminance(rgb.r, rgb.g, rgb.b);

  // If background is light, use very dark text
  // If background is dark, use very light text
  return luminance > 0.5 ? "#1a1a1a" : "#f5f5f5";
}

/**
 * Darken a color by a percentage
 */
export function darkenColor(color: string, percentage: number): string {
  const rgb = hexToRgb(color);
  if (!rgb) return color;

  const factor = 1 - percentage / 100;

  const r = Math.round(rgb.r * factor);
  const g = Math.round(rgb.g * factor);
  const b = Math.round(rgb.b * factor);

  return `#${r.toString(16).padStart(2, "0")}${g
    .toString(16)
    .padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

/**
 * Lighten a color by a percentage
 */
export function lightenColor(color: string, percentage: number): string {
  const rgb = hexToRgb(color);
  if (!rgb) return color;

  const factor = percentage / 100;

  const r = Math.round(rgb.r + (255 - rgb.r) * factor);
  const g = Math.round(rgb.g + (255 - rgb.g) * factor);
  const b = Math.round(rgb.b + (255 - rgb.b) * factor);

  return `#${r.toString(16).padStart(2, "0")}${g
    .toString(16)
    .padStart(2, "0")}${b.toString(16).padStart(2, "0")}`;
}

/**
 * Get complementary colors with good contrast
 */
export function getComplementaryColors(baseColor: string) {
  return {
    text: getHighContrastTextColor(baseColor),
    textSecondary:
      getOptimalTextColor(baseColor) === "#ffffff"
        ? "rgba(255, 255, 255, 0.8)"
        : "rgba(0, 0, 0, 0.7)",
    background: baseColor,
    backgroundLight: lightenColor(baseColor, 10),
    backgroundDark: darkenColor(baseColor, 15),
  };
}
