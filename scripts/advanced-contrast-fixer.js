#!/usr/bin/env node

/**
 * Advanced script to fix text visibility issues in resume templates
 * This script identifies text elements on colored backgrounds and applies ContrastText
 */

const fs = require("fs");
const path = require("path");
const { glob } = require("glob");

const TEMPLATES_DIR = "components/templates";

// Patterns that indicate text on colored backgrounds
const PROBLEMATIC_PATTERNS = [
  // Text directly on styled backgrounds
  {
    pattern: /(<\w+[^>]*style[^>]*backgroundColor[^>]*>[\s\S]*?<\/\w+>)/g,
    description: "Elements with backgroundColor containing text",
  },
  // Text in gradient headers
  {
    pattern: /(<header[^>]*style[^>]*linear-gradient[^>]*>[\s\S]*?<\/header>)/g,
    description: "Headers with linear gradient backgrounds",
  },
  // Text on primary/accent color backgrounds
  {
    pattern:
      /(<\w+[^>]*style[^>]*backgroundColor.*colors\.(primary|accent|secondary)[^1][^>]*>[\s\S]*?<\/\w+>)/g,
    description: "Elements with solid color backgrounds",
  },
];

function analyzeTemplate(filePath) {
  console.log(`\n🔍 Analyzing: ${path.basename(filePath)}`);

  let content = fs.readFileSync(filePath, "utf8");
  let issues = [];

  // Check if ContrastText is imported
  const hasContrastImport = content.includes("ContrastText");
  if (!hasContrastImport) {
    issues.push("Missing ContrastText import");
  }

  // Check for problematic patterns
  PROBLEMATIC_PATTERNS.forEach(({ pattern, description }) => {
    const matches = content.match(pattern);
    if (matches) {
      matches.forEach((match) => {
        // Check if this element contains text content
        const hasText = />[^<>]+<|{\w+|className.*text-/.test(match);
        if (hasText && !match.includes("ContrastText")) {
          issues.push(
            `${description}: Text on colored background without ContrastText`
          );
        }
      });
    }
  });

  // Check for text elements directly on colored containers
  const coloredContainers = content.match(
    /style.*backgroundColor.*colors\.(primary|accent|secondary)["'}][^1]/g
  );
  if (coloredContainers) {
    coloredContainers.forEach((container) => {
      // Find the element this style belongs to
      const elementMatch = content.match(
        new RegExp(
          `<\\w+[^>]*${container.replace(
            /[.*+?^${}()|[\\]\\\\]/g,
            "\\$&"
          )}[^>]*>([\\s\\S]*?)</\\w+>`
        )
      );
      if (elementMatch && elementMatch[1]) {
        const elementContent = elementMatch[1];
        const hasDirectText =
          /^[^<]*[a-zA-Z]/.test(elementContent.trim()) ||
          elementContent.includes("{personalInfo");
        if (hasDirectText && !elementContent.includes("ContrastText")) {
          issues.push("Direct text on colored background");
        }
      }
    });
  }

  return issues;
}

function fixTextVisibilityIssues(filePath) {
  console.log(`\n🔧 Fixing: ${path.basename(filePath)}`);

  let content = fs.readFileSync(filePath, "utf8");
  const originalContent = content;
  let fixCount = 0;

  // Add ContrastText import if missing
  if (!content.includes("ContrastText")) {
    const importRegex = /^import.*from.*['"];$/gm;
    const imports = content.match(importRegex);

    if (imports && imports.length > 0) {
      const lastImport = imports[imports.length - 1];
      const lastImportIndex = content.indexOf(lastImport) + lastImport.length;

      content =
        content.slice(0, lastImportIndex) +
        '\nimport { ContrastText, IconBadge } from "@/components/ui/ContrastText";' +
        content.slice(lastImportIndex);
      fixCount++;
    }
  }

  // Fix common patterns of text on colored backgrounds

  // 1. Fix headers with gradient backgrounds
  content = content.replace(
    /(style={{[^}]*background[^}]*linear-gradient[^}]*}}[^>]*>)([\s\S]*?)(<h[1-6][^>]*className="[^"]*"[^>]*>)([^<]+)(<\/h[1-6]>)/g,
    (match, headerStyle, beforeH, hStart, hContent, hEnd) => {
      if (!match.includes("ContrastText")) {
        fixCount++;
        return `${headerStyle}${beforeH}<ContrastText backgroundColor={colors.primary} as="h1" className="${
          hStart.match(/className="([^"]*)"/)?.[1] || ""
        }">${hContent}</ContrastText>`;
      }
      return match;
    }
  );

  // 2. Fix text elements with backgroundColor style
  content = content.replace(
    /<(\w+)([^>]*style={{[^}]*backgroundColor:\s*(colors\.\w+)[^}]*}}[^>]*>)([^<]+)<\/\1>/g,
    (match, tag, attrs, bgColor, textContent) => {
      if (!match.includes("ContrastText") && textContent.trim()) {
        fixCount++;
        const className = attrs.match(/className="([^"]*)"/)?.[1] || "";
        return `<ContrastText backgroundColor={${bgColor}} className="${className}">${textContent}</ContrastText>`;
      }
      return match;
    }
  );

  // 3. Fix text in containers with colored backgrounds
  content = content.replace(
    /<div([^>]*style={{[^}]*backgroundColor:\s*(colors\.\w+)[^}]*}}[^>]*>)([\s\S]*?)(<h[1-6][^>]*>)([^<]+)(<\/h[1-6]>)([\s\S]*?)<\/div>/g,
    (match, divAttrs, bgColor, beforeH, hStart, hContent, hEnd, afterH) => {
      if (!match.includes("ContrastText")) {
        fixCount++;
        const tag = hStart.match(/<(h[1-6])/)[1];
        const className = hStart.match(/className="([^"]*)"/)?.[1] || "";
        return `<div${divAttrs}${beforeH}<ContrastText backgroundColor={${bgColor}} as="${tag}" className="${className}">${hContent}</ContrastText>${afterH}</div>`;
      }
      return match;
    }
  );

  // Write back only if changes were made
  if (content !== originalContent) {
    fs.writeFileSync(filePath, content);
    console.log(`✅ Applied ${fixCount} fixes to ${path.basename(filePath)}`);
    return true;
  } else {
    console.log(`ℹ️  No fixes needed for ${path.basename(filePath)}`);
    return false;
  }
}

async function main() {
  console.log("🎨 Advanced Text Visibility Fixer\n");

  try {
    // Find all template files
    const templateFiles = await glob(`${TEMPLATES_DIR}/**/*.tsx`, {
      cwd: process.cwd(),
      absolute: true,
    });

    console.log(`Found ${templateFiles.length} template files\n`);

    // First, analyze all templates
    console.log("📊 ANALYSIS PHASE");
    console.log("==================");

    let templatesWithIssues = [];

    for (const file of templateFiles) {
      const issues = analyzeTemplate(file);
      if (issues.length > 0) {
        templatesWithIssues.push({ file, issues });
        console.log(`❌ Issues found:`);
        issues.forEach((issue) => console.log(`   - ${issue}`));
      } else {
        console.log(`✅ No issues detected`);
      }
    }

    console.log(
      `\n📈 Summary: ${templatesWithIssues.length} templates have text visibility issues\n`
    );

    if (templatesWithIssues.length === 0) {
      console.log("🎉 All templates look good!");
      return;
    }

    // Then fix the templates with issues
    console.log("🔧 FIXING PHASE");
    console.log("===============");

    let fixedCount = 0;

    for (const { file } of templatesWithIssues) {
      if (fixTextVisibilityIssues(file)) {
        fixedCount++;
      }
    }

    console.log(`\n🎉 Fixed ${fixedCount} templates!`);
    console.log("📝 Please review the changes and test the templates.");
  } catch (error) {
    console.error("❌ Error:", error);
    process.exit(1);
  }
}

if (require.main === module) {
  main();
}

module.exports = { analyzeTemplate, fixTextVisibilityIssues };
