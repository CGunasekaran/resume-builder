import { ResumeData, StyleConfig } from "@/lib/types/resume";

// Modern Templates
import ModernProfessional from "./modern/ModernProfessional";
import TwoColumnModern from "./modern/TwoColumnModern";
import MinimalistElite from "./modern/MinimalistElite";
import BoldGeometric from "./modern/BoldGeometric";
import SplitScreen from "./modern/SplitScreen";
import ColorBlockResume from "./modern/ColorBlockResume";
import TechMinimal from "./modern/TechMinimal";
import GradientModern from "./modern/GradientModern";
import GeometricSplit from "./modern/GeometricSplit";
import ModernGradientFlow from "./modern/ModernGradientFlow";
import ModernDotsLines from "./modern/ModernDotsLines";
import ModernFlatDesign from "./modern/ModernFlatDesign";
import ModernGeometricPattern from "./modern/ModernGeometricPattern";
import ModernTechStack from "./modern/ModernTechStack";

// Creative Templates
import CreativePortfolio from "./creative/CreativePortfolio";
import MagazineLayout from "./creative/MagazineLayout";
import InfographicStyle from "./creative/InfographicStyle";
import TimelineCreative from "./creative/TimelineCreative";
import ArtisticBold from "./creative/ArtisticBold";
import VisualStoryteller from "./creative/VisualStoryteller";
import CreativeIllustrated from "./creative/CreativeIllustrated";
import CreativeExperienceCards from "./creative/CreativeExperienceCards";
import CreativeImpactTimeline from "./creative/CreativeImpactTimeline";
import CreativeStorytelling from "./creative/CreativeStorytelling";
import CreativeVisualJourney from "./creative/CreativeVisualJourney";

// Professional Templates
import ATSFriendly from "./professional/ATSFriendly";
import ExecutiveModern from "./professional/ExecutiveModern";
import ClassicElegant from "./professional/ClassicElegant";
import CorporatePro from "./professional/CorporatePro";
import CompactEfficient from "./professional/CompactEfficient";
import ProfessionalBold from "./professional/ProfessionalBold";
import ProfessionalCompact from "./professional/ProfessionalCompact";
import ProfessionalMinimal from "./professional/ProfessionalMinimal";
import ProfessionalSidebar from "./professional/ProfessionalSidebar";
import ProfessionalTimeline from "./professional/ProfessionalTimeline";
import ProfessionalCareerPath from "./professional/ProfessionalCareerPath";
import ProfessionalChronological from "./professional/ProfessionalChronological";
import ProfessionalCleanSingle from "./professional/ProfessionalCleanSingle";
import ProfessionalElegantSingle from "./professional/ProfessionalElegantSingle";
import ProfessionalExecutiveSingle from "./professional/ProfessionalExecutiveSingle";
import ProfessionalModernSingle from "./professional/ProfessionalModernSingle";
import ProfessionalProgress from "./professional/ProfessionalProgress";
import ProfessionalTimelineYears from "./professional/ProfessionalTimelineYears";
import ProfessionalTraditional from "./professional/ProfessionalTraditional";
import ProfessionalVerticalTimeline from "./professional/ProfessionalVerticalTimeline";
import ProfessionalSkillsDashboard from "./professional/ProfessionalSkillsDashboard";
import ProfessionalSkillsFocused from "./professional/ProfessionalSkillsFocused";
import ProfessionalSkillsMatrix from "./professional/ProfessionalSkillsMatrix";
import ProfessionalSkillsRating from "./professional/ProfessionalSkillsRating";
import ProfessionalSkillsShowcase from "./professional/ProfessionalSkillsShowcase";

// Minimalist Templates
import MinimalistAlign from "./minimalist/MinimalistAlign";
import MinimalistAsymmetric from "./minimalist/MinimalistAsymmetric";
import MinimalistBorder from "./minimalist/MinimalistBorder";
import MinimalistCircle from "./minimalist/MinimalistCircle";
import MinimalistDot from "./minimalist/MinimalistDot";
import MinimalistGrid from "./minimalist/MinimalistGrid";
import MinimalistLine from "./minimalist/MinimalistLine";
import MinimalistPure from "./minimalist/MinimalistPure";
import MinimalistSans from "./minimalist/MinimalistSans";
import MinimalistSerif from "./minimalist/MinimalistSerif";
import MinimalistSpace from "./minimalist/MinimalistSpace";
import MinimalistSquare from "./minimalist/MinimalistSquare";
import MinimalistType from "./minimalist/MinimalistType";
import MinimalistWeight from "./minimalist/MinimalistWeight";

export interface TemplateInfo {
  id: string;
  name: string;
  category: "professional" | "modern" | "creative" | "minimalist";
  component: React.ComponentType<{ data: ResumeData; style: StyleConfig }>;
  thumbnail?: string;
  description: string;
  bestFor: string[];
  features: string[];
}

export const TEMPLATES: TemplateInfo[] = [
  {
    id: "modern-professional",
    name: "Modern Professional",
    category: "professional",
    component: ModernProfessional,
    description: "Clean single-column layout with bold section headers",
    bestFor: ["Corporate", "Management", "Consulting"],
    features: ["ATS-Compatible", "Print-Friendly", "Traditional"],
  },
  {
    id: "two-column-modern",
    name: "Two Column Modern",
    category: "modern",
    component: TwoColumnModern,
    description: "Eye-catching sidebar design with color accent",
    bestFor: ["Tech", "Marketing", "Design"],
    features: ["Colorful", "Visual", "Space-Efficient"],
  },
  {
    id: "creative-portfolio",
    name: "Creative Portfolio",
    category: "creative",
    component: CreativePortfolio,
    description: "Vibrant gradient header with portfolio-style layout",
    bestFor: ["Design", "Creative", "Startups", "Product"],
    features: ["Gradient", "Visual", "Projects"],
  },
  {
    id: "ats-friendly",
    name: "ATS Optimized",
    category: "professional",
    component: ATSFriendly,
    description: "Maximum compatibility with applicant tracking systems",
    bestFor: ["Corporate Jobs", "Large Companies", "Government"],
    features: ["ATS-Optimized", "Simple", "Machine-Readable"],
  },
  {
    id: "minimalist-elite",
    name: "Minimalist Elite",
    category: "modern",
    component: MinimalistElite,
    description: "Ultra-clean typography-focused design",
    bestFor: ["Executive", "Senior Roles", "Finance", "Law"],
    features: ["Elegant", "Typography", "Professional"],
  },
  {
    id: "bold-geometric",
    name: "Bold Geometric",
    category: "modern",
    component: BoldGeometric,
    description: "Dynamic angles and geometric shapes",
    bestFor: ["Tech", "Engineering", "Modern Companies"],
    features: ["Geometric", "Bold", "Modern"],
  },
  {
    id: "magazine-layout",
    name: "Magazine Layout",
    category: "creative",
    component: MagazineLayout,
    description: "Editorial-style multi-column design",
    bestFor: ["Media", "Publishing", "Communications"],
    features: ["Editorial", "Multi-Column", "Stylish"],
  },
  {
    id: "infographic-style",
    name: "Infographic Style",
    category: "creative",
    component: InfographicStyle,
    description: "Visual data presentation with progress bars",
    bestFor: ["Data", "Analytics", "Visual Roles"],
    features: ["Visual", "Data-Driven", "Colorful"],
  },
  {
    id: "executive-modern",
    name: "Executive Modern",
    category: "professional",
    component: ExecutiveModern,
    description: "Sophisticated design for senior positions",
    bestFor: ["C-Suite", "Directors", "VP Roles"],
    features: ["Elegant", "Spacious", "Premium"],
  },
  {
    id: "split-screen",
    name: "Split Screen",
    category: "modern",
    component: SplitScreen,
    description: "Dramatic dark/light contrast split design",
    bestFor: ["Creative Tech", "Design", "Startups"],
    features: ["Contrast", "Bold", "Modern"],
  },
  {
    id: "color-block",
    name: "Color Block Resume",
    category: "modern",
    component: ColorBlockResume,
    description: "Vibrant color blocks for visual impact",
    bestFor: ["Marketing", "Brand", "Creative"],
    features: ["Colorful", "Visual", "Modern"],
  },
  {
    id: "timeline-creative",
    name: "Timeline Creative",
    category: "creative",
    component: TimelineCreative,
    description: "Horizontal timeline showcasing career journey",
    bestFor: ["Creative", "Visual", "Storytelling"],
    features: ["Timeline", "Visual", "Unique"],
  },
  {
    id: "classic-elegant",
    name: "Classic Elegant",
    category: "professional",
    component: ClassicElegant,
    description: "Timeless professional design",
    bestFor: ["Law", "Finance", "Academia"],
    features: ["Traditional", "Professional", "Clean"],
  },
  {
    id: "tech-minimal",
    name: "Tech Minimal",
    category: "modern",
    component: TechMinimal,
    description: "Clean lines for technical professionals",
    bestFor: ["Software", "Engineering", "IT"],
    features: ["Minimal", "Technical", "Clean"],
  },
  {
    id: "artistic-bold",
    name: "Artistic Bold",
    category: "creative",
    component: ArtisticBold,
    description: "Expressive design for creative professionals",
    bestFor: ["Artists", "Designers", "Creative"],
    features: ["Bold", "Artistic", "Expressive"],
  },
  {
    id: "corporate-pro",
    name: "Corporate Pro",
    category: "professional",
    component: CorporatePro,
    description: "Professional corporate template",
    bestFor: ["Corporate", "Business", "Management"],
    features: ["Corporate", "Professional", "Structured"],
  },
  {
    id: "gradient-modern",
    name: "Gradient Modern",
    category: "modern",
    component: GradientModern,
    description: "Smooth gradients and modern aesthetics",
    bestFor: ["Tech", "Startups", "Modern"],
    features: ["Gradient", "Modern", "Stylish"],
  },
  {
    id: "compact-efficient",
    name: "Compact Efficient",
    category: "professional",
    component: CompactEfficient,
    description: "Maximum information in minimal space",
    bestFor: ["All Industries", "Experienced", "Dense Info"],
    features: ["Compact", "Efficient", "Space-Saving"],
  },
  {
    id: "professional-bold",
    name: "Professional Bold",
    category: "professional",
    component: ProfessionalBold,
    description: "Bold professional design with strong visual hierarchy",
    bestFor: ["Leadership", "Management", "Executive"],
    features: ["Bold", "Strong", "Hierarchical"],
  },
  {
    id: "professional-compact",
    name: "Professional Compact",
    category: "professional",
    component: ProfessionalCompact,
    description: "Maximized content density with professional styling",
    bestFor: ["Experienced", "Technical", "Multi-role"],
    features: ["Dense", "Organized", "Comprehensive"],
  },
  {
    id: "professional-minimal",
    name: "Professional Minimal",
    category: "professional",
    component: ProfessionalMinimal,
    description: "Clean minimal design with professional focus",
    bestFor: ["Corporate", "Finance", "Consulting"],
    features: ["Minimal", "Clean", "Focus"],
  },
  {
    id: "professional-sidebar",
    name: "Professional Sidebar",
    category: "professional",
    component: ProfessionalSidebar,
    description: "Professional layout with organized sidebar content",
    bestFor: ["Business", "Management", "Operations"],
    features: ["Sidebar", "Organized", "Structured"],
  },
  {
    id: "professional-timeline",
    name: "Professional Timeline",
    category: "professional",
    component: ProfessionalTimeline,
    description: "Career timeline with professional presentation",
    bestFor: ["Experienced", "Career Growth", "Leadership"],
    features: ["Timeline", "Career Path", "Progressive"],
  },
  {
    id: "visual-storyteller",
    name: "Visual Storyteller",
    category: "creative",
    component: VisualStoryteller,
    description: "Tell your career story visually",
    bestFor: ["Creative", "Marketing", "Brand"],
    features: ["Storytelling", "Visual", "Engaging"],
  },
  {
    id: "geometric-split",
    name: "Geometric Split",
    category: "modern",
    component: GeometricSplit,
    description: "Bold geometric shapes with dramatic split-screen design",
    bestFor: ["Creative Tech", "Design", "Modern Startups", "Innovation"],
    features: ["Geometric Shapes", "Split Screen", "Visual Impact", "Modern"],
  },
  {
    id: "modern-gradient-flow",
    name: "Modern Gradient Flow",
    category: "modern",
    component: ModernGradientFlow,
    description:
      "Flowing gradient design with smooth transitions and modern layout",
    bestFor: ["Creative", "Tech", "Design", "Marketing"],
    features: ["Gradient", "Flow", "Modern", "Smooth"],
  },
  {
    id: "modern-dots-lines",
    name: "Modern Dots Lines",
    category: "modern",
    component: ModernDotsLines,
    description: "Contemporary design with dots and lines visual elements",
    bestFor: ["Tech", "Design", "Creative", "Innovation"],
    features: ["Dots", "Lines", "Contemporary", "Visual"],
  },
  {
    id: "modern-flat-design",
    name: "Modern Flat Design",
    category: "modern",
    component: ModernFlatDesign,
    description: "Clean flat design with modern typography and spacing",
    bestFor: ["UI/UX", "Digital", "Tech", "Startup"],
    features: ["Flat", "Clean", "Typography", "Modern"],
  },
  {
    id: "modern-geometric-pattern",
    name: "Modern Geometric Pattern",
    category: "modern",
    component: ModernGeometricPattern,
    description: "Sophisticated geometric patterns with modern aesthetics",
    bestFor: ["Architecture", "Engineering", "Design", "Tech"],
    features: ["Geometric", "Pattern", "Sophisticated", "Modern"],
  },
  {
    id: "modern-tech-stack",
    name: "Modern Tech Stack",
    category: "modern",
    component: ModernTechStack,
    description: "Tech-focused layout highlighting technical skills and stack",
    bestFor: ["Software Engineering", "DevOps", "Full Stack", "Tech Lead"],
    features: ["Tech Stack", "Skills Focus", "Developer", "Technical"],
  },
  {
    id: "professional-career-path",
    name: "Professional Career Path",
    category: "professional",
    component: ProfessionalCareerPath,
    description: "Clear career progression with pathway visualization",
    bestFor: ["Career Growth", "Promotions", "Leadership Path"],
    features: ["Career Path", "Progressive", "Clear"],
  },
  {
    id: "professional-chronological",
    name: "Professional Chronological",
    category: "professional",
    component: ProfessionalChronological,
    description: "Traditional chronological layout with professional styling",
    bestFor: ["Traditional Industries", "Government", "Academia"],
    features: ["Chronological", "Traditional", "Structured"],
  },
  {
    id: "professional-clean-single",
    name: "Professional Clean Single",
    category: "professional",
    component: ProfessionalCleanSingle,
    description: "Single column clean professional layout",
    bestFor: ["All Industries", "Entry Level", "Career Change"],
    features: ["Clean", "Single Column", "Versatile"],
  },
  {
    id: "professional-elegant-single",
    name: "Professional Elegant Single",
    category: "professional",
    component: ProfessionalElegantSingle,
    description: "Elegant single column design with sophisticated styling",
    bestFor: ["Executive", "Senior Roles", "Luxury Brands"],
    features: ["Elegant", "Sophisticated", "Premium"],
  },
  {
    id: "professional-executive-single",
    name: "Professional Executive Single",
    category: "professional",
    component: ProfessionalExecutiveSingle,
    description: "Executive-focused single column template",
    bestFor: ["C-Suite", "VP", "Director"],
    features: ["Executive", "Leadership", "Authority"],
  },
  {
    id: "professional-modern-single",
    name: "Professional Modern Single",
    category: "professional",
    component: ProfessionalModernSingle,
    description: "Modern professional single column design",
    bestFor: ["Modern Companies", "Startups", "Tech"],
    features: ["Modern", "Professional", "Contemporary"],
  },
  {
    id: "professional-progress",
    name: "Professional Progress",
    category: "professional",
    component: ProfessionalProgress,
    description: "Career progress visualization with professional layout",
    bestFor: ["Career Advancement", "Skills Growth", "Achievement Focus"],
    features: ["Progress", "Visual", "Achievement"],
  },
  {
    id: "professional-timeline-years",
    name: "Professional Timeline Years",
    category: "professional",
    component: ProfessionalTimelineYears,
    description: "Year-based timeline with professional presentation",
    bestFor: ["Experienced", "Long Career", "Industry Veterans"],
    features: ["Timeline", "Years", "Experience"],
  },
  {
    id: "professional-traditional",
    name: "Professional Traditional",
    category: "professional",
    component: ProfessionalTraditional,
    description: "Classic traditional professional resume format",
    bestFor: ["Conservative Industries", "Government", "Finance"],
    features: ["Traditional", "Conservative", "Classic"],
  },
  {
    id: "professional-vertical-timeline",
    name: "Professional Vertical Timeline",
    category: "professional",
    component: ProfessionalVerticalTimeline,
    description: "Vertical timeline layout with professional styling",
    bestFor: ["Career Journey", "Long Experience", "Growth Story"],
    features: ["Vertical", "Timeline", "Journey"],
  },
  {
    id: "professional-skills-dashboard",
    name: "Professional Skills Dashboard",
    category: "professional",
    component: ProfessionalSkillsDashboard,
    description:
      "Dashboard-style layout highlighting technical skills and competencies",
    bestFor: ["Technical Roles", "IT", "Engineering", "Analytics"],
    features: ["Skills Dashboard", "Technical", "Visual Skills"],
  },
  {
    id: "professional-skills-focused",
    name: "Professional Skills Focused",
    category: "professional",
    component: ProfessionalSkillsFocused,
    description: "Skills-centric layout with prominent competency display",
    bestFor: ["Skills-Heavy Roles", "Technical", "Consultants", "Specialists"],
    features: ["Skills Focus", "Competency", "Technical Display"],
  },
  {
    id: "professional-skills-matrix",
    name: "Professional Skills Matrix",
    category: "professional",
    component: ProfessionalSkillsMatrix,
    description: "Matrix-based skills presentation with proficiency levels",
    bestFor: ["Multi-disciplinary", "Project Managers", "Consultants"],
    features: ["Skills Matrix", "Proficiency Levels", "Organized"],
  },
  {
    id: "professional-skills-rating",
    name: "Professional Skills Rating",
    category: "professional",
    component: ProfessionalSkillsRating,
    description: "Skills with rating system and visual proficiency indicators",
    bestFor: ["Technical Roles", "Development", "Design", "Analytics"],
    features: ["Skills Rating", "Visual Indicators", "Proficiency"],
  },
  {
    id: "professional-skills-showcase",
    name: "Professional Skills Showcase",
    category: "professional",
    component: ProfessionalSkillsShowcase,
    description: "Showcase format emphasizing skills and achievements",
    bestFor: ["Portfolio Roles", "Creative Tech", "Freelancers"],
    features: ["Skills Showcase", "Achievements", "Portfolio Style"],
  },
  {
    id: "creative-illustrated",
    name: "Creative Illustrated",
    category: "creative",
    component: CreativeIllustrated,
    description: "Artistic illustrated design with creative visual elements",
    bestFor: ["Illustration", "Art", "Creative Design", "Animation"],
    features: ["Illustrated", "Artistic", "Creative", "Visual"],
  },
  {
    id: "creative-experience-cards",
    name: "Creative Experience Cards",
    category: "creative",
    component: CreativeExperienceCards,
    description: "Card-based layout showcasing experience in creative format",
    bestFor: ["Creative", "Portfolio", "Design", "Marketing"],
    features: ["Cards", "Visual", "Experience Focus", "Creative"],
  },
  {
    id: "creative-impact-timeline",
    name: "Creative Impact Timeline",
    category: "creative",
    component: CreativeImpactTimeline,
    description: "Timeline design emphasizing career impact and achievements",
    bestFor: ["Creative", "Impact Stories", "Achievement Focus", "Visual"],
    features: ["Impact", "Timeline", "Achievements", "Visual Story"],
  },
  {
    id: "creative-storytelling",
    name: "Creative Storytelling",
    category: "creative",
    component: CreativeStorytelling,
    description: "Narrative-driven layout that tells your professional story",
    bestFor: ["Storytelling", "Content", "Marketing", "Communications"],
    features: ["Storytelling", "Narrative", "Engaging", "Creative"],
  },
  {
    id: "creative-visual-journey",
    name: "Creative Visual Journey",
    category: "creative",
    component: CreativeVisualJourney,
    description:
      "Visual journey format showcasing career progression creatively",
    bestFor: ["Creative Journey", "Visual Arts", "Design", "Brand"],
    features: ["Visual Journey", "Creative Path", "Artistic", "Progressive"],
  },
  // Minimalist Templates
  {
    id: "minimalist-align",
    name: "Minimalist Align",
    category: "minimalist",
    component: MinimalistAlign,
    description:
      "Perfectly aligned elements with clean typography and precise spacing",
    bestFor: ["Design", "Architecture", "Clean Aesthetics"],
    features: ["Perfect Alignment", "Clean Typography", "Minimal Design"],
  },
  {
    id: "minimalist-asymmetric",
    name: "Minimalist Asymmetric",
    category: "minimalist",
    component: MinimalistAsymmetric,
    description: "Modern asymmetrical layout with balanced negative space",
    bestFor: ["Creative", "Modern Roles", "Design-Focused"],
    features: ["Asymmetrical", "Modern", "Creative Balance"],
  },
  {
    id: "minimalist-border",
    name: "Minimalist Border",
    category: "minimalist",
    component: MinimalistBorder,
    description: "Clean design with subtle borders and structured sections",
    bestFor: ["Traditional", "Professional", "Structured Approach"],
    features: ["Subtle Borders", "Structured", "Professional"],
  },
  {
    id: "minimalist-circle",
    name: "Minimalist Circle",
    category: "minimalist",
    component: MinimalistCircle,
    description: "Circular elements and soft geometry for a friendly approach",
    bestFor: ["People-Focused", "HR", "Customer Relations"],
    features: ["Circular Design", "Soft Geometry", "Friendly"],
  },
  {
    id: "minimalist-dot",
    name: "Minimalist Dot",
    category: "minimalist",
    component: MinimalistDot,
    description: "Subtle dot accents for organized and punctuated design",
    bestFor: ["Detail-Oriented", "Organized", "Systematic"],
    features: ["Dot Accents", "Organized", "Systematic"],
  },
  {
    id: "minimalist-grid",
    name: "Minimalist Grid",
    category: "minimalist",
    component: MinimalistGrid,
    description: "Grid-based layout for structured and organized presentation",
    bestFor: ["Data", "Analytics", "Systematic Roles"],
    features: ["Grid Layout", "Structured", "Organized"],
  },
  {
    id: "minimalist-line",
    name: "Minimalist Line",
    category: "minimalist",
    component: MinimalistLine,
    description: "Clean lines and linear elements for modern minimalism",
    bestFor: ["Engineering", "Architecture", "Linear Thinking"],
    features: ["Clean Lines", "Linear Design", "Modern"],
  },
  {
    id: "minimalist-pure",
    name: "Minimalist Pure",
    category: "minimalist",
    component: MinimalistPure,
    description: "Ultra-minimal design with maximum white space and clarity",
    bestFor: ["Executive", "Premium Roles", "Luxury Brands"],
    features: ["Ultra-Minimal", "White Space", "Pure Design"],
  },
  {
    id: "minimalist-sans",
    name: "Minimalist Sans",
    category: "minimalist",
    component: MinimalistSans,
    description: "Sans-serif typography focus with clean, readable design",
    bestFor: ["Tech", "Modern Companies", "Startups"],
    features: ["Sans-Serif", "Typography Focus", "Modern"],
  },
  {
    id: "minimalist-serif",
    name: "Minimalist Serif",
    category: "minimalist",
    component: MinimalistSerif,
    description: "Elegant serif typography for traditional and refined look",
    bestFor: ["Academia", "Law", "Traditional Industries"],
    features: ["Serif Typography", "Traditional", "Refined"],
  },
  {
    id: "minimalist-space",
    name: "Minimalist Space",
    category: "minimalist",
    component: MinimalistSpace,
    description: "Generous white space for breathing room and clarity",
    bestFor: ["Executive", "Premium", "Spacious Design"],
    features: ["White Space", "Breathing Room", "Clarity"],
  },
  {
    id: "minimalist-square",
    name: "Minimalist Square",
    category: "minimalist",
    component: MinimalistSquare,
    description:
      "Square elements and geometric precision for structured design",
    bestFor: ["Engineering", "Architecture", "Structured Roles"],
    features: ["Square Elements", "Geometric", "Structured"],
  },
  {
    id: "minimalist-type",
    name: "Minimalist Type",
    category: "minimalist",
    component: MinimalistType,
    description: "Typography-centered design with focus on readable content",
    bestFor: ["Writing", "Content", "Communication"],
    features: ["Typography-Centered", "Readable", "Content-Focused"],
  },
  {
    id: "minimalist-weight",
    name: "Minimalist Weight",
    category: "minimalist",
    component: MinimalistWeight,
    description: "Varied font weights for hierarchy and visual interest",
    bestFor: ["Design", "Typography", "Visual Hierarchy"],
    features: ["Font Weight Variety", "Visual Hierarchy", "Typography"],
  },
];

export function getTemplateById(id: string) {
  return TEMPLATES.find((t) => t.id === id);
}

export function getTemplatesByCategory(category: string) {
  return TEMPLATES.filter((t) => t.category === category);
}

export const TEMPLATE_CATEGORIES = [
  { id: "all", name: "All Templates", count: TEMPLATES.length },
  {
    id: "professional",
    name: "Professional",
    count: TEMPLATES.filter((t) => t.category === "professional").length,
  },
  {
    id: "modern",
    name: "Modern",
    count: TEMPLATES.filter((t) => t.category === "modern").length,
  },
  {
    id: "creative",
    name: "Creative",
    count: TEMPLATES.filter((t) => t.category === "creative").length,
  },
  {
    id: "minimalist",
    name: "Minimalist",
    count: TEMPLATES.filter((t) => t.category === "minimalist").length,
  },
];
