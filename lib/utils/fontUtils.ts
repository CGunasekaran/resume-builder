// Font utility functions for resume templates

export interface FontOption {
  value: string;
  label: string;
  cssFamily: string;
  category: "Sans-serif" | "Serif" | "Monospace" | "Display" | "Handwriting";
  description: string;
}

export const FONT_FAMILIES: Record<string, string> = {
  // Sans-serif fonts
  inter: "'Inter', sans-serif",
  roboto: "'Roboto', sans-serif",
  "open-sans": "'Open Sans', sans-serif",
  lato: "'Lato', sans-serif",
  montserrat: "'Montserrat', sans-serif",
  "source-sans": "'Source Sans 3', sans-serif",
  nunito: "'Nunito', sans-serif",
  poppins: "'Poppins', sans-serif",
  raleway: "'Raleway', sans-serif",
  ubuntu: "'Ubuntu', sans-serif",
  "work-sans": "'Work Sans', sans-serif",
  "dm-sans": "'DM Sans', sans-serif",
  "plus-jakarta": "'Plus Jakarta Sans', sans-serif",
  manrope: "'Manrope', sans-serif",
  "space-grotesk": "'Space Grotesk', sans-serif",
  "fira-sans": "'Fira Sans', sans-serif",
  karla: "'Karla', sans-serif",
  rubik: "'Rubik', sans-serif",
  oswald: "'Oswald', sans-serif",
  "noto-sans": "'Noto Sans', sans-serif",
  "public-sans": "'Public Sans', sans-serif",
  quicksand: "'Quicksand', sans-serif",
  "red-hat-display": "'Red Hat Display', sans-serif",
  // Serif fonts
  playfair: "'Playfair Display', serif",
  merriweather: "'Merriweather', serif",
  "libre-baskerville": "'Libre Baskerville', serif",
  "crimson-text": "'Crimson Text', serif",
  "pt-serif": "'PT Serif', serif",
  lora: "'Lora', serif",
  "ibm-plex-serif": "'IBM Plex Serif', serif",
  "source-serif": "'Source Serif 4', serif",
  "eb-garamond": "'EB Garamond', serif",
  "cormorant-garamond": "'Cormorant Garamond', serif",
  "old-standard-tt": "'Old Standard TT', serif",
  // Monospace fonts
  "fira-code": "'Fira Code', monospace",
  "jetbrains-mono": "'JetBrains Mono', monospace",
  "source-code-pro": "'Source Code Pro', monospace",
  "roboto-mono": "'Roboto Mono', monospace",
  "ibm-plex-mono": "'IBM Plex Mono', monospace",
  "space-mono": "'Space Mono', monospace",
  inconsolata: "'Inconsolata', monospace",
  // Display fonts
  "archivo-black": "'Archivo Black', sans-serif",
  "bebas-neue": "'Bebas Neue', sans-serif",
  "fredoka-one": "'Fredoka One', sans-serif",
  righteous: "'Righteous', sans-serif",
  anton: "'Anton', sans-serif",
  "permanent-marker": "'Permanent Marker', cursive",
  // Handwriting fonts
  "dancing-script": "'Dancing Script', cursive",
  pacifico: "'Pacifico', cursive",
  kalam: "'Kalam', cursive",
  caveat: "'Caveat', cursive",
  "indie-flower": "'Indie Flower', cursive",
};

/**
 * Get the CSS font family string from a font key
 */
export function getFontFamily(fontKey: string): string {
  return FONT_FAMILIES[fontKey] || FONT_FAMILIES["inter"];
}

/**
 * Check if a font is a serif font
 */
export function isSerifFont(fontKey: string): boolean {
  const serifFonts = [
    "playfair",
    "merriweather",
    "libre-baskerville",
    "crimson-text",
    "pt-serif",
    "lora",
    "ibm-plex-serif",
    "source-serif",
    "eb-garamond",
    "cormorant-garamond",
    "old-standard-tt",
  ];
  return serifFonts.includes(fontKey);
}

/**
 * Check if a font is a monospace font
 */
export function isMonospaceFont(fontKey: string): boolean {
  const monospaceFonts = [
    "fira-code",
    "jetbrains-mono",
    "source-code-pro",
    "roboto-mono",
    "ibm-plex-mono",
    "space-mono",
    "inconsolata",
  ];
  return monospaceFonts.includes(fontKey);
}

/**
 * Check if a font is a display font
 */
export function isDisplayFont(fontKey: string): boolean {
  const displayFonts = [
    "archivo-black",
    "bebas-neue",
    "fredoka-one",
    "righteous",
    "anton",
    "permanent-marker",
  ];
  return displayFonts.includes(fontKey);
}

/**
 * Check if a font is a handwriting font
 */
export function isHandwritingFont(fontKey: string): boolean {
  const handwritingFonts = [
    "dancing-script",
    "pacifico",
    "kalam",
    "caveat",
    "indie-flower",
  ];
  return handwritingFonts.includes(fontKey);
}

/**
 * Get font category
 */
export function getFontCategory(
  fontKey: string
): "Sans-serif" | "Serif" | "Monospace" | "Display" | "Handwriting" {
  if (isSerifFont(fontKey)) return "Serif";
  if (isMonospaceFont(fontKey)) return "Monospace";
  if (isDisplayFont(fontKey)) return "Display";
  if (isHandwritingFont(fontKey)) return "Handwriting";
  return "Sans-serif";
}

/**
 * Get font weight recommendations based on font family
 */
export function getRecommendedWeight(
  fontKey: string,
  purpose: "name" | "heading" | "body"
): number {
  const isSerif = isSerifFont(fontKey);

  switch (purpose) {
    case "name":
      return isSerif ? 600 : 700; // Serif fonts look better with lighter weights for large text
    case "heading":
      return isSerif ? 500 : 600;
    case "body":
      return 400;
    default:
      return 400;
  }
}
